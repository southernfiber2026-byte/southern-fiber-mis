-- Southern Fiber MIS PostgreSQL Schema

CREATE TABLE IF NOT EXISTS system_parameters (
    id SERIAL PRIMARY KEY,
    default_price_per_sheet NUMERIC(10,2) NOT NULL DEFAULT 22.00,
    royalty_price_per_sheet NUMERIC(10,2) NOT NULL DEFAULT 20.00,
    retail_price_per_sheet NUMERIC(10,2) NOT NULL DEFAULT 35.00,
    bark_bus_rate_per_sack NUMERIC(10,2) NOT NULL DEFAULT 50.00,
    paper_bus_rate_per_sack NUMERIC(10,2) NOT NULL DEFAULT 100.00,
    imo_rate NUMERIC(10,2) NOT NULL DEFAULT 10.00,
    daily_rm_usage_kg NUMERIC(10,2) NOT NULL DEFAULT 40.00,
    sheets_per_day INTEGER NOT NULL DEFAULT 350,
    days_per_month INTEGER NOT NULL DEFAULT 26,
    restock_alert_days INTEGER NOT NULL DEFAULT 5,
    owner_monthly_salary_nu NUMERIC(12,2) NOT NULL DEFAULT 45000.00,
    whatsapp_group_phone VARCHAR(30) NOT NULL DEFAULT '97577347415',
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS monthly_overheads (
    month_code VARCHAR(10) PRIMARY KEY,
    month_label VARCHAR(20) NOT NULL,
    sort_order INTEGER NOT NULL,
    utility_maint_nu NUMERIC(12,2) NOT NULL DEFAULT 0,
    space_rent_nu NUMERIC(12,2) NOT NULL DEFAULT 0,
    active_production_days INTEGER NOT NULL DEFAULT 26
);

CREATE TABLE IF NOT EXISTS coo_permits (
    id SERIAL PRIMARY KEY,
    coo_number VARCHAR(50) UNIQUE NOT NULL,
    issue_date DATE NOT NULL,
    approved_qty_kg NUMERIC(12,2) NOT NULL,
    alert_threshold_pct NUMERIC(5,2) NOT NULL DEFAULT 15.00,
    status VARCHAR(20) NOT NULL DEFAULT 'Active',
    remarks TEXT
);

CREATE TABLE IF NOT EXISTS transport_logs (
    id SERIAL PRIMARY KEY,
    trip_date DATE NOT NULL,
    month_code VARCHAR(10) NOT NULL,
    route VARCHAR(80) NOT NULL DEFAULT 'Kalikhola - Thimphu',
    transporter_name VARCHAR(80) NOT NULL DEFAULT 'Rinzin',
    vehicle_no VARCHAR(40),
    cargo_type VARCHAR(50) NOT NULL DEFAULT 'Raw Bark',
    sacks_count INTEGER NOT NULL DEFAULT 0,
    rate_per_sack NUMERIC(10,2) NOT NULL DEFAULT 50.00,
    freight_cost NUMERIC(12,2) NOT NULL DEFAULT 0,
    imo_required BOOLEAN NOT NULL DEFAULT FALSE,
    imo_count INTEGER NOT NULL DEFAULT 0,
    imo_cost NUMERIC(10,2) NOT NULL DEFAULT 0,
    total_cost NUMERIC(12,2) NOT NULL DEFAULT 0,
    payment_terms VARCHAR(40) NOT NULL DEFAULT 'Monthly Payable',
    payment_status VARCHAR(20) NOT NULL DEFAULT 'Paid',
    remarks TEXT
);

CREATE TABLE IF NOT EXISTS rm_purchases (
    id SERIAL PRIMARY KEY,
    purchase_date DATE NOT NULL,
    month_code VARCHAR(10) NOT NULL,
    dealer_name VARCHAR(80) DEFAULT 'Dhan Man Ghishing',
    qty_kg NUMERIC(12,2) NOT NULL,
    rate_per_kg NUMERIC(10,4) NOT NULL DEFAULT 35.00,
    total_cost NUMERIC(12,2) NOT NULL,
    coo_permit_id INTEGER REFERENCES coo_permits(id) ON DELETE SET NULL,
    transport_log_id INTEGER REFERENCES transport_logs(id) ON DELETE SET NULL,
    pay_cycle VARCHAR(30) DEFAULT 'Paid',
    remarks TEXT
);

CREATE TABLE IF NOT EXISTS sales_orders (
    id SERIAL PRIMARY KEY,
    order_date DATE NOT NULL,
    month_code VARCHAR(10) NOT NULL,
    client_name VARCHAR(100) NOT NULL,
    client_tier VARCHAR(50) NOT NULL DEFAULT 'Direct / Craft',
    product_type VARCHAR(80) NOT NULL DEFAULT 'Handmade Desho Sheets',
    quantity NUMERIC(12,2) NOT NULL,
    unit_price NUMERIC(10,2) NOT NULL,
    sales_amount NUMERIC(12,2) NOT NULL,
    payment_status VARCHAR(20) NOT NULL DEFAULT 'Paid',
    whatsapp_sent BOOLEAN NOT NULL DEFAULT FALSE,
    remarks TEXT
);

CREATE TABLE IF NOT EXISTS hr_staff (
    id SERIAL PRIMARY KEY,
    sn INTEGER,
    staff_name VARCHAR(120) NOT NULL,
    proxy_note VARCHAR(120),
    account_number VARCHAR(50),
    status VARCHAR(20) NOT NULL DEFAULT 'Active',
    is_govt_nominee BOOLEAN NOT NULL DEFAULT FALSE,
    pocket_money_retained NUMERIC(10,2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS hr_monthly_payroll (
    id SERIAL PRIMARY KEY,
    staff_id INTEGER REFERENCES hr_staff(id) ON DELETE CASCADE,
    month_code VARCHAR(10) NOT NULL,
    gross_amount NUMERIC(12,2) NOT NULL DEFAULT 0,
    pocket_money_deducted NUMERIC(10,2) NOT NULL DEFAULT 0,
    advance_deducted NUMERIC(10,2) NOT NULL DEFAULT 0,
    overtime_pay NUMERIC(10,2) NOT NULL DEFAULT 0,
    net_payable NUMERIC(12,2) NOT NULL DEFAULT 0,
    UNIQUE(staff_id, month_code)
);

CREATE TABLE IF NOT EXISTS hr_advances_overtime (
    id SERIAL PRIMARY KEY,
    staff_id INTEGER REFERENCES hr_staff(id) ON DELETE CASCADE,
    record_type VARCHAR(20) NOT NULL CHECK (record_type IN ('Advance', 'Overtime')),
    principal_or_hours NUMERIC(12,2) NOT NULL,
    months_or_rate NUMERIC(10,2) NOT NULL,
    monthly_deduction_or_total NUMERIC(12,2) NOT NULL,
    remaining_balance NUMERIC(12,2) NOT NULL DEFAULT 0,
    remarks TEXT
);

CREATE TABLE IF NOT EXISTS capex_items (
    id SERIAL PRIMARY KEY,
    schedule_type VARCHAR(30) NOT NULL CHECK (schedule_type IN ('Main Schedule', 'Extension')),
    particular VARCHAR(120) NOT NULL,
    qty NUMERIC(10,2) NOT NULL DEFAULT 1,
    rate_nu NUMERIC(12,3) NOT NULL,
    total_nu NUMERIC(12,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS ama_doma_inr_records (
    id SERIAL PRIMARY KEY,
    txn_date DATE NOT NULL,
    month_code VARCHAR(10) NOT NULL,
    amount_inr NUMERIC(12,2) NOT NULL,
    purpose VARCHAR(150) NOT NULL,
    receipt_url TEXT,
    reimbursement_status VARCHAR(40) NOT NULL DEFAULT 'Pending Doma Offset'
);

CREATE TABLE IF NOT EXISTS family_owner_cashflows (
    id SERIAL PRIMARY KEY,
    txn_date DATE NOT NULL,
    month_code VARCHAR(10) NOT NULL,
    flow_category VARCHAR(50) NOT NULL,
    amount_nu NUMERIC(12,2) NOT NULL,
    remarks VARCHAR(150)
);

CREATE TABLE IF NOT EXISTS additives_stock (
    id SERIAL PRIMARY KEY,
    internal_name VARCHAR(100) UNIQUE NOT NULL,
    inspection_alias VARCHAR(100) NOT NULL,
    stock_value_nu NUMERIC(12,2) NOT NULL,
    daily_burn_rate_nu NUMERIC(10,2) NOT NULL,
    days_used NUMERIC(10,2) NOT NULL DEFAULT 0,
    updated_at TIMESTAMP DEFAULT NOW()
);
