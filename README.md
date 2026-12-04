# Southern Fiber — Dynamic MIS & ERP (GitHub + Render)

Full-stack Management Information System (PostgreSQL + Node.js/Express + React/Tailwind) built for **Southern Fiber** (Farm Goan, Lhamoi Zingkha & Changzamtok Design Lab, Thimphu).

## Key Features
1. **Dynamic Monthly P&L & Unit COP:** Live calculation from editable production parameters (`Price/Sheet`, `Bus Rate`, `IMO Rate`, `Daily RM Usage`, `Sheets/Day`, `Days/Month`, `Restock Threshold`). Fixes Excel's additives double-counting by multiplying actual daily burn (`Nu. 230.50/day`) by active days (`26 = Nu. 5,993/mo`) instead of expensing full inventory balance.
2. **Segregated Transport & IMO Log:** Filter by route (`Thimphu–Kalikhola`, `Kalikhola–Thimphu`, `Manitar–Kalikhola`, `Kalikhola–Barobisha`), cargo type (`Raw Bark @ Nu. 50/sack`, `Finished Paper @ Nu. 100/sack`, `Barobisha Export`), transporter (`Rinzin` monthly payable vs. upfront drivers), and IMO fee (`Nu. 10/IMO`).
3. **RM Purchases & COO Permit Auto-Deduction:** Links raw bark purchases (`Nu. 35–40/kg`) directly to Certificate of Origin permits (`#985080`, `#1012409`) with automatic balance deduction, perpetual stock roll-forward, and low-stock / COO exhaustion warnings.
4. **Multi-Tier Sales & Client Orders:** Supports `Punju` royalty/wholesale (`Nu. 20/sheet`), Direct/Craft (`Nu. 25–35/sheet`), and value-added products (carry bags, custom scripts) with 1-click `wa.me` client order sharing.
5. **HR Proxy Payroll & Advance Tracker:** Tracks registered government-support nominees vs. actual floor workers, auto-deducts the `Nu. 500` pocket-money retention, computes monthly advance installments (`Dede`, `Daju`), and calculates overtime.
6. **CapEx, Ama Doma INR Pool & Owner Cashflow:** Separates `Nu. 1,321,381.28` CapEx (`Main + Extension`) from operating COP, tracks INR advances via Ama's *Doma* vendor (`Nu. 38,810`) with receipt screenshot URLs, and integrates your `Nu. 45,000/mo` salary injection and family contributions.
7. **Additives Stock & Inspection Safe Mode:** Toggle **Inspection Mode** to switch `Caustic Soda` → `Washing Powder` across the UI and CSV exports while tracking daily burn rates (`124`, `80`, `26.50 Nu./day`) and restock flags.
8. **WhatsApp (`+975 77347415`) Integration:** Instant 1-click `wa.me` alert & report generators on every module + automated Render Cron Job (`src/cronAlerts.js`) for daily low-stock/COO checks and monthly executive P&L digests.

## Quick Deploy on Render (`onrender.com`)
1. Push this `southern-fiber-mis` folder to a private **GitHub** repository.
2. Log in to **Render** (`dashboard.render.com`) → **New +** → **Blueprint** → select your GitHub repo.
3. Render reads `render.yaml` and automatically provisions:
   - `southern-fiber-db` (PostgreSQL)
   - `southern-fiber-mis-api` (Node/Express backend — auto-runs `schema.sql` & `seed.sql` on first boot)
   - `southern-fiber-mis-ui` (React static site)
   - `southern-fiber-daily-alerts` (Cron worker at 6:00 PM BST)
4. *(Optional)* To send WhatsApp messages silently without clicking `wa.me`, set `WHATSAPP_WEBHOOK_URL` and `WHATSAPP_API_TOKEN` in Render Environment Variables (compatible with Meta WhatsApp Cloud API, UltraMsg, or a self-hosted Baileys/whatsapp-web.js webhook).
