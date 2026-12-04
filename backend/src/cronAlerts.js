const { pool } = require('./db');
const { dispatchWhatsAppAlert } = require('./whatsapp');

async function runAlerts(mode = 'daily') {
  const paramRes = await pool.query('SELECT * FROM system_parameters WHERE id = 1');
  const params = paramRes.rows[0] || { restock_alert_days: 5, daily_rm_usage_kg: 40 };

  const additivesRes = await pool.query('SELECT * FROM additives_stock ORDER BY id ASC');
  const cooRes = await pool.query(`
    SELECT c.coo_number, c.approved_qty_kg, c.alert_threshold_pct,
           COALESCE(SUM(r.qty_kg), 0)::numeric AS used_kg
    FROM coo_permits c LEFT JOIN rm_purchases r ON r.coo_permit_id = c.id
    GROUP BY c.id
  `);

  const alerts = [];
  for (const item of additivesRes.rows) {
    const burn = Number(item.daily_burn_rate_nu);
    const daysCovered = burn > 0 ? Number(item.stock_value_nu) / burn : 0;
    const daysLeft = Math.max(0, daysCovered - Number(item.days_used));
    if (daysLeft <= Number(params.restock_alert_days)) {
      alerts.push(`• *${item.internal_name} (${item.inspection_alias}):* ${daysLeft.toFixed(1)} days left (Nu. ${item.stock_value_nu})`);
    }
  }

  for (const c of cooRes.rows) {
    const rem = Number(c.approved_qty_kg) - Number(c.used_kg);
    const pct = (rem / Number(c.approved_qty_kg)) * 100;
    if (pct <= Number(c.alert_threshold_pct)) {
      alerts.push(`• *COO #${c.coo_number}:* ${rem.toFixed(0)} kg left (${pct.toFixed(1)}% remaining)`);
    }
  }

  let message;
  if (mode === 'monthly' || alerts.length === 0) {
    const salesRes = await pool.query('SELECT COALESCE(SUM(sales_amount),0)::numeric AS rev, COALESCE(SUM(quantity),0)::numeric AS qty FROM sales_orders');
    const rmRes = await pool.query('SELECT COALESCE(SUM(qty_kg),0)::numeric AS bought FROM rm_purchases');
    message = [
      `📊 *SOUTHERN FIBER — LIVE MIS STATUS DIGEST*`,
      `• *Cumulative Sales:* Nu. ${Number(salesRes.rows[0].rev).toLocaleString()} (${Number(salesRes.rows[0].qty).toLocaleString()} sheets)`,
      `• *Total Bark Procured:* ${Number(rmRes.rows[0].bought).toLocaleString()} kg`,
      alerts.length ? `\n⚠️ *ACTIVE ALERTS:*\n${alerts.join('\n')}` : `• *Stock & COO Status:* All items above ${params.restock_alert_days}-day restock threshold.`
    ].join('\n');
  } else {
    message = `⚠️ *SOUTHERN FIBER LOW STOCK / COO ALERT*\n${alerts.join('\n')}\n👉 Please replenish stock or apply for new COO.`;
  }

  return await dispatchWhatsAppAlert(message);
}

if (require.main === module) {
  runAlerts('daily')
    .then(res => {
      console.log('Alert job complete:', res);
      process.exit(0);
    })
    .catch(err => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = { runAlerts };
