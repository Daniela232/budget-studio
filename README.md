# Budget Studio

A private-by-default, browser-based budget tracker built with plain HTML, CSS and JavaScript. No dependencies, API keys, backend, or build process.

## Deploy with GitHub Pages

1. Create a GitHub repository named `budget-studio` (public is simplest for free GitHub Pages hosting).
2. Upload `index.html` and `.nojekyll` to the root of the `main` branch. Upload this README too if desired.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. After GitHub finishes publishing, open the site URL shown in Settings → Pages. The usual URL format is `https://daniela232.github.io/budget-studio/`.

To run locally, serve the folder using `python3 -m http.server 8000` and open `http://localhost:8000`. Native JavaScript modules require HTTP(S).

## Version 1.11 — paycheck deposit splits

On Paychecks, assign projected and actual take-home deposits to checking and savings accounts. Copy an earlier paycheck plan without actuals, and see unallocated amounts or over-allocation warnings. The Bill calendar and Credit cards funding table compares projected and actual deposits with remaining bills and planned card payments in the selected period; this is not a bank balance or complete cash flow. Deposits are included in backups and Excel exports, and never increase income totals. No bank transfers, login or cloud database are enabled.

## Version 1.10 — payment accounts and credit cards

Assign checking or savings accounts to fixed bills or recurring templates. The Bill calendar groups unpaid bills and planned card payments by funding account. Credit cards have a separate editable register with current/statement balances, limits, available credit, utilization, minimum/planned payments, APR, next closing and due dates, and a payment account. Existing debt rows with positive credit limits migrate to Credit cards when loading old backups. Payoff simulations include cards and loans; account balance snapshots for net worth remain separate and manual. Card payments are cash allocations, not new expenses or actual bank transfers. Closing/due dates need manual updating. All data remains local and the new records are included in backups and Excel exports.

## Version 1.9 — Budget Tracker feature merge

Appearance: light, dark and system themes. Overview: dismissible budget and due-date alerts with a configurable percentage threshold. Fixed and variable rows: projected-only editing scope for matching existing rows; historical actuals are never changed. Paychecks: reusable template fills empty projections and newly generated dates. Bill calendar: monthly, quarterly, six-month and annual schedules anchored to first month, plus detailed paycheck windows, three-paycheck month labels and checking balance snapshot estimates. Imports: grouped merchant classifications with individual exceptions and manual approval. Startup displays a fallback message if JavaScript fails. No API calls or paid services added. The original tracker is unchanged.

Additional improvements: custom statement column mapping (including choosing a header row and rebuilding the preview), and optional sinking-fund links on recurring templates and bills. Pay from fund records a matching withdrawal and bill actual on the bill date; undo removes only the withdrawal, retaining the actual expense. Confirm that a manual withdrawal was not already entered. Linked withdrawals cannot be edited or deleted independently. Still planned: original JSON migration, PDF/OCR, complete transaction reconciliation, IndexedDB, full undo/redo and secure optional AI. Existing backup format remains compatible.

## Version 1.8 — native JavaScript modules

No framework, bundler, paid service, or dependency installation is required. GitHub Pages serves the same application from `index.html`; the storage key and backup format are unchanged. Use the same browser and site URL to access your existing data.

| File | Responsibility |
| --- | --- |
| `index.html` | Static HTML shell |
| `assets/styles.css` | Layout, theme, responsive styling |
| `src/app.js` | Application controller, routing, events, startup |
| `src/utils.js` | Date, money, escaping and download helpers |
| `src/state.js` | Shared state, storage and backup validation |
| `src/calculations.js` | Budget totals, pay periods, fund balances and targets |
| `src/ui.js` | Reusable UI components |
| `src/charts.js` | Charts, financial analytics and local insights |
| `src/budget-pages.js` | Dashboard and budgeting page views |
| `src/records.js` | Create/copy budget records and example data |
| `src/imports.js` | CSV import, classification, review, ledger and Excel export |
| `src/xlsx-reader.js` | Browser-local Excel reading |
| `src/planner-data.js` | Planner schemas and validation |
| `src/planner.js` | Accounts, bills, goals, debt, security and advanced analytics |
| `tests/smoke.cjs` | Node module-loading and regression tests |

Run locally with `python3 -m http.server 8000` and open `http://localhost:8000`. Native modules must be served via HTTP(S); double-clicking `index.html` is no longer supported. Run `npm test` (or `node tests/smoke.cjs`) with Node 18 or later; no npm install needed. Module scopes, all 14 page renders, sample data persistence, backup validation and core financial calculations were checked with a simulated DOM. Full real-browser interaction and the actual Node module test command still require verification.

## Version 1.3–1.7 preview — expanded free finance suite

- **Accounts & net worth:** manual account nicknames, asset/liability balance snapshots, period-end net worth and monthly history. Account balances are separate from expenses and debt planning; avoid double counting.
- **Bill calendar:** recurring templates, monthly generation, due/overdue/paid status, paycheck assignments and manual overrides, projected 30/60/90-day cash flow. Generate future plans first; the envelopes do not change calendar-based reports. Mark paid sets actual to planned after confirmation.
- **Debt & credit:** manual balances, APRs, minimum payments, limits and credit score history; avalanche/snowball simulations assume fixed APR, monthly compounding and no new borrowing. No credit report access.
- **Goal planner:** contribution and deadline calculations from existing funds and a confirmed payday; no interest assumption.
- **Analytics & insights:** category and merchant totals, year-over-year expenses, savings rates, cumulative savings, adjustable budget targets, historical spending averages and threshold-based unusual expense flags. Incomplete histories can distort all comparisons.
- **Import & export:** CSV/TSV and standard XLSX transaction worksheets; Excel imports use browser-native ZIP decompression and XML parsing (modern browser required), with size limits and no macros executed. Imported transaction ledger retains excluded credit/transfer candidates for manual reconciliation. Excel exports now include account, debt, goal, recurring bill, audit and net worth records.
- **Security & AI:** password-encrypted backup export/restore using Web Crypto AES-256-GCM and PBKDF2-SHA256 with 600,000 iterations, plus recent planner activity history. The ordinary browser database remains unencrypted localStorage, and the log is not tamper-proof. No LLM calls or API keys are needed.

**Remaining work:** PDF/OCR statement extraction, automatic transfer and refund reconciliation, fuzzy/ML categorization beyond merchant rules, IndexedDB migration, automatic backups, full undo/redo, browser integration tests, secure opt-in AI backend, and cross-device synchronization. No bank or AI service is connected.

**Testing:** full script syntax and all 14 page renders were checked with a mock DOM; CSV parsing, net worth, payoff math, backup migration, budget targets, and export sheet generation checks passed. Browser-specific XLSX import/export, encryption round-trip, and UI interaction still require real browser testing. Run `node tests/smoke.cjs` locally for dependency-free regression checks. Use fictional data and download a backup before importing financial records.

## Version 1.1 — analytics

The Overview now includes three percentage doughnut charts (fixed/variable/savings/investments, spending versus financial contributions, and needs/wants/unclassified), a 50/30/20 take-home-income comparison, and a 12-month spending versus net savings and investments chart. Switch Actual/Projected in analytics. All period filters apply to the doughnuts and guideline; annual charts show the selected year. Existing v1 backups and browser data remain compatible; older expenses start as Unclassified until you choose Need or Want. Export a backup before replacing an existing deployment.

Pie charts measure shares of recorded positive outflows, excluding withdrawals and remaining cash. The guideline uses net contributions and take-home income; it excludes payroll retirement and may exceed 100% or be negative. Debt payments remain in expenses and may be classified by the user; the guideline is a simplified comparison.

## Version 1.2 — free imports, exports and learning

Open **Import & export** to import a bank transaction CSV. Supply a consistent account nickname and select the amount convention before choosing the file. Common Date / Description / Amount and separate Debit / Credit headers are recognized; US dates and ISO dates are accepted. The preview flags invalid rows and possible duplicates, suggests categories and lets you create categories, classify expenses, and optionally match a planned row with no actual amount. Matching retains its planned date. Approve explicitly before any expense is saved. Credits, refunds, income and possible transfers are excluded by default and require separate handling. Identical legitimate transactions may need manual entry. Compare against your bank statement; not all formats are supported.

Check Remember on a reviewed merchant to save a local classification rule. Rules and import history are included in JSON backups, and can be removed or imports undone if the affected rows have not changed. Local habit insights show month-on-month category comparisons and possible recurring merchants; they are deterministic heuristics, not LLM predictions.

Download Excel (.xlsx) exports all tracked years into monthly, quarterly and annual summary sheets plus paychecks, fixed and variable expenses, sinking funds, savings, investments and learned rules. It is a snapshot, not a formula-linked workbook, and can be imported into Google Sheets. No external libraries, account connections or paid APIs are used. PDF statement imports, OCR, cloud AI, direct Sheets sync, and automatic refund reconciliation remain future features; XLSX import was added in the expanded preview. A future LLM integration should use an opt-in secure backend or local model, never an API key committed to public source code.

Version 1.2 automated checks covered CSV quoted fields, date/amount validation, debit/credit columns and XLSX XML/ZIP packaging signatures. Full browser workflow and opening the exported workbook in Excel/Sheets have not been verified. Back up before importing real statements.

## Getting started

- **Settings & backup:** Enter a known payday and generate dates for the selected calendar year. Start blank, or load fictional example data to explore (this replaces current entries).
- **Paychecks:** Enter projected and actual gross pay, federal, state, local, Social Security, Medicare and other taxes, retirement, insurance, and other deductions. Net pay is calculated, not entered manually. Projected and Actual buttons switch the editable fields; both net totals remain visible.
- **Fixed bills and Variable spending:** Add a row for each bill or expense and edit its date, name, category, need/want classification, projected amount and actual amount. Enter amounts as positive numbers. Copy previous month copies plans, clears actuals and skips matching rows.
- **Savings & funds:** Create a fund with an optional goal and opening balance, then add dated contributions or withdrawals. Opening balance is the balance before your first tracked transaction and is not counted as new savings. Fund balances accumulate across years. Monthly net savings equals contributions minus withdrawals.
- **Investments:** Track post-payroll contributions and withdrawals. Optional market value is a snapshot, not income. The latest snapshot per account and asset is shown; use consistent names and do not mix asset-level and whole-account values for the same account.
- **Overview:** Compare monthly, quarterly, annual, or biweekly results. A biweekly period begins on payday and ends 13 days later. Entries are assigned by date; there is no separate envelope-allocation system. The calendar month totals use transaction dates even if a pay period crosses months.

Cash remaining = take-home pay − fixed bills − variable spending − net savings − net investments. This is tracked cash flow, not a bank balance. Don't double-count retirement or other payroll deductions in the expense or investment tables. Blank actual fields contribute zero until you fill them in. Taxes are manual inputs from paystubs or estimates, not calculated using tax brackets. USD only.

## Data privacy

The code contains no real personal financial data, uses no external libraries or network calls, and saves entries to the current browser's localStorage. GitHub hosts the app, not your entered budget. Anyone who can access the browser profile may be able to access your data. The app has no login, encryption or cross-device sync. Export JSON backups regularly and keep them private; never commit those files to your repository. Restore a backup when moving devices or from local preview to your GitHub Pages site. CSV export provides period totals and the yearly monthly breakdown.

## Testing

JavaScript syntax and calculation/period/filtering/storage logic were checked using Node. Version 1.1 tests cover old-backup migration, classification totals, all four reporting periods in Actual and Projected modes, and empty data. Full browser interaction testing was blocked by the testing environment's navigation policy. Verify the app in your browser before using it for real budgeting.

## Version 1.12 — authenticated cloud mode

Supabase email/password sign-in, one private JSON workspace per user, explicit first-time local migration or empty workspace, debounced cloud saves with revision-checked updates, manual Check cloud refresh, and local-only mode. Sessions are memory-only: reload requires sign-in. Local-only data is not overwritten by cloud mode. Unsaved cloud edits are held in memory; export a backup before closing if a save fails. Concurrent edits are rejected rather than merged. No offline sync, live subscriptions, password recovery UI or persistent session yet. The public project URL and publishable key are not secrets; RLS and authenticated grants are mandatory. Test with fictional data before migrating real records.

## Version 1.13 — inactivity sign-out

Cloud sessions display a blocking warning after 30 minutes without trusted user interaction. Choose Stay signed in within 15 seconds to reset the timer. Otherwise the browser clears the in-memory session and reloads the sign-in page, requesting local-session revocation from Supabase on a best-effort basis. Wall-clock checks on visibility/focus handle suspended tabs when resumed; browser suspension can delay actual execution. This is client-side protection, not server-enforced token expiry. Unsaved or conflicting edits may be lost at timeout; save status is shown in the warning. No automatic plaintext recovery file is written. Local-only mode is unchanged.

## Version 1.14 — refresh-safe cloud sessions

Authentication tokens and the last activity timestamp are kept in tab-scoped sessionStorage (not passwords or budget data). Reload restores the session and loads the latest saved workspace, preserving the original inactivity deadline. Sign-out and idle expiry remove the stored session. Browser tab restoration or duplication can preserve sessionStorage in some browsers; this is not a guaranteed close-tab revocation mechanism. Browser scripts on the same origin can access sessionStorage, so do not host untrusted scripts on the same GitHub Pages origin. If session storage or restoration fails, sign in again. Unsaved changes still require care before reload.

### 1.14.1
The initial page shows a neutral loading state while session restoration runs, then reveals either the dashboard or sign-in screen. No changes to session lifetime or cloud data.

## Version 1.15 — quick net pay and calendar inputs
Quick net pay is the default paycheck view. Enter projected and actual net amounts independently; blank overrides use the preserved detailed breakdown, and zero is a valid override. Payroll breakdown totals exclude net-only entries; all cash-flow calculations and allocations use effective net. JSON/cloud validation preserves overrides, templates support direct projected net, and Excel exports include direct and effective net. Date and month fields use native browser pickers, with whole-field click activation where supported. Browser picker appearance varies.

## Version 1.16 — reusable expense categories
Fixed bills, variable expenses and recurring templates use shared category dropdowns with an Add category option. Custom categories are persisted in the existing import category library; the bank import review shares that library. Existing category names are retained. Adding a category does not change other transactions.

## Version 1.17 — convert fixed bills to recurring templates
Fixed bill rows offer Make recurring or a Recurring shortcut to the template list. The conversion copies planned amount (or actual as fallback), due day, category, necessity, payment account and optional linked fund. Choose frequency and first/last month. Original bill and actual payments are retained. Generated rows carry a template ID and duplicate checks match ID or normalized name within a month. Generation remains manual through Bill calendar; no actual payments are created. Template edits apply only to newly generated rows.

## Version 1.18 — move expenses between tables
Move to variable / Move to fixed transfers an individual row, retaining its ID, name, date, category, need/want, projected and actual amounts and payment-account reference. Fixed-specific paycheck allocation and fund selection are cleared when moving to variable. Active recurring templates and recorded linked withdrawals block the move until resolved. Import history remains unchanged, so batch undo detects moved rows as edited/removed rather than undoing them incorrectly. Learned rules are not changed. The destination table opens immediately.

## Version 1.19 — card-funded expenses and repayment accounts
Fixed and variable expenses and recurring templates allow checking, savings, net-worth credit card accounts and cards entered in Credit cards as payment sources. Tracker card IDs use a card: prefix. If the same physical card exists in both lists, use one consistently (prefer the Credit cards tracker); no automatic linking by name. The Credit cards Repay from field accepts only checking/savings. Funding reserve excludes card-funded fixed expenses and includes planned card repayments once; expense totals still count purchases once. Card balances and payment plans remain manual, and variable cash expenses are excluded from the reserve. Existing records and cloud schema remain compatible.

## Version 1.20 — remember dashboard view
Refreshing the same tab restores the selected page, period, year, month, quarter, paycheck date and paycheck/chart display mode using sessionStorage. Only view preferences are stored, not financial data. Manual sign-out and inactivity expiry clear them. If sessionStorage is unavailable, the dashboard falls back to its defaults.

## Version 1.21 — estimated remaining cash and incomplete entry warnings
Overview adds a separate planning estimate using actual income when recorded and otherwise projected income. For each expense/contribution reserve the greater of actual or planned; actual withdrawals override planned withdrawals. Recorded projected/actual totals remain independent. Missing income/expense actuals suppress affected variances and produce warnings. Chart defaults to projected, with actual and estimated modes. Copy actual to empty projections fills only untouched paycheck plans in the selected period and preserves explicit zeros and existing projections. Estimate is not a bank balance, and does not subtract credit card repayments a second time.

## Version 1.22 — recommended paycheck deposits and robust view restore
Paychecks displays bank-specific deposit recommendations based on assigned fixed bills, dated cash variable expenses and manual planned credit card repayments. Actual amounts above projected are reserved; card purchases are not counted twice. Recommendations exclude opening balances and savings/investment transfers, flag unassigned accounts and shortfalls, and can fill projected allocations without changing actual deposits. Calendar assignments use manual overrides or the latest eligible payday (with biweekly anchor fallback). Page and reporting filters are now also written to a URL fragment, restored before rendering, and removed on logout; the fragment contains navigation preferences only.

## Version 1.23 — named payroll deductions
Detailed paycheck mode includes unlimited individually named before-tax and after-tax deduction rows for projected and actual pay. Each deduction reduces calculated take-home exactly once; existing legacy deductions are retained separately and should not be duplicated. Direct net overrides retain priority. Tax amounts remain manually entered from paystubs. JSON/cloud validation, copied projections, template generation and Excel export preserve named deductions. Template editor retains previously stored named deductions but does not create new template deduction rows.

## Version 1.24 — savings destination accounts
Each savings fund can be assigned to an existing checking or savings account. Savings activity and fund cards display that destination, and the account summary groups multiple funds and their tracked balances and period net activity. Dated contributions are included once in recommended paycheck deposits using the greater of projected or actual amounts. Withdrawals are not assumed as funding; no bank transfers occur. Reassigning a fund changes the current mapping for all its activity. Account deletion/type changes protect linked funds. JSON/cloud validation and Excel exports preserve destinations.

## Version 1.25 — automatic recurring fixed bills
New manually added fixed bills become monthly templates when a name and positive projected amount are entered. Existing bills can be enrolled using Make all existing bills recurring for the selected period. On opening a year, recurring occurrences are created for that year and the following January; no actual payments are copied. Variable and imported transactions are not automatically enrolled. Delete a recurring bill to remove unpaid copies from the selected month onward and stop future generation, preserving recorded payments and earlier rows. Use the future/all projected edit scope to update the recurring template for subsequent generation. Automatic creation saves to the current workspace, not an unauthenticated startup view. No infinite rows are generated.

## Version 1.26 — flexible variable budgets and scheduled payments
New manually added variable expenses default to Monthly budget, which uses a month picker and no due date. Scheduled payment retains a date for BNPL or other deadlines. Existing dated records and imports are unchanged. Monthly budgets keep an internal valid month anchor for compatibility, and are split evenly to the cent among scheduled/recorded paydays in their month for paycheck deposit recommendations; monthly totals remain intact. Edit variable records in monthly/quarterly/yearly views, not biweekly view. If no paydays are available, monthly totals remain available but paycheck recommendations require a schedule. Variable budgets do not automatically recur.

## Version 1.27 — recurring monthly variable budgets
Monthly variable budgets with a name and positive projected amount automatically enroll, including existing monthly budgets. Dated payments and recognized BNPL names/categories are excluded. Templates create one monthly occurrence per selected year plus next January; actual spending is not copied. Deleting a recurring budget stops future generation and preserves earlier months and actual entries. Switching to scheduled payment stops its monthly series after confirmation, keeping the selected row. Future/all edit scope updates the template and unused future copies. Copy previous month skips dated installments and already recurring budgets.

## Version 1.28 — choose timing before adding a variable expense
Add expense opens a required timing choice: no due date (recurring monthly budget) or yes (one-time scheduled payment). The former defaults to the current reporting month; the latter requires a date. Cancel adds nothing. After creation the selected reporting period follows the chosen date and the name field receives focus. Existing rows are unchanged; BNPL recurrence safeguards remain in force.

## Version 1.29 — BNPL Pay in 4
Add BNPL from Variable spending or the Add expense timing chooser. Enter provider, order, payment source, order total, first-payment status/date, optional actual first installment amount and interval (default 14 days). Preview four installments and adjust dates/amounts before saving; cent-exact totals must match the order total. A completed first payment is recorded as actual on its entered date; remaining payments are planned only. The four dated rows share an order ID, never recur, and feed existing paycheck funding and reporting. The order total is not added as an extra expense. Later row edits/deletions are individual; verify any provider changes manually. Cloud/JSON preserve BNPL identifiers and Excel includes installment labels.

## Version 1.30 — planning tools
Planning tools adds subscription renewals and price history (using fixed recurring bills), linked BNPL order summaries, per-paycheck task checkmarks, recurring savings schedules, manual statement reconciliation, and safe-to-spend estimates. Checkmarks do not record payments. Reconciliation compares user-entered statement totals without altering account balances. Safe-to-spend uses paycheck income less known account reservations and investments, not live cash. Undo delete restores the most recent supported deletion only before further changes, cloud reload or browser refresh. All new persistent planning settings validate and sync with the existing workspace; no external bank access is added.

## Version 1.31 — one month ahead + buffer
Overview and Planning tools include a saved month-ahead planner. Select fixed only or fixed plus variable, target month, buffer, manually earmarked reserve, paycheck count (automatic or override), and optional build horizon. Forecast uses existing target-month entries and missing recurring template occurrences without mutating budget rows. Initial goal is covered expenses plus buffer; maintenance replenishes only expenses, retaining the buffer. Paycheck count uses the preceding funding month and cent-exact splits. Card purchases count once; debt repayments are not additionally included. No actual transfers or expense records are created. Update the reserve manually after spending or deposits.

## Version 1.32 — dashboard redesign
Grouped navigation, mobile menu, prominent estimated remaining and summary cards, next-14-day dated expense review, month-ahead progress, category bars, donut allocation, and net worth line chart. Detailed budget assumptions and reports are collapsible, not removed. Existing data schemas and calculation functions are unchanged. Chart values use recorded data and indicate missing snapshots. The new visuals are native HTML/CSS/SVG with no external libraries. Mobile tables remain horizontally scrollable.
