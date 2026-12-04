-- Pre-seeded data extracted directly from Southern Fiber Management Dashoboard.xlsx

INSERT INTO system_parameters (
  id, default_price_per_sheet, royalty_price_per_sheet, retail_price_per_sheet,
  bark_bus_rate_per_sack, paper_bus_rate_per_sack, imo_rate, daily_rm_usage_kg,
  sheets_per_day, days_per_month, restock_alert_days, owner_monthly_salary_nu, whatsapp_group_phone
) VALUES (
  1, 22.00, 20.00, 35.00, 50.00, 100.00, 10.00, 40.00, 350, 26, 5, 45000.00, '97577347415'
) ON CONFLICT (id) DO NOTHING;

-- Monthly Overheads (Utility/Maint & Space Rent)
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('SEP26', 'SEPTEMBER', 1, 3499.00, 4375.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('OCT26', 'OCTOBER', 2, 11747.00, 3541.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('NOV26', 'NOVEMBER', 3, 14015.00, 3718.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('DEC26', 'DECEMBER', 4, 0.00, 0.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('JAN27', 'JANUARY', 5, 0.00, 0.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('FEB27', 'FEBRUARY', 6, 0.00, 0.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('MAR27', 'MARCH', 7, 0.00, 0.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('APR27', 'APRIL', 8, 0.00, 0.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('MAY27', 'MAY', 9, 0.00, 0.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('JUN27', 'JUNE', 10, 0.00, 0.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('JUL27', 'JULY', 11, 0.00, 0.00, 26) ON CONFLICT (month_code) DO NOTHING;
INSERT INTO monthly_overheads (month_code, month_label, sort_order, utility_maint_nu, space_rent_nu, active_production_days) VALUES ('AUG27', 'AUGUST', 12, 0.00, 0.00, 26) ON CONFLICT (month_code) DO NOTHING;

-- COO Permits
INSERT INTO coo_permits (id, coo_number, issue_date, approved_qty_kg, alert_threshold_pct, status, remarks) VALUES
  (1, '985080', '2026-06-05', 300.00, 15.00, 'Active', 'First COO permit'),
  (2, '1012409', '2026-10-05', 1000.00, 15.00, 'Active', 'Second COO permit')
ON CONFLICT (id) DO NOTHING;
SELECT setval('coo_permits_id_seq', (SELECT MAX(id) FROM coo_permits));

-- Transport & IMO Logs
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-09-22', 'SEP26', 'Kalikhola - Thimphu', 'Rinzin', 'Finished Paper Bundle', 3, 100.00, 300.00, FALSE, 0, 0.00, 300.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-09-27', 'SEP26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 7, 50.00, 350.00, TRUE, 1, 10.00, 360.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-09-28', 'SEP26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 12, 50.00, 600.00, TRUE, 1, 10.00, 610.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-09-29', 'SEP26', 'Kalikhola - Thimphu', 'Rinzin', 'Finished Paper Bundle', 3, 100.00, 300.00, FALSE, 0, 0.00, 300.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-10-01', 'OCT26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 13, 50.00, 650.00, TRUE, 1, 10.00, 660.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-10-06', 'OCT26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 13, 50.00, 650.00, TRUE, 1, 10.00, 660.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-10-08', 'OCT26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 12, 50.00, 600.00, TRUE, 1, 10.00, 610.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-10-15', 'OCT26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 12, 50.00, 600.00, TRUE, 1, 10.00, 610.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-10-17', 'OCT26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 6, 50.00, 300.00, TRUE, 1, 10.00, 310.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-10-20', 'OCT26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 9, 50.00, 450.00, TRUE, 1, 10.00, 460.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-10-26', 'OCT26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 9, 50.00, 450.00, TRUE, 1, 10.00, 460.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-11-05', 'NOV26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 10, 50.00, 500.00, TRUE, 1, 10.00, 510.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-11-10', 'NOV26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 6, 50.00, 300.00, TRUE, 1, 10.00, 310.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-11-16', 'NOV26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 7, 50.00, 350.00, TRUE, 1, 10.00, 360.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-11-17', 'NOV26', 'Kalikhola - Thimphu', 'Rinzin', 'Finished Paper Bundle', 2, 100.00, 200.00, FALSE, 0, 0.00, 200.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-11-20', 'NOV26', 'Kalikhola - Thimphu', 'Rinzin', 'Finished Paper Bundle', 1, 100.00, 100.00, FALSE, 0, 0.00, 100.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-11-26', 'NOV26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 11, 50.00, 550.00, TRUE, 1, 10.00, 560.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-11-29', 'NOV26', 'Kalikhola - Thimphu', 'Rinzin', 'Finished Paper Bundle', 1, 100.00, 100.00, FALSE, 0, 0.00, 100.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-11-30', 'NOV26', 'Kalikhola - Thimphu', 'Rinzin', 'Raw Bark', 17, 50.00, 850.00, TRUE, 1, 10.00, 860.00, 'Monthly Payable', 'Paid');
INSERT INTO transport_logs (trip_date, month_code, route, transporter_name, cargo_type, sacks_count, rate_per_sack, freight_cost, imo_required, imo_count, imo_cost, total_cost, payment_terms, payment_status) VALUES ('2026-12-02', 'DEC26', 'Kalikhola - Barobisha', 'Local Driver', 'Barobisha Export', 2, 400.00, 800.00, FALSE, 0, 0.00, 800.00, 'Paid Upfront', 'Paid');

-- Raw Material Purchase Log
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-05-30', 'MAY26', 'Dhan Man Ghishing', 27.00, 35.0000, 945.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-06-07', 'JUN26', 'Dhan Man Ghishing', 49.00, 35.0000, 1715.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-06-12', 'JUN26', 'Dhan Man Ghishing', 39.00, 35.0000, 1365.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-07-12', 'JUL26', 'Dhan Man Ghishing', 57.00, 35.0000, 1995.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-08-14', 'AUG26', 'Dhan Man Ghishing', 39.00, 35.0000, 1365.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-08-20', 'AUG26', 'Dhan Man Ghishing', 62.00, 35.0000, 2170.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-01', 'SEP26', 'Dhan Man Ghishing', 27.00, 35.0000, 945.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-02', 'SEP26', 'Dhan Man Ghishing', 49.00, 35.0000, 1715.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-03', 'SEP26', 'Dhan Man Ghishing', 39.00, 35.0000, 1365.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-04', 'SEP26', 'Dhan Man Ghishing', 57.00, 35.0000, 1995.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-05', 'SEP26', 'Dhan Man Ghishing', 39.00, 35.0000, 1365.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-11', 'SEP26', 'Dhan Man Ghishing', 70.00, 35.0000, 2450.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-20', 'SEP26', 'Dhan Man Ghishing', 65.00, 35.0000, 2275.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-22', 'SEP26', 'Dhan Man Ghishing', 147.00, 35.0000, 5145.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-23', 'SEP26', 'Dhan Man Ghishing', 126.00, 35.0000, 4410.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-26', 'SEP26', 'Dhan Man Ghishing', 285.00, 40.0000, 11400.00, 1, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-09-28', 'SEP26', 'Dhan Man Ghishing', 300.00, 40.0000, 12000.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-01', 'OCT26', 'Dhan Man Ghishing', 332.00, 40.0000, 13280.00, 2, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-02', 'OCT26', 'Dhan Man Ghishing', 475.00, 40.0000, 19000.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-06', 'OCT26', 'Dhan Man Ghishing', 250.00, 40.0000, 10000.00, 2, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-06', 'OCT26', 'Dhan Man Ghishing', 178.00, 40.0000, 7120.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-07', 'OCT26', 'Dhan Man Ghishing', 416.00, 40.0000, 16640.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-08', 'OCT26', 'Dhan Man Ghishing', 600.00, 40.0000, 24000.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-12', 'OCT26', 'Dhan Man Ghishing', 181.00, 40.0000, 7240.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-14', 'OCT26', 'Dhan Man Ghishing', 400.00, 40.0000, 16000.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-15', 'OCT26', 'Dhan Man Ghishing', 400.00, 40.0000, 16000.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-17', 'OCT26', 'Dhan Man Ghishing', 150.00, 35.0000, 5250.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-20', 'OCT26', 'Dhan Man Ghishing', 270.00, 35.0000, 9450.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-10-26', 'OCT26', 'Dhan Man Ghishing', 250.00, 35.0000, 8750.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-11-05', 'NOV26', 'Dhan Man Ghishing', 256.00, 35.0000, 8960.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-11-10', 'NOV26', 'Dhan Man Ghishing', 156.00, 35.0000, 5460.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-11-14', 'NOV26', 'Dhan Man Ghishing', 187.00, 35.0000, 6545.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-11-16', 'NOV26', 'Dhan Man Ghishing', 175.00, 35.0000, 6125.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-11-23', 'NOV26', 'Dhan Man Ghishing', 662.00, 35.0000, 23170.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-11-26', 'NOV26', 'Dhan Man Ghishing', 355.00, 35.7042, 12675.00, NULL, 'Paid', NULL);
INSERT INTO rm_purchases (purchase_date, month_code, dealer_name, qty_kg, rate_per_kg, total_cost, coo_permit_id, pay_cycle, remarks) VALUES ('2026-11-30', 'NOV26', 'Dhan Man Ghishing', 523.00, 35.0000, 18305.00, NULL, 'Paid', NULL);

-- Client Sales & Orders
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-10-12', 'OCT26', 'Sungrab', 'Direct / Craft', 'Handmade Desho Sheets', 3350.00, 25.00, 83750.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-11-13', 'OCT26', 'Craft Market', 'Direct / Craft', 'Handmade Desho Sheets', 400.00, 25.00, 10000.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-11-11', 'OCT26', 'Sungrab', 'Direct / Craft', 'Handmade Desho Sheets', 3500.00, 25.00, 87500.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-11-17', 'NOV26', 'Punju', 'Printing / Wholesale', 'Handmade Desho Sheets', 1000.00, 20.00, 20000.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-11-18', 'NOV26', 'Punju', 'Printing / Wholesale', 'Handmade Desho Sheets', 1000.00, 20.00, 20000.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-11-19', 'NOV26', 'Punju', 'Printing / Wholesale', 'Handmade Desho Sheets', 1000.00, 20.00, 20000.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-11-20', 'NOV26', 'Punju', 'Printing / Wholesale', 'Handmade Desho Sheets', 1000.00, 20.00, 20000.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-11-24', 'NOV26', 'Punju', 'Printing / Wholesale', 'Handmade Desho Sheets', 1000.00, 20.00, 20000.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-11-27', 'NOV26', 'Punju', 'Printing / Wholesale', 'Handmade Desho Sheets', 1000.00, 20.00, 20000.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-11-29', 'NOV26', 'Punju', 'Printing / Wholesale', 'Handmade Desho Sheets', 1500.00, 20.00, 30000.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-12-02', 'DEC26', 'Punju', 'Printing / Wholesale', 'Handmade Desho Sheets', 500.00, 20.00, 10000.00, 'Paid');
INSERT INTO sales_orders (order_date, month_code, client_name, client_tier, product_type, quantity, unit_price, sales_amount, payment_status) VALUES ('2026-12-05', 'DEC26', 'Punju', 'Printing / Wholesale', 'Handmade Desho Sheets', 1000.00, 20.00, 20000.00, 'Paid');

-- HR Staff & Monthly Payroll
INSERT INTO hr_staff (id, sn, staff_name, account_number, status, is_govt_nominee, pocket_money_retained) VALUES (1, 0, 'AITAI MAYA MAJHI (AITE)', '218705551', 'Left', TRUE, 0.00) ON CONFLICT (id) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (1, 'SEP26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (1, 'OCT26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (1, 'NOV26', 6000.00, 0.00, 0.00, 0.00, 6000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_staff (id, sn, staff_name, account_number, status, is_govt_nominee, pocket_money_retained) VALUES (2, 1, 'GANGA DEVI GHALLEY (ASU)', '203764488', 'Active', TRUE, 0.00) ON CONFLICT (id) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (2, 'SEP26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (2, 'OCT26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (2, 'NOV26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (2, 'DEC26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_staff (id, sn, staff_name, account_number, status, is_govt_nominee, pocket_money_retained) VALUES (3, 2, 'TASHI GYELTSHEN GHALLEY (CHANG)', '130172935', 'Active', TRUE, 0.00) ON CONFLICT (id) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (3, 'SEP26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (3, 'OCT26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (3, 'NOV26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (3, 'DEC26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_staff (id, sn, staff_name, account_number, status, is_govt_nominee, pocket_money_retained) VALUES (4, 3, 'UGYEN DOLMA', '130156227', 'Active', FALSE, 0.00) ON CONFLICT (id) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'SEP26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'OCT26', 11000.00, 0.00, 0.00, 0.00, 11000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'NOV26', 5500.00, 0.00, 0.00, 0.00, 5500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'DEC26', 5500.00, 0.00, 0.00, 0.00, 5500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'JAN27', 5500.00, 0.00, 0.00, 0.00, 5500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'FEB27', 5500.00, 0.00, 0.00, 0.00, 5500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'MAR27', 5500.00, 0.00, 0.00, 0.00, 5500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'APR27', 5500.00, 0.00, 0.00, 0.00, 5500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'MAY27', 5500.00, 0.00, 0.00, 0.00, 5500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'JUN27', 5500.00, 0.00, 0.00, 0.00, 5500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'JUL27', 5500.00, 0.00, 0.00, 0.00, 5500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (4, 'AUG27', 5500.00, 0.00, 0.00, 0.00, 5500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_staff (id, sn, staff_name, account_number, status, is_govt_nominee, pocket_money_retained) VALUES (5, 4, 'UGYEN LHAMO SHERPA', '227147731', 'Active', FALSE, 0.00) ON CONFLICT (id) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'SEP26', 7000.00, 0.00, 0.00, 0.00, 7000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'OCT26', 12000.00, 0.00, 0.00, 0.00, 12000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'NOV26', 12000.00, 0.00, 0.00, 0.00, 12000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'DEC26', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'JAN27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'FEB27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'MAR27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'APR27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'MAY27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'JUN27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'JUL27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (5, 'AUG27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_staff (id, sn, staff_name, account_number, status, is_govt_nominee, pocket_money_retained) VALUES (6, 5, 'SANGAY WANGCHUK GHALLEY', '201082781', 'Active', FALSE, 0.00) ON CONFLICT (id) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (6, 'NOV26', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (6, 'DEC26', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (6, 'JAN27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (6, 'FEB27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (6, 'MAR27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (6, 'APR27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (6, 'MAY27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (6, 'JUN27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (6, 'JUL27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (6, 'AUG27', 6500.00, 0.00, 0.00, 0.00, 6500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_staff (id, sn, staff_name, account_number, status, is_govt_nominee, pocket_money_retained) VALUES (7, 6, 'SASIKALA/SISTER', '130069040', 'Active', FALSE, 0.00) ON CONFLICT (id) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (7, 'NOV26', 6000.00, 0.00, 0.00, 0.00, 6000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (7, 'DEC26', 6000.00, 0.00, 0.00, 0.00, 6000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_staff (id, sn, staff_name, account_number, status, is_govt_nominee, pocket_money_retained) VALUES (8, 7, 'CHODEN/CHUNKU (SASIKALA/FULL)', NULL, 'Active', TRUE, 500.00) ON CONFLICT (id) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (8, 'DEC26', 10000.00, 500.00, 0.00, 0.00, 9500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_staff (id, sn, staff_name, account_number, status, is_govt_nominee, pocket_money_retained) VALUES (9, 8, 'DEDE (SANGAY + SASIKALA/UGYEN L)', '221330426', 'Active', TRUE, 500.00) ON CONFLICT (id) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (9, 'NOV26', 13500.00, 500.00, 2500.00, 0.00, 10500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (9, 'DEC26', 13500.00, 500.00, 2500.00, 0.00, 10500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (9, 'JAN27', 13000.00, 500.00, 2500.00, 0.00, 10000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_staff (id, sn, staff_name, account_number, status, is_govt_nominee, pocket_money_retained) VALUES (10, 9, 'DAJU (UGYEN D)', '201082781', 'Active', TRUE, 500.00) ON CONFLICT (id) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (10, 'NOV26', 7500.00, 500.00, 2500.00, 0.00, 4500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (10, 'DEC26', 7500.00, 500.00, 2500.00, 0.00, 4500.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
INSERT INTO hr_monthly_payroll (staff_id, month_code, gross_amount, pocket_money_deducted, advance_deducted, overtime_pay, net_payable) VALUES (10, 'JAN27', 8000.00, 500.00, 2500.00, 0.00, 5000.00) ON CONFLICT (staff_id, month_code) DO NOTHING;
SELECT setval('hr_staff_id_seq', (SELECT MAX(id) FROM hr_staff));

-- HR Advances & Overtime
INSERT INTO hr_advances_overtime (staff_id, record_type, principal_or_hours, months_or_rate, monthly_deduction_or_total, remaining_balance, remarks) VALUES
  (9, 'Advance', 8000.00, 3, 2500.00, 3000.00, '30/10/26 & 15/11/26, 1,000 & 7,000, Salary Advance, Sick Dad'),
  (10, 'Advance', 7000.00, 3, 2500.00, 2000.00, '15/11/26 & 24/11/26, 5,000 & 2,000, Salary Advance, Dad Expired'),
  (2, 'Overtime', 44.00, 3.00, 132.00, 0.00, 'Overtime hours logged'),
  (9, 'Overtime', 20.00, 3.00, 60.00, 0.00, 'Overtime hours logged');

-- CapEx Items (Main Schedule & Extension)
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Dryer Rods', 1.00, 720.000, 720.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Dryer Sheets', 4.00, 4250.000, 17000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Welder Charge', 1.00, 13000.000, 13000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Screen', 3.00, 25000.000, 75000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Boiler', 1.00, 75000.000, 75000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Additives Sample', 1.00, 1000.000, 1000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Additives', 75.00, 150.000, 11250.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Screen Frames', 3.00, 1400.000, 4200.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Jack & Press Platform', 1.00, 3300.000, 3300.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Mixer/Apron/Scrub/Brush', 1.00, 5500.000, 5500.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Raw Material (Wet)', 292.00, 35.000, 10220.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Packaging Materials', 1.00, 8000.000, 8000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Beater Welder Charge', 3.00, 2166.666, 6500.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Beater Materials', 1.00, 58898.000, 58898.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Beater Sheet', 1.00, 8091.000, 8091.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Heat Stamping Set', 1.00, 3500.000, 3500.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Bamboo Slicer Machine', 1.00, 10000.000, 10000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Gyser Heating Element', 12.00, 700.000, 8400.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Herbarium Set', 1.00, 210.000, 210.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Transportation Cost', 1.00, 10000.000, 10000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Adhoc Costs', 1.00, 6264.000, 6264.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Office Wifi & Signboard', 2.00, 5250.000, 10500.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Space Security', 1.00, 10827.280, 10827.28);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Space', 1.00, 3541.000, 3541.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Others', 2.00, 8600.000, 17200.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Wokstation', 1.00, 139130.000, 139130.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Main Schedule', 'Royalty Car', 1.00, 685000.000, 685000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Gyser Heating Element', 12.00, 680.000, 8160.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Dryers', 0.00, 1500.000, 0.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Wiring & Wires', 0.00, 1500.000, 0.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Cement', 9.00, 450.000, 4050.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Labour Charge', 5.00, 1100.000, 5500.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Electrical Items', 1.00, 8160.000, 8160.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Jigme Extension Bill', 1.00, 20000.000, 20000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Other Additions', 1.00, 2760.000, 2760.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'CGI Sheet Laying', 1.00, 800.000, 800.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Screen Printing Materials', 1.00, 4700.000, 4700.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Boiler Advance', 1.00, 5000.000, 5000.00);
INSERT INTO capex_items (schedule_type, particular, qty, rate_nu, total_nu) VALUES ('Extension', 'Boiler Due', 1.00, 60000.000, 60000.00);

-- Ama Doma INR Use Records
INSERT INTO ama_doma_inr_records (txn_date, month_code, amount_inr, purpose, reimbursement_status) VALUES ('2026-10-13', 'OCT26', 7320.00, 'Caustic Soda from Siliguri', 'Pending Doma Offset');
INSERT INTO ama_doma_inr_records (txn_date, month_code, amount_inr, purpose, reimbursement_status) VALUES ('2026-11-01', 'NOV26', 5000.00, 'Caustic Soda from Siliguri', 'Pending Doma Offset');
INSERT INTO ama_doma_inr_records (txn_date, month_code, amount_inr, purpose, reimbursement_status) VALUES ('2026-11-25', 'NOV26', 8000.00, 'Starch from Amedabad', 'Pending Doma Offset');
INSERT INTO ama_doma_inr_records (txn_date, month_code, amount_inr, purpose, reimbursement_status) VALUES ('2026-12-01', 'DEC26', 7320.00, 'Caustic Soda from Siliguri', 'Pending Doma Offset');
INSERT INTO ama_doma_inr_records (txn_date, month_code, amount_inr, purpose, reimbursement_status) VALUES ('2026-12-01', 'DEC26', 11170.00, '2 Caustic Soda and 1 Starch', 'Pending Doma Offset');

-- Family Contributions & Owner Salary Injections
INSERT INTO family_owner_cashflows (txn_date, month_code, flow_category, amount_nu, remarks) VALUES ('2026-10-15', 'OCT26', 'Family Contribution Outflow', 5000.00, 'Khepasung');
INSERT INTO family_owner_cashflows (txn_date, month_code, flow_category, amount_nu, remarks) VALUES ('2026-10-20', 'OCT26', 'Family Contribution Outflow', 5000.00, 'Dashain');
INSERT INTO family_owner_cashflows (txn_date, month_code, flow_category, amount_nu, remarks) VALUES ('2026-11-20', 'NOV26', 'Family Contribution Outflow', 5000.00, 'Tshechu');
INSERT INTO family_owner_cashflows (txn_date, month_code, flow_category, amount_nu, remarks) VALUES ('2026-11-24', 'NOV26', 'Family Contribution Outflow', 5000.00, 'After Tshechu');
INSERT INTO family_owner_cashflows (txn_date, month_code, flow_category, amount_nu, remarks) VALUES ('2026-11-30', 'NOV26', 'Family Contribution Outflow', 2500.00, 'GMC');
INSERT INTO family_owner_cashflows (txn_date, month_code, flow_category, amount_nu, remarks) VALUES ('2026-09-30', 'SEP26', 'Owner Salary Injection', 45000.00, 'Monthly personal salary invested into Southern Fiber');
INSERT INTO family_owner_cashflows (txn_date, month_code, flow_category, amount_nu, remarks) VALUES ('2026-10-31', 'OCT26', 'Owner Salary Injection', 45000.00, 'Monthly personal salary invested into Southern Fiber');
INSERT INTO family_owner_cashflows (txn_date, month_code, flow_category, amount_nu, remarks) VALUES ('2026-11-30', 'NOV26', 'Owner Salary Injection', 45000.00, 'Monthly personal salary invested into Southern Fiber');
INSERT INTO family_owner_cashflows (txn_date, month_code, flow_category, amount_nu, remarks) VALUES ('2026-12-31', 'DEC26', 'Owner Salary Injection', 45000.00, 'Monthly personal salary invested into Southern Fiber');

-- Additives Stock
INSERT INTO additives_stock (internal_name, inspection_alias, stock_value_nu, daily_burn_rate_nu, days_used) VALUES
  ('Caustic Soda', 'Washing Powder', 7530.34, 124.00, 0.0),
  ('Maize Starch (Oxidized/Cationic)', 'Maize Starch', 13499.00, 80.00, 0.0),
  ('Jelly (PAM/Sizing)', 'Natural Plant Binder', 7000.00, 26.50, 75.8)
ON CONFLICT (internal_name) DO NOTHING;