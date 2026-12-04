const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { pool, initDatabase } = require('./db');
const { buildWaMeUrl, dispatchWhatsAppAlert } = require('./whatsapp');

const app = express();
app.use(cors());
app.use(express.json());

function toMonthCode(dateStr) {
  const d = new Date(dateStr);
  const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  return `${months[d.getUTCMonth()]}${String(d.getUTCFullYear()).slice(-2)}`;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Southern Fiber MIS API', time: new Date().toISOString() });
});

// 1. System Parameters & Dynamic Monthly P&L + Unit COP
app.get('/api/dashboard', async (req, res) => {
  try {
    const paramRes = await pool.query('SELECT * FROM system_parameters WHERE id = 1');
    const params = paramRes.rows[0];

    const [
      overheadsRes,
      rmRes,
      trRes,
      salesRes,
      hrRes,
      additivesRes,
      cooRes,
      capexRes,
      domaRes,
      cashflowRes
    ] = await Promise.all([
      pool.query('SELECT * FROM monthly_overheads ORDER BY sort_order ASC'),
      pool.query('SELECT month_code, SUM(qty_kg)::numeric AS purchased_kg, SUM(total_cost)::numeric AS purchased_cost FROM rm_purchases GROUP BY month_code'),
      pool.query('SELECT month_code, SUM(total_cost)::numeric AS transport_cost FROM transport_logs GROUP BY month_code'),
      pool.query('SELECT month_code, SUM(sales_amount)::numeric AS sales_revenue, SUM(quantity)::numeric AS units_sold FROM sales_orders GROUP BY month_code'),
      pool.query('SELECT month_code, SUM(net_payable + pocket_money_deducted + overtime_pay)::numeric AS hr_cost FROM hr_monthly_payroll GROUP BY month_code'),
      pool.query('SELECT * FROM additives_stock ORDER BY id ASC'),
      pool.query(`
        SELECT c.*, COALESCE(SUM(r.qty_kg), 0)::numeric AS rm_linked_kg,
               (c.approved_qty_kg - COALESCE(SUM(r.qty_kg), 0))::numeric AS balance_kg
        FROM coo_permits c
        LEFT JOIN rm_purchases r ON r.coo_permit_id = c.id
        GROUP BY c.id ORDER BY c.issue_date ASC
      `),
      pool.query('SELECT schedule_type, SUM(total_nu)::numeric AS total FROM capex_items GROUP BY schedule_type'),
      pool.query('SELECT COALESCE(SUM(amount_inr), 0)::numeric AS total_inr FROM ama_doma_inr_records'),
      pool.query('SELECT flow_category, COALESCE(SUM(amount_nu), 0)::numeric AS total_nu FROM family_owner_cashflows GROUP BY flow_category')
    ]);

    const dailyAdditivesBurn = additivesRes.rows.reduce((acc, a) => acc + Number(a.daily_burn_rate_nu), 0);
    const totalAdditivesStock = additivesRes.rows.reduce((acc, a) => acc + Number(a.stock_value_nu), 0);

    const rmMap = Object.fromEntries(rmRes.rows.map(r => [r.month_code, r]));
    const trMap = Object.fromEntries(trRes.rows.map(r => [r.month_code, Number(r.transport_cost)]));
    const salesMap = Object.fromEntries(salesRes.rows.map(r => [r.month_code, r]));
    const hrMap = Object.fromEntries(hrRes.rows.map(r => [r.month_code, Number(r.hr_cost)]));

    let runningRmStockKg = 0;
    const dailyRmKg = Number(params.daily_rm_usage_kg);
    const daysPerMonth = Number(params.days_per_month);
    const sheetsPerDay = Number(params.sheets_per_day);
    const monthlyTargetSheets = sheetsPerDay * daysPerMonth;

    const pnlRows = overheadsRes.rows.map(ov => {
      const code = ov.month_code;
      const purchasedKg = Number(rmMap[code]?.purchased_kg || 0);
      const purchasedCost = Number(rmMap[code]?.purchased_cost || 0);
      const transport = trMap[code] || 0;
      const hrCost = hrMap[code] || 0;
      const utility = Number(ov.utility_maint_nu || 0);
      const rent = Number(ov.space_rent_nu || 0);
      const sales = Number(salesMap[code]?.sales_revenue || 0);
      const unitsSold = Number(salesMap[code]?.units_sold || 0);

      const isActiveMonth = purchasedKg > 0 || transport > 0 || hrCost > 0 || sales > 0 || utility > 0;
      const expectedRmUsedKg = isActiveMonth ? Math.min(runningRmStockKg + purchasedKg, dailyRmKg * daysPerMonth) : 0;
      const avgRate = purchasedKg > 0 ? (purchasedCost / purchasedKg) : 35.0;
      const rmUsedCost = expectedRmUsedKg * avgRate;
      runningRmStockKg = Math.max(0, runningRmStockKg + purchasedKg - expectedRmUsedKg);

      const additivesCost = isActiveMonth ? (dailyAdditivesBurn * daysPerMonth) : 0;
      const monthlyCop = rmUsedCost + transport + additivesCost + utility + hrCost + rent;
      const netProfit = sales - monthlyCop;
      const unitCop = (isActiveMonth && monthlyTargetSheets > 0) ? (monthlyCop / monthlyTargetSheets) : 0;

      return {
        month_code: code,
        month_label: ov.month_label,
        purchased_kg: purchasedKg,
        rm_used_kg: expectedRmUsedKg,
        rm_used_cost: Number(rmUsedCost.toFixed(2)),
        rm_stock_kg: Number(runningRmStockKg.toFixed(2)),
        transport: Number(transport.toFixed(2)),
        additives: Number(additivesCost.toFixed(2)),
        utility_maint: Number(utility.toFixed(2)),
        hr_costs: Number(hrCost.toFixed(2)),
        space_rent: Number(rent.toFixed(2)),
        monthly_cop: Number(monthlyCop.toFixed(2)),
        unit_cop: Number(unitCop.toFixed(2)),
        sales: Number(sales.toFixed(2)),
        units_sold: unitsSold,
        net_profit: Number(netProfit.toFixed(2)),
      };
    });

    const additivesAlerts = additivesRes.rows.map(item => {
      const burn = Number(item.daily_burn_rate_nu);
      const daysCovered = burn > 0 ? Number(item.stock_value_nu) / burn : 0;
      const daysLeft = Math.max(0, daysCovered - Number(item.days_used));
      const low = daysLeft <= Number(params.restock_alert_days);
      return {
        ...item,
        days_covered: Number(daysCovered.toFixed(1)),
        days_left: Number(daysLeft.toFixed(1)),
        is_low: low,
      };
    });

    const rmDaysLeft = dailyRmKg > 0 ? runningRmStockKg / dailyRmKg : 0;

    res.json({
      parameters: params,
      benchmarks: {
        monthly_sheets: monthlyTargetSheets,
        daily_additives_burn: Number(dailyAdditivesBurn.toFixed(2)),
        total_additives_stock: Number(totalAdditivesStock.toFixed(2)),
        current_rm_stock_kg: Number(runningRmStockKg.toFixed(2)),
        rm_days_left: Number(rmDaysLeft.toFixed(1)),
        rm_low_alert: rmDaysLeft <= Number(params.restock_alert_days),
      },
      pnl: pnlRows,
      additives: additivesAlerts,
      coo_permits: cooRes.rows,
      capex_summary: capexRes.rows,
      ama_doma_inr_total: Number(domaRes.rows[0]?.total_inr || 0),
      cashflow_summary: cashflowRes.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Update editable production parameters
app.put('/api/parameters', async (req, res) => {
  try {
    const {
      default_price_per_sheet,
      royalty_price_per_sheet,
      retail_price_per_sheet,
      bark_bus_rate_per_sack,
      paper_bus_rate_per_sack,
      imo_rate,
      daily_rm_usage_kg,
      sheets_per_day,
      days_per_month,
      restock_alert_days,
      owner_monthly_salary_nu,
      whatsapp_group_phone
    } = req.body;

    const { rows } = await pool.query(
      `UPDATE system_parameters SET
        default_price_per_sheet = COALESCE($1, default_price_per_sheet),
        royalty_price_per_sheet = COALESCE($2, royalty_price_per_sheet),
        retail_price_per_sheet = COALESCE($3, retail_price_per_sheet),
        bark_bus_rate_per_sack = COALESCE($4, bark_bus_rate_per_sack),
        paper_bus_rate_per_sack = COALESCE($5, paper_bus_rate_per_sack),
        imo_rate = COALESCE($6, imo_rate),
        daily_rm_usage_kg = COALESCE($7, daily_rm_usage_kg),
        sheets_per_day = COALESCE($8, sheets_per_day),
        days_per_month = COALESCE($9, days_per_month),
        restock_alert_days = COALESCE($10, restock_alert_days),
        owner_monthly_salary_nu = COALESCE($11, owner_monthly_salary_nu),
        whatsapp_group_phone = COALESCE($12, whatsapp_group_phone),
        updated_at = NOW()
      WHERE id = 1 RETURNING *`,
      [
        default_price_per_sheet, royalty_price_per_sheet, retail_price_per_sheet,
        bark_bus_rate_per_sack, paper_bus_rate_per_sack, imo_rate, daily_rm_usage_kg,
        sheets_per_day, days_per_month, restock_alert_days, owner_monthly_salary_nu,
        whatsapp_group_phone
      ]
    );
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Monthly Overheads (Utility/Maint & Space Rent)
app.put('/api/overheads/:month_code', async (req, res) => {
  try {
    const { month_code } = req.params;
    const { utility_maint_nu, space_rent_nu } = req.body;
    const { rows } = await pool.query(
      `UPDATE monthly_overheads
       SET utility_maint_nu = COALESCE($1, utility_maint_nu),
           space_rent_nu = COALESCE($2, space_rent_nu)
       WHERE month_code = $3 RETURNING *`,
      [utility_maint_nu, space_rent_nu, month_code]
    );
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Transport & IMO Logs
app.get('/api/transport', async (req, res) => {
  try {
    const { month_code, route, cargo_type, transporter_name } = req.query;
    const conditions = [];
    const values = [];
    if (month_code) { values.push(month_code); conditions.push(`month_code = $${values.length}`); }
    if (route) { values.push(route); conditions.push(`route = $${values.length}`); }
    if (cargo_type) { values.push(cargo_type); conditions.push(`cargo_type = $${values.length}`); }
    if (transporter_name) { values.push(transporter_name); conditions.push(`transporter_name = $${values.length}`); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const { rows } = await pool.query(`SELECT * FROM transport_logs ${where} ORDER BY trip_date DESC, id DESC`, values);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/transport', async (req, res) => {
  try {
    const {
      trip_date, route, transporter_name, vehicle_no, cargo_type,
      sacks_count, rate_per_sack, imo_required, imo_count, payment_terms, payment_status, remarks
    } = req.body;
    const paramRes = await pool.query('SELECT imo_rate FROM system_parameters WHERE id = 1');
    const imoRate = Number(paramRes.rows[0]?.imo_rate || 10);
    const sacks = Number(sacks_count || 0);
    const rate = Number(rate_per_sack || 50);
    const freightCost = sacks * rate;
    const imoCnt = imo_required ? Number(imo_count || 1) : 0;
    const imoCost = imoCnt * imoRate;
    const totalCost = freightCost + imoCost;
    const mCode = toMonthCode(trip_date);

    const { rows } = await pool.query(
      `INSERT INTO transport_logs
       (trip_date, month_code, route, transporter_name, vehicle_no, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status, remarks)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) RETURNING *`,
      [trip_date, mCode, route, transporter_name, vehicle_no, cargo_type, sacks, rate, freightCost, !!imo_required, imoCnt, imoCost, totalCost, payment_terms || 'Paid Upfront', payment_status || 'Paid', remarks]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. RM Purchases & COO Permits
app.get('/api/rm-purchases', async (req, res) => {
  try {
    const { month_code, coo_permit_id } = req.query;
    const conditions = [];
    const values = [];
    if (month_code) { values.push(month_code); conditions.push(`r.month_code = $${values.length}`); }
    if (coo_permit_id) { values.push(coo_permit_id); conditions.push(`r.coo_permit_id = $${values.length}`); }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const { rows } = await pool.query(
      `SELECT r.*, c.coo_number FROM rm_purchases r
       LEFT JOIN coo_permits c ON c.id = r.coo_permit_id
       ${where} ORDER BY r.purchase_date DESC, r.id DESC`,
      values
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/rm-purchases', async (req, res) => {
  try {
    const { purchase_date, dealer_name, qty_kg, rate_per_kg, coo_permit_id, transport_log_id, pay_cycle, remarks } = req.body;
    const qty = Number(qty_kg);
    const rate = Number(rate_per_kg || 35);
    const totalCost = qty * rate;
    const mCode = toMonthCode(purchase_date);

    const { rows } = await pool.query(
      `INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, transport_log_id, pay_cycle, remarks)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [purchase_date, mCode, dealer_name || 'Dhan Man Ghishing', qty, rate, totalCost, coo_permit_id || null, transport_log_id || null, pay_cycle || 'Paid', remarks]
    );

    // Check remaining COO balance and prepare WhatsApp alert URL if below threshold
    let alertPayload = null;
    if (coo_permit_id) {
      const cooCheck = await pool.query(
        `SELECT c.coo_number, c.approved_qty_kg, c.alert_threshold_pct,
                COALESCE(SUM(r.qty_kg), 0)::numeric AS used_kg
         FROM coo_permits c LEFT JOIN rm_purchases r ON r.coo_permit_id = c.id
         WHERE c.id = $1 GROUP BY c.id`,
        [coo_permit_id]
      );
      if (cooCheck.rows[0]) {
        const c = cooCheck.rows[0];
        const rem = Number(c.approved_qty_kg) - Number(c.used_kg);
        const pctRem = (rem / Number(c.approved_qty_kg)) * 100;
        if (pctRem <= Number(c.alert_threshold_pct)) {
          const msg = `⚠️ *SOUTHERN FIBER COO PERMIT ALERT*\n• COO #${c.coo_number}: Only *${rem.toFixed(0)} kg* remaining out of ${c.approved_qty_kg} kg (${pctRem.toFixed(1)}% left).\n👉 Apply for new Certificate of Origin before next Kalikhola dispatch.`;
          alertPayload = await dispatchWhatsAppAlert(msg);
        }
      }
    }

    res.status(201).json({ record: rows[0], alert: alertPayload });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/coo-permits', async (req, res) => {
  try {
    const { coo_number, issue_date, approved_qty_kg, alert_threshold_pct, remarks } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO coo_permits (coo_number, issue_date, approved_qty_kg, alert_threshold_pct, remarks)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [coo_number, issue_date, approved_qty_kg, alert_threshold_pct || 15, remarks]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Sales & Orders
app.get('/api/sales', async (req, res) => {
  try {
    const { month_code, client_tier, payment_status } = req.query;
    const conditions = [];
    const values = [];
    if (month_code) { values.push(month_code); conditions.push(`month_code = $${values.length}`); }
    if (client_tier) { values.push(client_tier); conditions.push(`client_tier = $${values.length}`); }
    if (payment_status) { values.push(payment_status); conditions.push(`payment_status = $${values.length}`); }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const { rows } = await pool.query(`SELECT * FROM sales_orders ${where} ORDER BY order_date DESC, id DESC`, values);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/sales', async (req, res) => {
  try {
    const { order_date, client_name, client_tier, product_type, quantity, unit_price, payment_status, remarks } = req.body;
    const qty = Number(quantity);
    const price = Number(unit_price);
    const amount = qty * price;
    const mCode = toMonthCode(order_date);

    const { rows } = await pool.query(
      `INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status, remarks)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [order_date, mCode, client_name, client_tier || 'Direct / Craft', product_type || 'Handmade Desho Sheets', qty, price, amount, payment_status || 'Paid', remarks]
    );

    const msg = `📦 *NEW CLIENT ORDER — SOUTHERN FIBER*\n• *Client:* ${client_name} (${client_tier})\n• *Item:* ${qty} × ${product_type} @ Nu. ${price}\n• *Total:* Nu. ${amount.toLocaleString()}\n• *Payment:* ${payment_status || 'Paid'}`;
    const waUrl = buildWaMeUrl(msg);

    res.status(201).json({ order: rows[0], waMeUrl: waUrl, whatsappMessage: msg });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Salary & HR (with Proxy Nominee & Pocket Money Split)
app.get('/api/hr', async (req, res) => {
  try {
    const [staffRes, payrollRes, advRes] = await Promise.all([
      pool.query('SELECT * FROM hr_staff ORDER BY sn ASC'),
      pool.query('SELECT * FROM hr_monthly_payroll ORDER BY staff_id ASC, month_code ASC'),
      pool.query(`
        SELECT a.*, s.staff_name FROM hr_advances_overtime a
        JOIN hr_staff s ON s.id = a.staff_id ORDER BY a.id ASC
      `)
    ]);
    res.json({ staff: staffRes.rows, payroll: payrollRes.rows, advances_overtime: advRes.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/hr/payroll', async (req, res) => {
  try {
    const { staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay } = req.body;
    const gross = Number(gross_amount || 0);
    const pocket = Number(pocket_money_deducted || 0);
    const adv = Number(advance_deducted || 0);
    const ot = Number(overtime_pay || 0);
    const net = Math.max(0, gross - pocket - adv + ot);

    const { rows } = await pool.query(
      `INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       ON CONFLICT (staff_id, month_code) DO UPDATE SET
         gross_amount = EXCLUDED.gross_amount,
         pocket_money_deducted = EXCLUDED.pocket_money_deducted,
         advance_deducted = EXCLUDED.advance_deducted,
         overtime_pay = EXCLUDED.overtime_pay,
         net_payable = EXCLUDED.net_payable
       RETURNING *`,
      [staff_id, month_code, gross, pocket, adv, ot, net]
    );
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. CapEx, Ama Doma INR & Owner Cashflows
app.get('/api/capex-finance', async (req, res) => {
  try {
    const [capexRes, domaRes, cashRes] = await Promise.all([
      pool.query('SELECT * FROM capex_items ORDER BY schedule_type ASC, id ASC'),
      pool.query('SELECT * FROM ama_doma_inr_records ORDER BY txn_date DESC'),
      pool.query('SELECT * FROM family_owner_cashflows ORDER BY txn_date DESC')
    ]);
    res.json({ capex: capexRes.rows, ama_doma_inr: domaRes.rows, cashflows: cashRes.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/ama-doma', async (req, res) => {
  try {
    const { txn_date, amount_inr, purpose, receipt_url, reimbursement_status } = req.body;
    const mCode = toMonthCode(txn_date);
    const { rows } = await pool.query(
      `INSERT INTO ama_doma_inr_records (txn_date, month_code, amount_inr, purpose, receipt_url, reimbursement_status)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [txn_date, mCode, amount_inr, purpose, receipt_url || null, reimbursement_status || 'Pending Doma Offset']
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/cashflows', async (req, res) => {
  try {
    const { txn_date, flow_category, amount_nu, remarks } = req.body;
    const mCode = toMonthCode(txn_date);
    const { rows } = await pool.query(
      `INSERT INTO family_owner_cashflows (txn_date, month_code, flow_category, amount_nu, remarks)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [txn_date, mCode, flow_category, amount_nu, remarks]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 7. Additives Stock Update & Restock
app.put('/api/additives/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { stock_value_nu, daily_burn_rate_nu, days_used } = req.body;
    const { rows } = await pool.query(
      `UPDATE additives_stock SET
        stock_value_nu = COALESCE($1, stock_value_nu),
        daily_burn_rate_nu = COALESCE($2, daily_burn_rate_nu),
        days_used = COALESCE($3, days_used),
        updated_at = NOW()
       WHERE id = $4 RETURNING *`,
      [stock_value_nu, daily_burn_rate_nu, days_used, id]
    );
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 8. Manual or Cron WhatsApp Report Trigger
app.post('/api/whatsapp/trigger-digest', async (req, res) => {
  try {
    const { type, custom_message } = req.body;
    if (custom_message) {
      const result = await dispatchWhatsAppAlert(custom_message);
      return res.json(result);
    }
    const { runAlerts } = require('./cronAlerts');
    const summary = await runAlerts(type || 'daily');
    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
initDatabase()
  .then(() => {
    app.listen(PORT, () => console.log(`Southern Fiber MIS API running on port ${PORT}`));
  })
  .catch(err => {
    console.error('Failed to initialize DB:', err);
    process.exit(1);
  });
