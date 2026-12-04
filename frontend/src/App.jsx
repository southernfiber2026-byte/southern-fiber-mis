import React, { useEffect, useState, useMemo } from 'react';
import {
  BarChart3, Truck, Leaf, ShoppingBag, Users, Landmark, FlaskConical,
  MessageCircle, AlertTriangle, ShieldCheck, Plus, RefreshCw, Download
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const GROUP_PHONE = '97577347415';

function makeWaLink(text, phone = GROUP_PHONE) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

function fmtNu(v) {
  return `Nu. ${Number(v || 0).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('pnl');
  const [inspectionMode, setInspectionMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState(null);
  const [transport, setTransport] = useState([]);
  const [rmLogs, setRmLogs] = useState([]);
  const [sales, setSales] = useState([]);
  const [hrData, setHrData] = useState({ staff: [], payroll: [], advances_overtime: [] });
  const [capexData, setCapexData] = useState({ capex: [], ama_doma_inr: [], cashflows: [] });

  // Filters
  const [monthFilter, setMonthFilter] = useState('ALL');
  const [routeFilter, setRouteFilter] = useState('ALL');
  const [cargoFilter, setCargoFilter] = useState('ALL');
  const [tierFilter, setTierFilter] = useState('ALL');

  // Editable Parameter Form
  const [paramForm, setParamForm] = useState({});
  const [savingParams, setSavingParams] = useState(false);

  // Quick Entry Forms
  const [trForm, setTrForm] = useState({
    trip_date: new Date().toISOString().slice(0, 10),
    route: 'Kalikhola - Thimphu',
    transporter_name: 'Rinzin',
    vehicle_no: 'BP-3A-0014',
    cargo_type: 'Raw Bark',
    sacks_count: 10,
    rate_per_sack: 50,
    imo_required: true,
    imo_count: 1,
    payment_terms: 'Monthly Payable',
    payment_status: 'Paid',
    remarks: ''
  });

  const [rmForm, setRmForm] = useState({
    purchase_date: new Date().toISOString().slice(0, 10),
    dealer_name: 'Dhan Man Ghishing',
    qty_kg: 250,
    rate_per_kg: 35,
    coo_permit_id: '',
    pay_cycle: 'Paid',
    remarks: ''
  });

  const [saleForm, setSaleForm] = useState({
    order_date: new Date().toISOString().slice(0, 10),
    client_name: 'Punju',
    client_tier: 'Printing / Wholesale',
    product_type: 'Handmade Desho Sheets',
    quantity: 1000,
    unit_price: 20,
    payment_status: 'Paid',
    remarks: ''
  });

  const [domaForm, setDomaForm] = useState({
    txn_date: new Date().toISOString().slice(0, 10),
    amount_inr: 7320,
    purpose: 'Caustic Soda from Siliguri',
    receipt_url: '',
    reimbursement_status: 'Pending Doma Offset'
  });

  const [cashForm, setCashForm] = useState({
    txn_date: new Date().toISOString().slice(0, 10),
    flow_category: 'Family Contribution Outflow',
    amount_nu: 5000,
    remarks: ''
  });

  async function loadAll() {
    setLoading(true);
    try {
      const [dRes, tRes, rRes, sRes, hRes, cRes] = await Promise.all([
        fetch(`${API_BASE}/api/dashboard`).then(r => r.json()),
        fetch(`${API_BASE}/api/transport`).then(r => r.json()),
        fetch(`${API_BASE}/api/rm-purchases`).then(r => r.json()),
        fetch(`${API_BASE}/api/sales`).then(r => r.json()),
        fetch(`${API_BASE}/api/hr`).then(r => r.json()),
        fetch(`${API_BASE}/api/capex-finance`).then(r => r.json()),
      ]);
      setDashboard(dRes);
      setParamForm(dRes.parameters || {});
      setTransport(Array.isArray(tRes) ? tRes : []);
      setRmLogs(Array.isArray(rRes) ? rRes : []);
      setSales(Array.isArray(sRes) ? sRes : []);
      setHrData(hRes || { staff: [], payroll: [], advances_overtime: [] });
      setCapexData(cRes || { capex: [], ama_doma_inr: [], cashflows: [] });
    } catch (e) {
      console.error('Error loading MIS:', e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadAll(); }, []);

  async function handleSaveParams(e) {
    e.preventDefault();
    setSavingParams(true);
    await fetch(`${API_BASE}/api/parameters`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(paramForm)
    });
    setSavingParams(false);
    loadAll();
  }

  async function handleAddTransport(e) {
    e.preventDefault();
    await fetch(`${API_BASE}/api/transport`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(trForm)
    });
    loadAll();
  }

  async function handleAddRm(e) {
    e.preventDefault();
    const res = await fetch(`${API_BASE}/api/rm-purchases`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rmForm)
    }).then(r => r.json());
    if (res.alert?.waMeUrl && window.confirm('COO permit balance is below threshold! Open WhatsApp to notify group (+975 77347415)?')) {
      window.open(res.alert.waMeUrl, '_blank');
    }
    loadAll();
  }

  async function handleAddSale(e) {
    e.preventDefault();
    const res = await fetch(`${API_BASE}/api/sales`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(saleForm)
    }).then(r => r.json());
    if (res.waMeUrl && window.confirm('Order saved! Share order update to WhatsApp group (+975 77347415)?')) {
      window.open(res.waMeUrl, '_blank');
    }
    loadAll();
  }

  async function handleUpdateAdditive(id, field, val) {
    await fetch(`${API_BASE}/api/additives/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [field]: Number(val) })
    });
    loadAll();
  }

  async function handleAddDoma(e) {
    e.preventDefault();
    await fetch(`${API_BASE}/api/ama-doma`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(domaForm)
    });
    loadAll();
  }

  async function handleAddCashflow(e) {
    e.preventDefault();
    await fetch(`${API_BASE}/api/cashflows`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cashForm)
    });
    loadAll();
  }

  const executiveWaDigest = useMemo(() => {
    if (!dashboard) return '';
    const activeMonths = dashboard.pnl.filter(m => m.sales > 0 || m.monthly_cop > 0);
    const totalRev = activeMonths.reduce((a, b) => a + b.sales, 0);
    const totalCop = activeMonths.reduce((a, b) => a + b.monthly_cop, 0);
    const lowAdditives = dashboard.additives.filter(a => a.is_low);
    const lowCoos = dashboard.coo_permits.filter(c => (Number(c.balance_kg) / Number(c.approved_qty_kg)) * 100 <= Number(c.alert_threshold_pct));

    return [
      `📊 *SOUTHERN FIBER — LIVE MIS SUMMARY*`,
      `• *YTD Revenue:* ${fmtNu(totalRev)}`,
      `• *YTD Operating COP:* ${fmtNu(totalCop)}`,
      `• *YTD Operating Net:* ${fmtNu(totalRev - totalCop)}`,
      `• *Raw Bark Stock:* ${dashboard.benchmarks.current_rm_stock_kg} kg (${dashboard.benchmarks.rm_days_left} days left)`,
      lowAdditives.length ? `⚠️ *Low Additives:* ${lowAdditives.map(a => `${inspectionMode ? a.inspection_alias : a.internal_name} (${a.days_left}d)`).join(', ')}` : `✅ *Additives Stock:* All OK`,
      lowCoos.length ? `⚠️ *COO Low Balance:* ${lowCoos.map(c => `#${c.coo_number} (${c.balance_kg} kg left)`).join(', ')}` : `✅ *COO Permits:* Within limits`
    ].join('\n');
  }, [dashboard, inspectionMode]);

  if (loading && !dashboard) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin text-amber-800 mx-auto mb-2" />
          <p className="text-stone-700 font-medium">Loading Southern Fiber Relational MIS...</p>
        </div>
      </div>
    );
  }

  const filteredTransport = transport.filter(t =>
    (monthFilter === 'ALL' || t.month_code === monthFilter) &&
    (routeFilter === 'ALL' || t.route === routeFilter) &&
    (cargoFilter === 'ALL' || t.cargo_type === cargoFilter)
  );

  const filteredRm = rmLogs.filter(r => monthFilter === 'ALL' || r.month_code === monthFilter);
  const filteredSales = sales.filter(s =>
    (monthFilter === 'ALL' || s.month_code === monthFilter) &&
    (tierFilter === 'ALL' || s.client_tier === tierFilter)
  );

  const tabs = [
    { id: 'pnl', label: 'Monthly P&L & Unit COP', icon: BarChart3 },
    { id: 'transport', label: 'Transport & IMO', icon: Truck },
    { id: 'rm', label: 'RM & COO Permits', icon: Leaf },
    { id: 'sales', label: 'Sales & Orders', icon: ShoppingBag },
    { id: 'hr', label: 'Salary & HR Proxy', icon: Users },
    { id: 'capex', label: 'CapEx, Doma INR & Owner', icon: Landmark },
    { id: 'additives', label: 'Additives Stock', icon: FlaskConical },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Top Header */}
      <header className="bg-stone-900 text-stone-100 border-b border-stone-800 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-xs font-bold uppercase tracking-wider bg-amber-600 text-white rounded">
                CRC90001134
              </span>
              <h1 className="text-lg font-bold tracking-tight">SOUTHERN FIBER — Dynamic MIS</h1>
            </div>
            <p className="text-xs text-stone-400">
              Farm Goan Production Unit (Lhamoi Zingkha) & Design Lab (Changzamtok, Thimphu)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setInspectionMode(!inspectionMode)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold border transition ${
                inspectionMode
                  ? 'bg-emerald-700 border-emerald-500 text-white'
                  : 'bg-stone-800 border-stone-700 text-stone-300 hover:bg-stone-700'
              }`}
              title="Switches Caustic Soda to Washing Powder for official inspection views"
            >
              <ShieldCheck className="w-4 h-4" />
              {inspectionMode ? 'Inspection Mode: ON (Washing Powder)' : 'Inspection Mode: OFF'}
            </button>

            <a
              href={makeWaLink(executiveWaDigest)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-green-600 hover:bg-green-500 text-white shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Send Live Digest to WA Group (+975 77347415)
            </a>
          </div>
        </div>

        {/* Module Navigation */}
        <nav className="max-w-7xl mx-auto px-4 flex overflow-x-auto gap-1 pb-2">
          {tabs.map(t => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-t text-xs font-semibold whitespace-nowrap transition ${
                  active
                    ? 'bg-amber-600 text-white'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Global Month Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 pt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase text-stone-500">Filter Month:</span>
          <select
            value={monthFilter}
            onChange={e => setMonthFilter(e.target.value)}
            className="text-xs border border-stone-300 rounded px-2.5 py-1.5 bg-white font-medium"
          >
            <option value="ALL">All Months (Year 1)</option>
            {dashboard?.pnl.map(m => (
              <option key={m.month_code} value={m.month_code}>{m.month_label} ({m.month_code})</option>
            ))}
          </select>
        </div>

        {dashboard?.benchmarks?.rm_low_alert && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-300 text-red-800 px-3 py-1.5 rounded text-xs font-medium">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <span>Raw Bark Low ({dashboard.benchmarks.rm_days_left} days left)</span>
            <a
              href={makeWaLink(`⚠️ *RAW BARK LOW STOCK ALERT*\nRemaining stock: ${dashboard.benchmarks.current_rm_stock_kg} kg (${dashboard.benchmarks.rm_days_left} days left). Please schedule Kalikhola supply!`)}
              target="_blank"
              rel="noreferrer"
              className="underline font-bold ml-1"
            >
              Alert WA Group →
            </a>
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-4 space-y-6">
        {/* TAB 1: MONTHLY P&L & UNIT COP */}
        {activeTab === 'pnl' && dashboard && (
          <div className="space-y-6">
            {/* Editable Rates & Production Parameters */}
            <form onSubmit={handleSaveParams} className="bg-white border border-stone-200 rounded-lg p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-stone-800 uppercase tracking-wide">
                  Editable Production & Pricing Parameters (Auto-Links All COP & P&L)
                </h2>
                <button
                  type="submit"
                  disabled={savingParams}
                  className="px-3 py-1.5 bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold rounded"
                >
                  {savingParams ? 'Saving...' : 'Save & Recalculate'}
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-xs">
                {[
                  ['default_price_per_sheet', 'Default Price/Sheet (Nu.)'],
                  ['royalty_price_per_sheet', 'Punju Royalty Price (Nu.)'],
                  ['retail_price_per_sheet', 'Retail Price/Sheet (Nu.)'],
                  ['bark_bus_rate_per_sack', 'Bark Bus Rate/Sack (Nu.)'],
                  ['paper_bus_rate_per_sack', 'Paper Bus Rate/Sack (Nu.)'],
                  ['imo_rate', 'IMO Rate (Nu./IMO)'],
                  ['daily_rm_usage_kg', 'Daily RM Usage (Kg)'],
                  ['sheets_per_day', 'Sheets / Day'],
                  ['days_per_month', 'Days / Month'],
                  ['restock_alert_days', 'Restock Alert (Days)'],
                  ['owner_monthly_salary_nu', 'Owner Salary Injection'],
                  ['whatsapp_group_phone', 'WhatsApp Group Phone'],
                ].map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-stone-500 font-medium mb-1">{label}</label>
                    <input
                      type="text"
                      value={paramForm[key] ?? ''}
                      onChange={e => setParamForm({ ...paramForm, [key]: e.target.value })}
                      className="w-full border border-stone-300 rounded px-2 py-1.5 font-semibold text-blue-900 bg-amber-50/40"
                    />
                  </div>
                ))}
              </div>
            </form>

            {/* KPI Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white border border-stone-200 rounded-lg p-4">
                <p className="text-xs text-stone-500">Benchmark Monthly Output</p>
                <p className="text-xl font-bold text-stone-900">{dashboard.benchmarks.monthly_sheets.toLocaleString()} sheets</p>
                <p className="text-xs text-stone-400">{paramForm.sheets_per_day} sheets × {paramForm.days_per_month} days</p>
              </div>
              <div className="bg-white border border-stone-200 rounded-lg p-4">
                <p className="text-xs text-stone-500">True Daily Additives Burn</p>
                <p className="text-xl font-bold text-amber-800">{fmtNu(dashboard.benchmarks.daily_additives_burn)}/day</p>
                <p className="text-xs text-stone-400">{fmtNu(dashboard.benchmarks.daily_additives_burn * Number(paramForm.days_per_month || 26))}/mo active</p>
              </div>
              <div className="bg-white border border-stone-200 rounded-lg p-4">
                <p className="text-xs text-stone-500">Closing Raw Bark Stock</p>
                <p className="text-xl font-bold text-emerald-800">{dashboard.benchmarks.current_rm_stock_kg} kg</p>
                <p className="text-xs text-stone-400">~{dashboard.benchmarks.rm_days_left} production days</p>
              </div>
              <div className="bg-white border border-stone-200 rounded-lg p-4">
                <p className="text-xs text-stone-500">Ama Doma INR Pool Used</p>
                <p className="text-xl font-bold text-indigo-800">INR {dashboard.ama_doma_inr_total.toLocaleString()}</p>
                <p className="text-xs text-stone-400">Pending Doma harvest offset</p>
              </div>
            </div>

            {/* Monthly P&L Table */}
            <div className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-x-auto">
              <div className="p-4 border-b border-stone-200 flex items-center justify-between">
                <h3 className="text-sm font-bold text-stone-800">Monthly P&L & Unit Cost of Production (COP)</h3>
                <span className="text-xs text-stone-500">Auto-calculated from live PostgreSQL ledgers</span>
              </div>
              <table className="w-full text-xs text-right">
                <thead className="bg-stone-800 text-stone-100">
                  <tr>
                    <th className="p-2.5 text-left">Month</th>
                    <th className="p-2.5">RM Bought (kg)</th>
                    <th className="p-2.5">RM Used (Nu.)</th>
                    <th className="p-2.5">RM Stock (kg)</th>
                    <th className="p-2.5">Transport</th>
                    <th className="p-2.5">Additives</th>
                    <th className="p-2.5">Utility & Maint.</th>
                    <th className="p-2.5">HR Costs</th>
                    <th className="p-2.5">Space Rent</th>
                    <th className="p-2.5">Monthly COP</th>
                    <th className="p-2.5">Unit COP/Sheet</th>
                    <th className="p-2.5">Sales Revenue</th>
                    <th className="p-2.5">Operating Net</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {dashboard.pnl
                    .filter(r => monthFilter === 'ALL' || r.month_code === monthFilter)
                    .map(row => (
                      <tr key={row.month_code} className="hover:bg-stone-50">
                        <td className="p-2.5 text-left font-bold">{row.month_label} <span className="text-stone-400 font-normal">({row.month_code})</span></td>
                        <td className="p-2.5">{row.purchased_kg.toLocaleString()}</td>
                        <td className="p-2.5">{row.rm_used_cost.toLocaleString()}</td>
                        <td className="p-2.5 font-medium text-emerald-700">{row.rm_stock_kg.toLocaleString()}</td>
                        <td className="p-2.5">{row.transport.toLocaleString()}</td>
                        <td className="p-2.5">{row.additives.toLocaleString()}</td>
                        <td className="p-2.5">{row.utility_maint.toLocaleString()}</td>
                        <td className="p-2.5">{row.hr_costs.toLocaleString()}</td>
                        <td className="p-2.5">{row.space_rent.toLocaleString()}</td>
                        <td className="p-2.5 font-semibold">{row.monthly_cop.toLocaleString()}</td>
                        <td className="p-2.5 text-amber-800 font-semibold">{row.unit_cop > 0 ? `Nu. ${row.unit_cop}` : '-'}</td>
                        <td className="p-2.5 font-semibold text-blue-900">{row.sales.toLocaleString()}</td>
                        <td className={`p-2.5 font-bold ${row.net_profit >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                          {row.net_profit.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: TRANSPORT & IMO */}
        {activeTab === 'transport' && (
          <div className="space-y-6">
            <form onSubmit={handleAddTransport} className="bg-white border border-stone-200 rounded-lg p-4 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-stone-800">Record Bus / Freight & IMO Dispatch</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block text-stone-500 mb-1">Trip Date</label>
                  <input type="date" value={trForm.trip_date} onChange={e => setTrForm({ ...trForm, trip_date: e.target.value })} className="w-full border rounded px-2 py-1.5" required />
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Route</label>
                  <select value={trForm.route} onChange={e => setTrForm({ ...trForm, route: e.target.value })} className="w-full border rounded px-2 py-1.5">
                    <option>Thimphu - Kalikhola</option>
                    <option>Kalikhola - Thimphu</option>
                    <option>Manitar - Kalikhola</option>
                    <option>Kalikhola - Barobisha</option>
                    <option>Barobisha - Kalikhola</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Transporter / Bus</label>
                  <select value={trForm.transporter_name} onChange={e => setTrForm({ ...trForm, transporter_name: e.target.value, payment_terms: e.target.value === 'Rinzin' ? 'Monthly Payable' : 'Paid Upfront' })} className="w-full border rounded px-2 py-1.5">
                    <option>Rinzin</option>
                    <option>Ama Transport</option>
                    <option>Kezang</option>
                    <option>Local Driver</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Cargo Type</label>
                  <select
                    value={trForm.cargo_type}
                    onChange={e => {
                      const c = e.target.value;
                      const autoRate = c === 'Raw Bark' ? 50 : c === 'Finished Paper Bundle' ? 100 : 400;
                      setTrForm({ ...trForm, cargo_type: c, rate_per_sack: autoRate, imo_required: c === 'Raw Bark' });
                    }}
                    className="w-full border rounded px-2 py-1.5"
                  >
                    <option>Raw Bark</option>
                    <option>Finished Paper Bundle</option>
                    <option>Barobisha Export</option>
                    <option>Equipment / Additives</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Sacks / Bundles</label>
                  <input type="number" value={trForm.sacks_count} onChange={e => setTrForm({ ...trForm, sacks_count: e.target.value })} className="w-full border rounded px-2 py-1.5" required />
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Rate per Sack (Nu.)</label>
                  <input type="number" value={trForm.rate_per_sack} onChange={e => setTrForm({ ...trForm, rate_per_sack: e.target.value })} className="w-full border rounded px-2 py-1.5" required />
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Vehicle No.</label>
                  <input type="text" value={trForm.vehicle_no} onChange={e => setTrForm({ ...trForm, vehicle_no: e.target.value })} className="w-full border rounded px-2 py-1.5" placeholder="BP-3A-0014" />
                </div>
                <div className="flex items-end gap-2">
                  <label className="flex items-center gap-1.5 text-xs font-medium py-2">
                    <input type="checkbox" checked={trForm.imo_required} onChange={e => setTrForm({ ...trForm, imo_required: e.target.checked })} />
                    Include IMO (Nu. 10)
                  </label>
                  <button type="submit" className="ml-auto px-3 py-1.5 bg-amber-700 text-white font-semibold rounded hover:bg-amber-600">
                    + Add Trip
                  </button>
                </div>
              </div>
            </form>

            {/* Transport Filters & Table */}
            <div className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-x-auto">
              <div className="p-3 border-b border-stone-200 flex flex-wrap items-center gap-3 text-xs">
                <span className="font-bold text-stone-700">Filter Trips:</span>
                <select value={routeFilter} onChange={e => setRouteFilter(e.target.value)} className="border rounded px-2 py-1">
                  <option value="ALL">All Routes</option>
                  <option>Thimphu - Kalikhola</option>
                  <option>Kalikhola - Thimphu</option>
                  <option>Manitar - Kalikhola</option>
                  <option>Kalikhola - Barobisha</option>
                  <option>Barobisha - Kalikhola</option>
                </select>
                <select value={cargoFilter} onChange={e => setCargoFilter(e.target.value)} className="border rounded px-2 py-1">
                  <option value="ALL">All Cargo Types</option>
                  <option>Raw Bark</option>
                  <option>Finished Paper Bundle</option>
                  <option>Barobisha Export</option>
                </select>
                <span className="ml-auto font-bold text-amber-900">
                  Filtered Total: {fmtNu(filteredTransport.reduce((a, b) => a + Number(b.total_cost), 0))} ({filteredTransport.reduce((a, b) => a + Number(b.sacks_count), 0)} sacks)
                </span>
              </div>
              <table className="w-full text-xs text-left">
                <thead className="bg-stone-800 text-stone-100">
                  <tr>
                    <th className="p-2.5">Date</th>
                    <th className="p-2.5">Month</th>
                    <th className="p-2.5">Route</th>
                    <th className="p-2.5">Transporter</th>
                    <th className="p-2.5">Cargo</th>
                    <th className="p-2.5 text-right">Sacks</th>
                    <th className="p-2.5 text-right">Rate</th>
                    <th className="p-2.5 text-right">IMO</th>
                    <th className="p-2.5 text-right">Total Cost</th>
                    <th className="p-2.5">Terms</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {filteredTransport.map(t => (
                    <tr key={t.id} className="hover:bg-stone-50">
                      <td className="p-2.5">{String(t.trip_date).slice(0, 10)}</td>
                      <td className="p-2.5 font-semibold">{t.month_code}</td>
                      <td className="p-2.5">{t.route}</td>
                      <td className="p-2.5">{t.transporter_name}</td>
                      <td className="p-2.5">{t.cargo_type}</td>
                      <td className="p-2.5 text-right">{t.sacks_count}</td>
                      <td className="p-2.5 text-right">{t.rate_per_sack}</td>
                      <td className="p-2.5 text-right">{t.imo_required ? `Yes (${t.imo_cost})` : 'No'}</td>
                      <td className="p-2.5 text-right font-bold">{fmtNu(t.total_cost)}</td>
                      <td className="p-2.5">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${t.payment_terms.includes('Monthly') ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {t.payment_terms}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: RM & COO PERMITS */}
        {activeTab === 'rm' && dashboard && (
          <div className="space-y-6">
            {/* COO Permit Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dashboard.coo_permits.map(c => {
                const pctUsed = Math.min(100, (Number(c.rm_linked_kg) / Number(c.approved_qty_kg)) * 100);
                const low = (100 - pctUsed) <= Number(c.alert_threshold_pct);
                return (
                  <div key={c.id} className={`bg-white border rounded-lg p-4 shadow-sm ${low ? 'border-red-400' : 'border-stone-200'}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-bold uppercase text-stone-400">Certificate of Origin</span>
                        <h4 className="text-base font-bold text-stone-900">COO #{c.coo_number}</h4>
                        <p className="text-xs text-stone-500">Issued: {String(c.issue_date).slice(0, 10)}</p>
                      </div>
                      <a
                        href={makeWaLink(`📋 *COO PERMIT STATUS — #${c.coo_number}*\n• Approved: ${c.approved_qty_kg} kg\n• Used: ${c.rm_linked_kg} kg\n• Remaining Balance: *${c.balance_kg} kg*`)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 px-2.5 py-1 bg-green-600 text-white rounded text-xs font-semibold"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> Share WA
                      </a>
                    </div>
                    <div className="mt-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Used: <b>{Number(c.rm_linked_kg)} kg</b> / {Number(c.approved_qty_kg)} kg</span>
                        <span className={low ? 'text-red-600 font-bold' : 'text-emerald-700 font-bold'}>
                          Balance: {Number(c.balance_kg)} kg
                        </span>
                      </div>
                      <div className="w-full bg-stone-200 rounded-full h-2">
                        <div className={`h-2 rounded-full ${low ? 'bg-red-600' : 'bg-emerald-600'}`} style={{ width: `${pctUsed}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add RM Purchase Form */}
            <form onSubmit={handleAddRm} className="bg-white border border-stone-200 rounded-lg p-4 shadow-sm">
              <h3 className="text-sm font-bold text-stone-800 mb-3">Log Raw Bark Purchase (Auto-Deducts Linked COO Balance)</h3>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-xs">
                <div>
                  <label className="block text-stone-500 mb-1">Date</label>
                  <input type="date" value={rmForm.purchase_date} onChange={e => setRmForm({ ...rmForm, purchase_date: e.target.value })} className="w-full border rounded px-2 py-1.5" required />
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Dealer</label>
                  <input type="text" value={rmForm.dealer_name} onChange={e => setRmForm({ ...rmForm, dealer_name: e.target.value })} className="w-full border rounded px-2 py-1.5" />
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Quantity (Kg)</label>
                  <input type="number" value={rmForm.qty_kg} onChange={e => setRmForm({ ...rmForm, qty_kg: e.target.value })} className="w-full border rounded px-2 py-1.5" required />
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Rate (Nu./Kg)</label>
                  <input type="number" step="0.01" value={rmForm.rate_per_kg} onChange={e => setRmForm({ ...rmForm, rate_per_kg: e.target.value })} className="w-full border rounded px-2 py-1.5" required />
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Deduct from COO</label>
                  <select value={rmForm.coo_permit_id} onChange={e => setRmForm({ ...rmForm, coo_permit_id: e.target.value })} className="w-full border rounded px-2 py-1.5">
                    <option value="">-- No COO / Local --</option>
                    {dashboard.coo_permits.map(c => (
                      <option key={c.id} value={c.id}>#{c.coo_number} ({c.balance_kg} kg left)</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end">
                  <button type="submit" className="w-full py-1.5 bg-amber-700 text-white font-semibold rounded hover:bg-amber-600">
                    + Record Bark
                  </button>
                </div>
              </div>
            </form>

            {/* RM Log Table */}
            <div className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-stone-800 text-stone-100">
                  <tr>
                    <th className="p-2.5">Date</th>
                    <th className="p-2.5">Month</th>
                    <th className="p-2.5">Dealer</th>
                    <th className="p-2.5 text-right">Qty (Kg)</th>
                    <th className="p-2.5 text-right">Rate</th>
                    <th className="p-2.5 text-right">Total Cost</th>
                    <th className="p-2.5">Linked COO</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {filteredRm.map(r => (
                    <tr key={r.id} className="hover:bg-stone-50">
                      <td className="p-2.5">{String(r.purchase_date).slice(0, 10)}</td>
                      <td className="p-2.5 font-semibold">{r.month_code}</td>
                      <td className="p-2.5">{r.dealer_name}</td>
                      <td className="p-2.5 text-right font-medium">{Number(r.qty_kg)}</td>
                      <td className="p-2.5 text-right">{Number(r.rate_per_kg).toFixed(2)}</td>
                      <td className="p-2.5 text-right font-bold">{fmtNu(r.total_cost)}</td>
                      <td className="p-2.5">{r.coo_number ? `COO #${r.coo_number}` : '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: SALES & ORDERS */}
        {activeTab === 'sales' && (
          <div className="space-y-6">
            <form onSubmit={handleAddSale} className="bg-white border border-stone-200 rounded-lg p-4 shadow-sm">
              <h3 className="text-sm font-bold text-stone-800 mb-3">Record Client Sale / Order (Punju Royalty @ Nu. 20, Direct/Retail @ Nu. 25–35, Bags)</h3>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-xs">
                <div>
                  <label className="block text-stone-500 mb-1">Order Date</label>
                  <input type="date" value={saleForm.order_date} onChange={e => setSaleForm({ ...saleForm, order_date: e.target.value })} className="w-full border rounded px-2 py-1.5" required />
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Client Name</label>
                  <input
                    type="text"
                    value={saleForm.client_name}
                    onChange={e => {
                      const val = e.target.value;
                      const isPunju = val.toLowerCase().includes('punju');
                      setSaleForm({
                        ...saleForm,
                        client_name: val,
                        client_tier: isPunju ? 'Printing / Wholesale' : 'Direct / Craft',
                        unit_price: isPunju ? 20 : 35
                      });
                    }}
                    className="w-full border rounded px-2 py-1.5"
                    required
                  />
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Product / Item</label>
                  <select value={saleForm.product_type} onChange={e => setSaleForm({ ...saleForm, product_type: e.target.value })} className="w-full border rounded px-2 py-1.5">
                    <option>Handmade Desho Sheets</option>
                    <option>Luxury Botanical Carry Bags</option>
                    <option>Printed Traditional Scripts</option>
                    <option>Seed Paper / Stationery</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Quantity</label>
                  <input type="number" value={saleForm.quantity} onChange={e => setSaleForm({ ...saleForm, quantity: e.target.value })} className="w-full border rounded px-2 py-1.5" required />
                </div>
                <div>
                  <label className="block text-stone-500 mb-1">Rate (Nu.)</label>
                  <input type="number" step="0.01" value={saleForm.unit_price} onChange={e => setSaleForm({ ...saleForm, unit_price: e.target.value })} className="w-full border rounded px-2 py-1.5" required />
                </div>
                <div className="flex items-end">
                  <button type="submit" className="w-full py-1.5 bg-emerald-700 text-white font-semibold rounded hover:bg-emerald-600">
                    + Save & WA Sync
                  </button>
                </div>
              </div>
            </form>

            <div className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-x-auto">
              <div className="p-3 border-b border-stone-200 flex items-center gap-3 text-xs">
                <span className="font-bold">Filter Tier:</span>
                <select value={tierFilter} onChange={e => setTierFilter(e.target.value)} className="border rounded px-2 py-1">
                  <option value="ALL">All Tiers</option>
                  <option>Printing / Wholesale</option>
                  <option>Direct / Craft</option>
                </select>
                <span className="ml-auto font-bold text-emerald-800">
                  Total Revenue: {fmtNu(filteredSales.reduce((a, b) => a + Number(b.sales_amount), 0))} ({filteredSales.reduce((a, b) => a + Number(b.quantity), 0).toLocaleString()} units)
                </span>
              </div>
              <table className="w-full text-xs text-left">
                <thead className="bg-stone-800 text-stone-100">
                  <tr>
                    <th className="p-2.5">Date</th>
                    <th className="p-2.5">Month</th>
                    <th className="p-2.5">Client</th>
                    <th className="p-2.5">Tier</th>
                    <th className="p-2.5">Product</th>
                    <th className="p-2.5 text-right">Qty</th>
                    <th className="p-2.5 text-right">Rate</th>
                    <th className="p-2.5 text-right">Amount</th>
                    <th className="p-2.5 text-center">WhatsApp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {filteredSales.map(s => (
                    <tr key={s.id} className="hover:bg-stone-50">
                      <td className="p-2.5">{String(s.order_date).slice(0, 10)}</td>
                      <td className="p-2.5 font-semibold">{s.month_code}</td>
                      <td className="p-2.5 font-bold">{s.client_name}</td>
                      <td className="p-2.5">{s.client_tier}</td>
                      <td className="p-2.5">{s.product_type}</td>
                      <td className="p-2.5 text-right">{Number(s.quantity).toLocaleString()}</td>
                      <td className="p-2.5 text-right">{Number(s.unit_price).toFixed(2)}</td>
                      <td className="p-2.5 text-right font-bold text-emerald-800">{fmtNu(s.sales_amount)}</td>
                      <td className="p-2.5 text-center">
                        <a
                          href={makeWaLink(`📦 *ORDER RECEIPT — SOUTHERN FIBER*\n• Client: ${s.client_name}\n• Item: ${s.quantity} × ${s.product_type} @ Nu. ${s.unit_price}\n• Total: *${fmtNu(s.sales_amount)}*`)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 hover:bg-green-200 rounded font-semibold"
                        >
                          <MessageCircle className="w-3 h-3" /> wa.me
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: SALARY & HR PROXY TRACKER */}
        {activeTab === 'hr' && (
          <div className="space-y-6">
            <div className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-x-auto">
              <div className="p-4 border-b border-stone-200">
                <h3 className="text-sm font-bold text-stone-800">Staff Roster, Government Nominee Proxy Splits & Pocket Money (Nu. 500)</h3>
                <p className="text-xs text-stone-500">Tracks eligible registered bank accounts vs. active workers on the floor, including Nu. 500 nominee retention and advance deductions.</p>
              </div>
              <table className="w-full text-xs text-left">
                <thead className="bg-stone-800 text-stone-100">
                  <tr>
                    <th className="p-2.5">SN</th>
                    <th className="p-2.5">Staff / Proxy Mapping</th>
                    <th className="p-2.5">Bank Account</th>
                    <th className="p-2.5">Status</th>
                    <th className="p-2.5 text-right">Pocket Retained</th>
                    <th className="p-2.5 text-right">SEP26</th>
                    <th className="p-2.5 text-right">OCT26</th>
                    <th className="p-2.5 text-right">NOV26</th>
                    <th className="p-2.5 text-right">DEC26</th>
                    <th className="p-2.5 text-right">JAN27</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {hrData.staff.map(st => {
                    const getMonthPay = m => {
                      const rec = hrData.payroll.find(p => p.staff_id === st.id && p.month_code === m);
                      return rec ? Number(rec.gross_amount).toLocaleString() : '-';
                    };
                    return (
                      <tr key={st.id} className="hover:bg-stone-50">
                        <td className="p-2.5">{st.sn}</td>
                        <td className="p-2.5 font-bold">{st.staff_name}</td>
                        <td className="p-2.5 font-mono text-stone-600">{st.account_number || 'N/A'}</td>
                        <td className="p-2.5">
                          <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${st.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'}`}>
                            {st.status}
                          </span>
                        </td>
                        <td className="p-2.5 text-right">{Number(st.pocket_money_retained) > 0 ? `Nu. ${st.pocket_money_retained}` : '-'}</td>
                        <td className="p-2.5 text-right">{getMonthPay('SEP26')}</td>
                        <td className="p-2.5 text-right">{getMonthPay('OCT26')}</td>
                        <td className="p-2.5 text-right">{getMonthPay('NOV26')}</td>
                        <td className="p-2.5 text-right">{getMonthPay('DEC26')}</td>
                        <td className="p-2.5 text-right">{getMonthPay('JAN27')}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Advances & Overtime */}
            <div className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-x-auto">
              <div className="p-3 border-b border-stone-200 font-bold text-xs text-stone-800">
                Salary Advances & Overtime Ledger
              </div>
              <table className="w-full text-xs text-left">
                <thead className="bg-stone-100 text-stone-700">
                  <tr>
                    <th className="p-2.5">Staff</th>
                    <th className="p-2.5">Type</th>
                    <th className="p-2.5 text-right">Principal / Hours</th>
                    <th className="p-2.5 text-right">Months / Rate</th>
                    <th className="p-2.5 text-right">Monthly Ded. / Total</th>
                    <th className="p-2.5">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {hrData.advances_overtime.map(a => (
                    <tr key={a.id}>
                      <td className="p-2.5 font-semibold">{a.staff_name}</td>
                      <td className="p-2.5">{a.record_type}</td>
                      <td className="p-2.5 text-right">{Number(a.principal_or_hours).toLocaleString()}</td>
                      <td className="p-2.5 text-right">{Number(a.months_or_rate)}</td>
                      <td className="p-2.5 text-right font-bold">{fmtNu(a.monthly_deduction_or_total)}</td>
                      <td className="p-2.5 text-stone-600">{a.remarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: CAPEX, AMA DOMA INR & OWNER CASHFLOW */}
        {activeTab === 'capex' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-stone-200 rounded-lg p-4">
                <p className="text-xs text-stone-500">Total CapEx Outlay (Main + Extension)</p>
                <p className="text-xl font-bold text-stone-900">
                  {fmtNu(capexData.capex.reduce((a, b) => a + Number(b.total_nu), 0))}
                </p>
              </div>
              <div className="bg-white border border-stone-200 rounded-lg p-4">
                <p className="text-xs text-stone-500">Ama Doma INR Pool Used (Indian Vendor)</p>
                <p className="text-xl font-bold text-indigo-800">
                  INR {capexData.ama_doma_inr.reduce((a, b) => a + Number(b.amount_inr), 0).toLocaleString()}
                </p>
              </div>
              <div className="bg-white border border-stone-200 rounded-lg p-4">
                <p className="text-xs text-stone-500">Family Contributions Logged</p>
                <p className="text-xl font-bold text-amber-800">
                  {fmtNu(capexData.cashflows.filter(c => c.flow_category === 'Family Contribution Outflow').reduce((a, b) => a + Number(b.amount_nu), 0))}
                </p>
              </div>
            </div>

            {/* Ama Doma INR Entry */}
            <form onSubmit={handleAddDoma} className="bg-white border border-stone-200 rounded-lg p-4 shadow-sm">
              <h3 className="text-sm font-bold text-stone-800 mb-3">Log Ama Doma INR Payment (With Receipt Screenshot Link)</h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
                <input type="date" value={domaForm.txn_date} onChange={e => setDomaForm({ ...domaForm, txn_date: e.target.value })} className="border rounded px-2 py-1.5" required />
                <input type="number" placeholder="Amount INR" value={domaForm.amount_inr} onChange={e => setDomaForm({ ...domaForm, amount_inr: e.target.value })} className="border rounded px-2 py-1.5" required />
                <input type="text" placeholder="Purpose (e.g., Caustic Soda Siliguri)" value={domaForm.purpose} onChange={e => setDomaForm({ ...domaForm, purpose: e.target.value })} className="border rounded px-2 py-1.5" required />
                <input type="url" placeholder="Receipt Screenshot URL (Cloudinary/Drive)" value={domaForm.receipt_url} onChange={e => setDomaForm({ ...domaForm, receipt_url: e.target.value })} className="border rounded px-2 py-1.5" />
                <button type="submit" className="bg-indigo-700 text-white font-semibold rounded py-1.5 hover:bg-indigo-600">+ Log INR Spend</button>
              </div>
            </form>

            {/* Ama Doma Table */}
            <div className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-stone-800 text-stone-100">
                  <tr>
                    <th className="p-2.5">Date</th>
                    <th className="p-2.5">Month</th>
                    <th className="p-2.5 text-right">Amount (INR)</th>
                    <th className="p-2.5">Purpose / Chemical</th>
                    <th className="p-2.5">Settlement Status</th>
                    <th className="p-2.5">Receipt Proof</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {capexData.ama_doma_inr.map(d => (
                    <tr key={d.id}>
                      <td className="p-2.5">{String(d.txn_date).slice(0, 10)}</td>
                      <td className="p-2.5 font-semibold">{d.month_code}</td>
                      <td className="p-2.5 text-right font-bold">INR {Number(d.amount_inr).toLocaleString()}</td>
                      <td className="p-2.5">{d.purpose}</td>
                      <td className="p-2.5">{d.reimbursement_status}</td>
                      <td className="p-2.5">
                        {d.receipt_url ? <a href={d.receipt_url} target="_blank" rel="noreferrer" className="text-blue-600 underline">View Screenshot</a> : <span className="text-stone-400">Not attached</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 7: ADDITIVES STOCK */}
        {activeTab === 'additives' && dashboard && (
          <div className="bg-white border border-stone-200 rounded-lg shadow-sm overflow-x-auto">
            <div className="p-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-stone-800">
                  Additives Inventory & Daily Burn Tracker {inspectionMode && '(Inspection-Safe Naming Active)'}
                </h3>
                <p className="text-xs text-stone-500">Edit stock value or days used inline — triggers automatic restock warning when days left ≤ {paramForm.restock_alert_days} days.</p>
              </div>
              <a
                href={makeWaLink(
                  `🧪 *ADDITIVES STOCK STATUS — SOUTHERN FIBER*\n` +
                  dashboard.additives.map(a => `• *${inspectionMode ? a.inspection_alias : a.internal_name}:* ${a.days_left} days left (${fmtNu(a.stock_value_nu)})`).join('\n')
                )}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 text-white rounded text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" /> Share Stock Status to WA
              </a>
            </div>
            <table className="w-full text-xs text-left">
              <thead className="bg-stone-800 text-stone-100">
                <tr>
                  <th className="p-3">Additive Item</th>
                  <th className="p-3 text-right">Stock Value (Nu.)</th>
                  <th className="p-3 text-right">Daily Burn (Nu.)</th>
                  <th className="p-3 text-right">Days Covered</th>
                  <th className="p-3 text-right">Days Used</th>
                  <th className="p-3 text-right">Days Left</th>
                  <th className="p-3">Restock Flag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {dashboard.additives.map(item => (
                  <tr key={item.id} className="hover:bg-stone-50">
                    <td className="p-3 font-bold">
                      {inspectionMode ? item.inspection_alias : item.internal_name}
                      {!inspectionMode && <span className="block text-[11px] font-normal text-stone-400">Inspection Alias: {item.inspection_alias}</span>}
                    </td>
                    <td className="p-3 text-right">
                      <input
                        type="number"
                        step="0.01"
                        defaultValue={item.stock_value_nu}
                        onBlur={e => handleUpdateAdditive(item.id, 'stock_value_nu', e.target.value)}
                        className="w-24 text-right border rounded px-2 py-1 font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-3 text-right">
                      <input
                        type="number"
                        step="0.01"
                        defaultValue={item.daily_burn_rate_nu}
                        onBlur={e => handleUpdateAdditive(item.id, 'daily_burn_rate_nu', e.target.value)}
                        className="w-20 text-right border rounded px-2 py-1"
                      />
                    </td>
                    <td className="p-3 text-right">{item.days_covered}d</td>
                    <td className="p-3 text-right">
                      <input
                        type="number"
                        step="0.1"
                        defaultValue={item.days_used}
                        onBlur={e => handleUpdateAdditive(item.id, 'days_used', e.target.value)}
                        className="w-20 text-right border rounded px-2 py-1"
                      />
                    </td>
                    <td className="p-3 text-right font-bold">{item.days_left}d</td>
                    <td className="p-3">
                      {item.is_low ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-100 text-red-800 font-bold">
                          RESTOCK NOW ({item.days_left}d)
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                          OK ({item.days_left}d left)
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
