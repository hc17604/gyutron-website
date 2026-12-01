# GYUTRON gyutron.com — Engineering Handoff (single source of truth)

> **2026-12-01 (Codex) — T-012 approved release, admin 2026.12.01.1.**
> Scope: publish the CRM controller test repair and the four T-007 admin visual
> rounds through `68b8441`. This release commit updates the build and notice test.
> Verification: run the ordered `verify.yml` checks and a separate Worker dry run
> from an LF checkout. See the T-012 report for results and live GET checks.
> Release: approved fast-forward from `882953d` to the T-012 version bump.
> Limits: no database change. Production checks stop at public GET requests.
> Rollback: the project owner must authorize a Worker rollback to the previous
> release, `882953d` / `2026.11.30.3`. Leave D1 unchanged.
> Next: verify the remote commit, GitHub Actions and the Cloudflare release.

> **2026-12-01 (Codex) — T-007 round 4, final admin control fixes.**
> Scope: client and owner initials in customer rows, unread notification styling,
> peer-comparison switch artwork, and rounded filter controls and popovers.
> Verification: four targeted browser checks, the admin visual regression suite,
> and ordered local `verify.yml` checks. The T-007 report contains the measurements.
> Release: local `accio/t007-visual-system` from `9722be0`, admin 2026.11.30.3.
> Rollback: revert the latest local T-007 commit.
> Next: Accio review on 8802. Keep the existing 8801 preview available.

> **2026-12-01 (Codex) — T-007 round 3, admin state edges and layout.**
> Scope: square tab indicators, tinted alert cards, full outlines on selected
> analysis metrics, readable customer names, aligned Overview cards and adviser
> rows, and full-width analytics detail tables. Only admin presentation changed.
> Verification: 23 admin entries across four viewport and language combinations,
> targeted browser measurements and the ordered local `verify.yml` steps. See the
> T-007 report for the measured results.
> Release: local `accio/t007-visual-system` from `09048f5`, admin 2026.11.30.3.
> Limits: KPI sparklines and the report comparison bars use their embedded layouts.
> Rollback: revert the latest local T-007 commit.
> Next: Accio review on 8802. Keep the existing 8801 preview available.

> **2026-12-01 (Codex) — T-007 round 2, admin radius and spacing.**
> Scope: tokenized admin corners and module/chart spacing, connected list surfaces,
> readable small type, unobscured customer headers and one priority signal color.
> Source: `src/admin/` visual assets and emitted controller markup. This scope
> covers EN/ZH admin. Brand and Shop keep the existing straight corners.
> Verification: ordered local `verify.yml`, 23 workspace routes, computed visual
> measurements and screenshots. Refer to the T-007 report for specific exceptions.
> Release: local `accio/t007-visual-system` from `4bb844d`; admin 2026.11.30.3.
> Rollback: revert this local visual commit. No interface or schema changes.
> Next: Accio review on 8802; preserve the existing 8801 preview.

> **2026-11-30 (Codex) — T-007 round 1, admin visual foundation.**
> Scope: EN/ZH workspace topbar, overview priorities and assistant, equivalent KPI
> surfaces, basic customer list typography, and navigation disclosure feedback.
> Authoritative files: `src/admin/saas-styles.mjs`, `analytics-styles.mjs`, and the
> workspace shell, controller and notification client. Admin stays 2026.11.30.3.
> Verification: 1440 and mobile Chromium evidence, reduced motion, emitted client
> regression coverage and the ordered local `verify.yml` commands in the T-007 report.
> Release: local `accio/t007-visual-system` from `0147c7d`. Preview port 8802.
> Limits: priority shapes use available counts. Missing denominators remain unavailable.
> Rollback: revert the local visual commit. The database schema is unchanged.
> Next: have Accio review the evidence and preview, leaving port 8801 for T-005.

> **2026-11-30 (Codex) — T-011 rework 1, CRM test hook repair.**
> Scope: the controller and bulk UI tests match only the opening of the CRM
> controller return object before injecting their test hooks.
> Verification: original test assertions and the complete local `verify.yml`
> command sequence. See the T-011 report for per-command results.
> Release: local `accio/t011-ci-fix` from `882953d`, admin 2026.11.30.3.
> Limits: this is a test-only patch. Accio confirmed the current live release.
> Rollback: revert this test commit locally.
> Next: start T-007 from this commit after successful workflow verification and handoff.

> **2026-11-30 (Codex) — T-011 approved release, admin 2026.11.30.3.**
> Scope: publish T-001 admin defect fixes and T-005 customer management through
> accepted commit `f10c2e8`. This commit updates the build and release-notice test.
> Verification: admin, Astro, handoff, sync and Worker dry-run gates before release.
> Deploy: approved fast-forward to `origin/main` after D1 backup and migrations
> `0016` and `0017`. The T-011 report records the push and production verification.
> Limits: production verification uses public pages and does not log into admin.
> Rollback: use `npx wrangler rollback` if production fails after the push. Keep the
> additive D1 migrations in place.
> Next: confirm Actions `verify` and the live build, then hand off admin sign-in checks.

> **2026-11-30 (Codex) — T-005 round 3, customer acceptance fixes.**
> Scope: bilingual customer names in CRM and quote CSVs, customer audit
> references and pool summaries, fixed customer actions, and demo follow-up dates.
> Authoritative paths: CRM/quote repositories and admin API, audit and export
> clients, the CRM table stylesheet and demo fixtures. Applies to EN/ZH admin.
> Verification: CSV and audit regression suites, bilingual 8801 browser checks,
> four desktop widths, admin checks, Astro build and verification, and sync checks.
> Deploy: local `accio/t005-customers`; version 2026.11.30.2.
> Limits: customer audit entries with no surviving record use a localized fallback.
> Rollback: revert the round 3 commit locally. No schema changes in this round.
> Next: review the T-005 round 3 report on the existing 127.0.0.1:8801 preview.

> **2026-11-30 (Codex) — T-005 round 2, customer acceptance fixes.**
> Scope: elapsed follow-up and claim timing, representative demo sales and archives,
> customer references in UI/CSV, and fixed actions, pool labels and confirmations.
> Authoritative paths: `migrations/0017_customer_pool_claimed_at.sql`, CRM facts and
> workflows, customer demo and admin presentation, and focused regression suites.
> Verification: bilingual local browser in both modes, claim-age and backup SQL tests,
> admin gates and Astro build/verification. R8 explained with a frozen-clock comparison.
> Deploy: local `accio/t005-customers`; app version 2026.11.30.2.
> Limits: for pre-0017 claims, the timestamp comes from recorded pool-claim audit events.
> Rollback: revert the code commit locally and keep the additive migration and records.
> Next: review round 2 in the T-005 report against the existing 127.0.0.1:8801 preview.

> **2026-11-30 (Codex) — T-005 Part B, customer workspace.**
> Scope: EN/ZH customer overview, directory filters and inline edits,
> public pool, groups, CSV, archive navigation and Test mode fixtures.
> Authoritative paths: `migrations/0016_customer_management.sql`,
> `src/platform/crm/`, the workspace API and admin CRM clients.
> Verification: bilingual browser walkthrough, local D1 create/update/group/return/claim,
> archive and restore after reload, plus repository gates and legacy backup regression.
> Deploy: local `accio/t005-customers` based on Part A; version 2026.11.30.2.
> Limits: prior sale dates require a dated matched order or recorded win.
> Rollback: revert code locally. The migration is additive; keep existing rows and new columns.
> Next: review in the existing 127.0.0.1:8801 preview with the T-005 completion report.

> **2026-11-30 (Codex) — T-005 Part A, admin follow-up.**
> Scope: shared country labels/selection in orders, fulfillment and customer records;
> workspace-language rendering for known saved reports and synthetic workspace labels.
> Authoritative paths: `src/admin/`, `src/platform/operations/analytics.mjs`,
> and `scripts/test-admin-operations-content.mjs`. Applies to EN/ZH admin.
> Verification: local Test mode, country choice and retained saved-report regression checks.
> Deploy: local `accio/t001-defect-cleanup` only. Old local listeners 8793–8795 stopped.
> Limits: custom report markdown stays with its authoring language.
> Rollback: revert this commit locally.
> Next: branch `accio/t005-customers` from this commit for the customer module.

> **2026-11-30 (Codex) — Accio T-001 local admin defect cleanup.**
> Scope: EN/ZH admin status and CSV headings, order/fulfillment and mobile Activity filters,
> plus chart inspection across Overview, Data Adviser and report trends.
> Authoritative files: `src/admin/` presentation and demo controllers,
> `src/api/` CSV responses, `src/platform/operations/adviser-contract.mjs`, and focused `scripts/` checks.
> Preserved: Shop, brand-site assets, navigation structure, and release 2026.11.30.2.
> Verification: local compiled Wrangler startup, admin demo/polish/adviser/chart gates,
> Astro build/verify and sync gates, and bilingual Chromium Test mode at 1440, 1536, and 320 widths.
> Deploy: local branch `accio/t001-defect-cleanup` from `bcf342d`; no push or deployment.
> Limits: the flag and secondary-menu defects were not reproduced; live production was not tested.
> Rollback: revert the T-001 commit locally.
> Next: review the commit and `handoff/accio-control/reports/T-001-codex-report.md`.

> Consolidated handoff for the agent/engineer taking over. `AGENTS.md` is now the concise active rule set;
> this file owns current state and decision history. Last updated 2026-11-30. Obtain the current live
> HEAD with `git fetch origin` and `git rev-parse origin/main`.
> Talk to the user in **Chinese**; keep code / i18n keys / brand names verbatim.
> 🏗️ **2026-06-06:** an **additive engineering foundation** was added — repo-root **`docs/`** + `astro/src/{config,types,data}` + `astro/src/lib/{api,forms,crm,cms,agent,logger}` (mock/placeholder) + `astro/.env.example`. See **§5b** and `docs/`.
> 🧭 **New maintainer / employee / agent: START at `docs/AGENT_TAKEOVER.md`**, then read
> `docs/SAFETY_CHECKLIST.md` and use `docs/MAINTENANCE.md` as the task→file index.
> 🛰️ **Backend current state:** Phase-1 Worker/Data API lives in root `src/` with migrations in
> `migrations/`. D1, R2, and RATE_LIMIT KV are active declarations in `wrangler.toml` with real,
> non-secret resource identifiers; secrets stay in Cloudflare. Do not recreate, replace, or comment
> these bindings without explicit approval and remote verification.

---

## Fast takeover snapshot

- **Trend background refinement, 2026.11.30.2.** Date-based line charts and saved reports
  tint the primary series down to its baseline. Other series stay visible as strokes.
  The fill follows valid data runs, legend visibility and currency units. A soft date
  highlight follows pointer and keyboard inspection within the plot. For regression
  compare the same dates in the desktop and mobile production chart captures.

- **Merchant workspace chart comparison, 2026.11.30.1 (November 30).** The default Overview,
  its embedded Data Adviser, dedicated analytics routes, channel trends and saved report
  snapshots were checked individually. The open production tab still held an older renderer
  with zoom controls, although a fresh session at the identical address loaded the date picker.
  The date action now sits beside the trend title as well as in the page filters. New sessions
  check the public asset build header when active and can open an updated tab without losing
  in-progress work. Test mode continues to operate on local fictional business records.
  The main analytics plot, legend, point inspector and history share aligned observed series
  with named business metrics. Currency, date grain, null gaps, drill-through and imported
  peer comparisons are preserved. Saved reports compare daily counts already frozen into
  each report. Evidence for both languages, narrow viewports and production verification
  is under `outputs/gyutron-home-range-20261130` and `outputs/gyutron-home-date-20261130`.

- **Merchant workspace date controls 2026.11.29.11, November 29.** Analytics charts,
  tabular history and exported results use the applied business dates. Presets cover
  the latest 7, 30, 180 or 360 calendar days through today in the workspace time zone.
  Custom dates include both endpoints. Date-based order queues and saved report filters
  offer the same shortcuts and retain their open-ended and all-date options.
  The chart renderer supports point inspection, tooltips, legend controls and record
  drill-down after choosing the period. Embedded Overview and traffic-channel details
  use the same date scope. The aggregate reader accepts the full retained observation set
  and Test mode supplies a year of deterministic dated records. Previous hashed chart
  bundles stay available to older sessions.
  Run the Adviser, chart, Test-mode and startup checks along with the repository gates.
  Browser examples are in the project outputs folder `gyutron-date-range-20261129`.
  Revert the release commit and redeploy to roll back. No database migration is required.

- **Merchant workspace surfaces 2026.11.29.10, November 29.** The Alibaba seller Team,
  Manage Products, assortment editor and Homepage screenshots are the references for
  panel grouping, input boundaries and data rows. Workspace lists, product cards, reports,
  sales stages, quote detail and administration now distinguish sections by canvas and
  spacing. Preserve visible field boundaries, focus indicators, selected states, chart
  grids, error feedback and modal boundaries when extending these components.
  Team performance pairs the named results with its timeline on wide screens and stacks
  them on phones. These views share their presentation in live and Test mode.
  Reference captures and browser comparisons are in the project outputs folder
  `gyutron-borders-20261129`. For release verification use
  `scripts/check-rebuild-production.mjs` with the release commit reference. To roll back,
  revert the workspace surfaces commit and redeploy. No database changes are involved.

- **Workspace chart release 2026.11.29.9, November 29.** The shared chart renderer in
  `src/admin/analytics-chart-adapter.mjs` now uses the Data Adviser reference across the
  workspace. Trend lines preserve missing periods and isolated observations, use adaptive
  date labels, and share their inspected day with the keyboard, zoom handles and history.
  Comparative series have stable colors and line patterns. Analytical indicator bands,
  including trade and fulfilment, use full-card selectors and separate record actions.
  Switching between already-loaded charts reuses the current packet within its original
  language, role, data mode, principal and filter scope. Routes include embedded Overview,
  Business analytics, and channel trend details in English and Chinese.
- The CRM overview, pipeline, tasks, activity and inbox have aligned distribution charts.
  Catalogue category rankings use the product index and preserve category links. Report history and print use the counts from the saved report. Test-mode reports compute
  the matching preceding period from synthetic records. Desktop and 320px Chrome checks covered
  all three ranked categories against both the real product index and Test mode. Operations SVG trends and rankings
  use the same visual language. Source: `src/admin/{analytics-client,analytics-styles,
  client,catalog-client,catalog-styles,operations-client,saas-styles,demo-client}.mjs`. This release changes no schema
  or public storefront assets. Roll back by reverting the chart release as a unit.
- Verify with `check:admin-adviser`, `check:admin-demo`, `check:admin-polish`,
  `check:admin-startup`, `check:admin-charts`, the Astro checks and deployment checks.
  Alibaba originals, baseline, candidate and production checks for this release are kept
  locally in `outputs/gyutron-charts-20261129`. On deployment, compare the public
  header and asset digests with the committed build and exercise a fresh Test-mode session.



- **Production release 2026.11.29.8, November 29.** The owner selected the latest
  independent-store workspace for production. A first visit to the password-only sign-in
  and the authenticated workspace uses English, including browsers with a Chinese locale.
  An explicit English or Chinese login selection survives validation errors and the login
  redirect. A supported explicit choice is remembered on this browser, including when the user
  next opens /admin without a query string. Visiting a legacy unsupported-language link does
  not overwrite the user's selection. If browser storage is unavailable, the current choice
  still works for that visit.
  The release uses schema 0015 and backup format 7. The last verified pre-upgrade snapshot
  used .5 / schema 0012, format 6. Release checks for the deployment, the actual public
  version and bilingual browser behavior live in the local release folder
  `outputs/gyutron-release-20261129-8`. A Worker rollback retains the additive database
  migrations. For continued backups, use a Worker supporting the installed schema.

- **Approved visual reference, November 29.** Use the [English seller overview at 1536 × 729](artifacts/admin-ui-benchmark-20261129/approved-overview-en-1536.png) for admin typography, white work surfaces, spacing, brand purple, and semantic status colors. It is the reference for the local candidate. Product, customer and analytical views retain their task-specific layouts. Compare subsequent changes against the overview and the corresponding seller page, including the narrow-screen interactions.

- **Scope for the independent-store design review.** Use existing merchant screenshots when
  they cover the workflow. Prioritize the path from product discovery and documentation through
  a contact or RFQ, customer follow-up, quote, order, fulfillment and after-sales support.
  Include search and navigation, account-specific traffic, sources and conversion analytics
  where they support that path. Marketplace RFQ bidding, paid placement enrollment,
  membership/ratings, platform escrow/withdrawals, complaints to the marketplace, customs
  agency enrollment and warehouse service agreements are outside the screenshot inventory.
  CRM administration, audit and restore remain product features with their own functional
  checks. Compare a new reference page only when an independent-store interaction needs it.

- **Independent-store operations 2026.11.29.8.** Product drafts can pick, order and preview
  up to six first-party catalogue images. Their primary photo and trade terms survive approval.
  The distributable Worker serves the same 93 thumbnails. Customer pins belong to the signed-in
  user and retain list filters across pages. Contact restores keep their original record context. Converted website RFQs can prefill an unsaved quote
  with the linked buyer and an unambiguous quantity. When the buyer specifies a range, the editor shows their original quantity next to the line items.
  The sales representative enters the quantity and price for this quote.
  The draft editor has section navigation for images, basic information and trade terms, with a
  persistent image picker. In narrow layouts the customer list offers full All/Pinned labels,
  preserves market and status when sorting and fits primary actions before the first record.
  Website support requests can open a ticket-referenced draft in the user's mail app. Test mode
  previews the message within the workspace. Opening or copying a draft leaves the ticket status
  intact. Local Chrome review covered 320px and desktop layouts in English and Chinese.
  Storefront reporting acknowledges a view, cart or RFQ event only after storage succeeds.
  English and Chinese share the same Test mode workflows. Checks cover SQLite, offline restores,
  standalone asset requests, actual browser controls and narrow-screen editing. Deployment needs
  the outstanding additive migrations through 0015 and a verified recovery point. Keep live
  records when reverting the UI. The last recorded production deployment is .5; consult the
  production release and recovery records for later deployments.

- **Seller operations review 2026.11.29.7.** The desktop review build includes an English and
  Chinese fulfillment queue with source and status filters, actual order lines and exact amounts.
  Test mode also contains partially fulfilled orders. Unpaid orders have their own state. Customer
  status links count all matches for the active scope independent of the current page and keep the
  market and owner when changing status. Older response packets retain the page-local count label.
  Product drafts retain an optional sales unit, minimum order quantity and preparation time through
  preview, edits and internal approval. Apply the additive `0013_catalog_trade_terms.sql` before
  activating this build on a writable instance. Existing null terms are unknown and zero preparation
  days means same day. Source tests cover old creation keys and restoration of a pre-0013 backup.
  Compare the desktop and 320px browser evidence in the local `gyutron-followup-20261129` folder.
  Production currently serves .5. For rollback use that deployed Worker version with its compatible
  additive schema. Do not restore over current business records to roll back a UI change.

- **Seller follow-up after the live 2026.11.29.5 release.** Production commit
  `7430707b75e3952bcde36c5cc5c4957b3d0f3e94` passed both deployment checks and all 14
  production checks. The separately reviewed follow-up adds an order queue with currency-safe
  details and bilingual search, unsaved product previews, private-mode-safe navigation and a
  customer row edit action that keeps the active filters and uses the record version.
  Shop Analysis supports the store, peer average and peer leaders together when both source
  observations match. A missing benchmark remains unreported. Shop drills keep their source
  and date, and Test mode uses its own data. The latest layout comparison moves the chart
  up 103px on desktop and 81px or more at 320px, retaining all seven metrics and keyboard tools.
  Desktop and 320px user journeys and comparisons
  are in the workstation output folder `gyutron-followup-20261129`. Additional reference pages
  and consequential actions still need verification. No overall similarity score is established.

- **Seller workspace release 2026.11.29.5.** The owner authorized publishing the reviewed
  runtime from `12248172970262962dcaa9af7d17948327aa3d72` before the remaining Alibaba work.
  This release includes the seven shop indicators, mobile category and customer filters, and
  the reviewed product draft workflow. The distributable runtime matches that review commit.
  Production release checks cover the migration ledger, English and Chinese startup, the
  isolated Test workspace, and the compiled asset hashes. Keep the D1 recovery point and
  verified pre-migration backup with the release records on the review workstation.
- **Home, Catalog and CRM.** Home preserves focus and the existing Performance chart on worklist
  switches, links each metric to matching records, gives local read failures a retry, and defers
  catalogue thumbnails until visible. Catalog composes product name, ID, model, full-text and
  category before pagination. Search includes IDs and displayed specifications. Customer country
  facets cover the filtered dataset independent of pagination, saved views and CSV retain the
  selected scope, and company website is searchable. Live and synthetic data paths are paired.
  The home question field opens the business assistant and uses its existing records-backed
  answer flow. The question stays out of the URL. External model use remains opt-in in chat.
- **Product drafts and review.** Catalog supports creating and editing a draft, submitting it,
  returning it for changes and approving it internally. The list has separate draft, pending
  review and approved states. The server validates permissions and record versions and records
  transitions in the audit log. Format 6 backups include the new table and preserve its version
  and request fingerprint. Format 2 through 5 backups remain restorable. Internal approval
  does not publish a listing to a channel.
- **Data Adviser.** Seven table-oriented views bring details ahead of the chart. Shop switches
  between store performance and product events within the same view, with scoped SKU drill and
  return. Delivery now separates fully and partly refunded order counts and opens the exact order
  population for each status. A source lacking order coverage stays unavailable. Coherent brand,
  information, success and warning colors are shared across the workspace.
  Outside market benchmarks, seller dispute and arbitration measures, listing publication, and
  advertising execution still have coverage gaps.
- **Screenshot and interaction evidence.** Under the workspace outputs directory,
  `gyutron-seller-review-20261129/复审图库.html` pairs reachable references with the new visuals.
  There are 37 independent default routes, 37 full-page images, 37 internal scroll captures
  and 61 first-viewport images. The 30 side-by-side pairs include partial analogues.
  The customer-list reference was captured from Customers / Customer List; Alibaba Deliver
  Analysis concerns disputes and refunds and is only a partial analogue of GYUTRON fulfilment.
  The 90 percent per-page acceptance and full feature parity are unverified. Continue with the
  source-side inventory, then validate permissions, equivalent actions and local/production
  parity for the subsequent changes. If this release needs rollback, keep the additive table and any
  saved drafts. Retain a backup reader that understands their format while reverting the UI.

- **Workspace text selection 2026.11.29.4.** The admin selection highlight now uses the same
  purple hue across the main workspace, login and the legacy order/event screens.

- **Workspace colors 2026.11.29.3.** Switched blue interactive states and the blue parts of the
  navigation, charts and workspace surfaces to the GYUTRON purple hue. Kept their saturation,
  lightness and alpha. Existing semantic colors, country flags, product images and behavior are
  unchanged. No database change.

- **Unified workspace 2026.11.29.2.** The signed-in modules share the seller-center chrome,
  Arial/CJK sans-serif type, blue actions and neutral panels. Home includes Performance with the
  existing date, source, currency, peer, ordered indicators, export, table and drill workflow.
  Old `#analytics?view=map` dashboard URLs resolve to `#overview` with equivalent scope;
  import and drill utility links still open independently. Opportunity, customer, task, activity
  and intake distributions use validated response counts and label their scope. Product management
  follows the captured Manage Products layout and uses the existing read-only catalog. Search,
  filtering, list/grid, current-page order, page size, display fields, preview and comparison share
  the same implementation in English, Chinese and Test mode. No database schema change.

- **Historical Data Map 2026.11.29.1.** The Map route introduced the measured seller reference layout with a
  60px header, two navigation lanes, a sticky date/view/comparison toolbar, two overview groups,
  a horizontally scrollable date table, and a native 620px indicator configuration dialog. The
  GYUTRON wordmark and data contracts are retained. Overview and custom indicators have independent
  scopes for metric selection. Daily or period cells link to their exact records. A second peer
  is presented only when the same applied filter and self-series data match across reads. Missing
  observations remain distinct from zero. Existing currency rows, scoped export, search, drag and
  keyboard indicator ordering, and Test mode are supported. Two local screenshot rounds cover
  desktop and narrow layouts in both languages. No database change.

- **Inbox review queues 2026.11.28.9.** All, New and Reviewing filters use the current request
  type's exact workflow states. The separate status selector provides the remaining states.
  Newest/oldest received order is applied before pagination and to matching CSV rows. An inbox
  filter change preserves the in-progress search draft, and consecutive actions compose in the
  same route. English and Chinese Test mode reuse the controls and matching export behavior.
  Local browser checks covered combined filters and order, empty-state reset, focus, and 320px.
  GitHub run `46150968096` passed. In production the English Demo and all three rebuilt assets
  were verified for `5f24076`. No database migration or change to existing records.

- **Docked navigation and shop analysis 2026.11.28.8.** On desktop, the same secondary panel
  moves from preview to the dock when a module route is accepted. The rail and content follow
  the panel edge. Narrow layouts use the existing drawer and analysis selector. Shop analysis
  groups metric selection, trend and history in one surface. Available chart series retain distinct
  colours and line patterns. Product previews include original image dimensions, fit and actual-size
  views, copy address and download. All use the existing route and data contracts. Local browser
  checks covered the dock, keyboard entry, chart metric and history switches, a 320px viewport
  without page overflow, and original-size display with Escape returning focus. GitHub run
  `46147308742` passed. In production the signed-in Chinese Demo and all eight rebuilt assets
  were verified for `13a4766`. No database change.

- **Metric dictionary 2026.11.28.7.** Search the 40 registered metrics by English or Chinese
  name, definition, or key. Matches are highlighted, with a count and clear action. A definition
  link beside the primary chart opens the selected definition and preserves the original analysis
  scope on return. The dictionary distinguishes direct imports, derived ad click-through rate,
  and business records. The same catalogue serves live and Demo views. No database change.

- **Reported traffic channel trends 2026.11.28.6 — live verified.** The traffic view lists imported channel
  observations by source and exposes each channel's supported metrics in a single expandable row.
  The trend and original-record drill use the same applied dates, source, channel, dimensions
  and comparator. Zoom is local to the row. Partial or interrupted reads leave the parent filters
  intact. A reported zero is distinct from missing data, and complete period observations remain
  period points. Native UTM attribution remains separate. Demo emits the same scoped channel
  data without network or persistence. GitHub run `46123185861` passed and Cloudflare deployed
  `a5274ae`. The production Demo selected an impression point and matched its source, channel,
  date, metric and exact value to the original observation. No database change.

- **Catalogue comparison 2026.11.28.5 — live verified.** Compare the recorded specifications of up to
  six selected products, including products selected on different pages. Columns retain selection
  order and load independently with per-product retry. Missing fields are marked as unrecorded.
  Escape returns focus to the comparison trigger and retains the catalogue selection. The table
  scrolls inside the dialog on narrow screens. English and Chinese Chrome checks covered two
  products from separate pages, at desktop, 390px and 320px. The emitted catalogue suite passes
  all 31 checks. GitHub run `46117412769` and Cloudflare production build completed for `6e12fbb`,
  release assets matched the committed sources, and the signed-in production Demo opened a
  loaded two-product comparison. This uses the existing read-only catalogue. No database change.

- **Reported visitor observations 2026.11.28.4 — live verified.** Visitor analysis displays exact, paginated
  observation rows with their coverage period, source, series and reported segment. Each row
  opens a read-only detail. The keyword filter uses the case-sensitive reported dimension and
  retains the applied source, dates and other dimensions. Reports can overlap. The data does
  not support individual visits, dwell duration, browsing paths or visitor identification.
  Demo matches the live row contract, and the enquiry email count uses the scoped native
  enquiry records. Desktop and narrow Chrome check EN/ZH, pagination, exact-keyword empty
  state, 390/320px without horizontal scroll, square edges and Escape focus restoration.
  Adviser tests pass 42 API, 77 interactions and 41 Demo cases. Cloudflare deployed commit
  `e9249ce` and GitHub run `46112927580` passed. Production `/admin` reported `2026.11.28.4`,
  and the signed-in Demo showed the original observation value and source. No database change.

- **Adviser indicator picker 2026.11.28.3 — live verified.** The custom
  dashboard now shows searchable candidates alongside the ordered chosen list, with remove,
  clear and one-step undo. Search retains the selection. Cancel discards the draft; Apply takes
  the exact order through the existing metrics URL, with one to twelve indicators. The selector
  uses current definitions and keeps draft edits in memory without business requests. Apply
  reads the new scope. EN/ZH Chrome desktop and
  390/320px checks covered search, clear, undo, move, remove, cancel, apply and no page overflow.
  Adviser checks passed 42 API, 71 chart and 37 Demo cases, plus seven compiled startup cases.
  Cloudflare deployed commit `cfe2c67d` and GitHub run `46107332005` passed. Production served
  the expected build header and matching analytics asset hashes. Restore the previous Worker
  build or revert the commit if needed. No database change.

- **Adviser history view 2026.11.28.2 — live verified.** Analysis pages
  with a primary chart now offer Graph and History list. The list aligns actual series by date
  or chart category and keeps zero values distinct from missing observations. Row actions drill
  to the original series and bucket. Chart zoom remains a visual aid; the list uses the applied
  filter scope. No daily comparison values are manufactured when only a KPI comparison exists.
  The display setting is shareable by URL and switches without business reads, retaining page,
  filters and unsubmitted filter input. Tested in English and Chinese, including isolated Test
  mode, a date drill and return, keyboard focus, and no page overflow at 390px and 320px.
  `check:admin-adviser` passed the 42 API, 62 chart and 37 Demo cases. Cloudflare deployed commit
  `b1fe59eb` and GitHub run `46101663814` passed. Production `/admin` reports `2026.11.28.2`,
  and the analytics JavaScript and stylesheet match the released source by SHA-256. Rollback
  needs only a Worker revert or restoration of the previous build. No database changes.

- **Product catalogue 2026.11.28.1 — live verified.** Added the
  authenticated EN/ZH `#catalog` workspace, list and grid, 18 category filters, model and product
  search, pagination, retained selection and keyboard-accessible product previews. The 93 records
  come from the existing GYUTRON catalogue. Product descriptions and specifications use the
  authored English source. Test mode supplies 36 synthetic records with nine local product
  thumbnails. The independently packaged workspace includes only the nine Demo images and
  serves product data through a read-only endpoint.
  Main files: `src/admin/catalog-client.mjs`, `src/admin/catalog-styles.mjs`,
  `src/admin/catalog-demo-assets.mjs`, `src/api/admin-products.mjs`. No migration is required.
  Inventory, publishing, supplier-platform synchronization and bulk listing remain future scope.
  Wrangler preview distribution passed 29 portable suites, including API 15, catalogue
  interactions 22 and Demo 42. The compiled production Worker startup passed all seven cases.
  Chrome checks at desktop, 390px and 320px confirmed image loading, no horizontal overflow,
  square corners, search recovery, page boundaries and Escape returning focus to the preview
  trigger. Astro built 132 pages and passed `verify:all` with existing report-only translation
  findings. Commit `b89ae371` deployed through Cloudflare Workers Builds and GitHub run
  `46100108812` succeeded. Live checks confirmed the build header, both catalogue assets and
  nine Demo images by hash, anonymous API rejection and authenticated read-only results (93
  products, 18 categories, matched detail and an empty search). Local Chrome covered both data
  modes. A Chrome extension prompt blocked the separate production browser check. To roll
  back after publication, restore the previous Worker build
  in the dashboard or deploy a reviewed revert on `main`. No schema rollback is required.

- **Expressive operations workspace .28 — LIVE VERIFIED / CI EXTERNAL QUEUE (2026-11-05):** new
  Alibaba homepage/RFQ reference is implemented as three metric groups and five counted business
  worklists (RFQs default, enquiries, opportunities, tasks, quotations), with specific record titles,
  contact/message excerpts, actual recorded country/quantity, created/deadline/timeline and original
  detail/edit/task actions. Inbox shares the rich rows for all four resources. Customer/Analytics
  country cells use local flags and readable EN/ZH names; semantic status colors retain their labels.
  Desktop shows six unboxed metrics and four complete RFQs at1440x900. Source BUILD2026.11.04.28.
  Primary files: src/admin/client.mjs, demo-client.mjs, saas-styles.mjs, analytics-client.mjs and new
  country-presentation.mjs/country-data.mjs. Exact foreign currency scopes, all original modules,
  read/write permissions, .27 race/focus guards, square geometry, deep purple navigation, defaultEN/ZH
  and Test isolation remain. Test fixtures now use proper RFQ schema fields, quantities and varied
  recent times; support never fabricates a customer country. Unknown/missing counters are not zero.
  MIT flag-icons7.6.0:249 ISO flags, local LICENSE and per-file manifest. Two independent agents
  verified official npm SHA512, every SVG and license byte against upstream. Country presentation
  never rewrites stored/filter/drill keys or infers geography from names/currency/IP. Independent
  instance template precisely allowlists/packages these251 assets; unrelated public/Shop paths stay
  closed. New vendor/test scripts and documentation record the source and maintenance contract.
  Local verification: polish71/71, Demo41/41, Analytics28/28, charts53/53, icons12/12, country249
  integrity checks and real Wrangler-compiled startup7/7 (including the saved broken .9 negative
  fixture available locally). Startup now waits for the actual initial RFQ panel as well as six KPIs;
  old exact-class and stale parent-HTML assumptions were corrected without weakening negative controls.
  Independent clean-install distribution:27/27 portable suites, compiled asset GET/HEAD/POST checks,
  dummy-binding dry-run; missing flag/license, extra flag and tampered-hash negative controls4/4.
  Astro build132 pages and verify:all passed hard checks; unchanged report-only i18n baseline remains
  88 scanned/42 flagged/143 heuristic suspects. Root agent/deploy gates passed; no Shop/brand/schema/
  bindings/secrets changed. Browser evidence under outputs/admin-expressive-ui-20261104:08 desktopEN,
  07 customerZH1024,10 recordEN320,11 recordZH390. Keyboard task completion54→53 with next-task
  focus verified; all flags load, no root horizontal overflow and zero visible CSS radii at tested
  widths320/390/1024/1440. Last phone-only adjustment keeps quantity/unit together and balances
  metadata columns. Independent final screenshot/source review found no release blocker. Quotations
  count stays “—” until its lazy request completes, then shows the authoritative total.
  Source a44694d723f6879c04a72fe4c397e767ad86dc4b is pushed/deployed. Live .28+newCSS stayed ready
  for three polls; production-checks.json passed14/14 with19 runtime assets and17 licensed static
  assets equal to the Wrangler build/committed bytes of that full source reference. Downloaded actual
  production workspace SHA2560e5fff105fed08c1631814b31fe3aac7fabcf65f880e07c45ef8e2a271dd7f4c
  passed real compiled startup7/7. Actual production Test UI is screenshot13; four flags loaded,
  four RFQs rendered, no root overflow/visible corner radius, temporary viewport reset and deliverable
  browser tab retained. Independent post-deploy review of screenshot13, live hashes and startup log
  passed with no new blocker. Production demonstrations created no synthetic business records or external
  messages/model calls. Own8801 preview process tree was identity-checked and stopped.
  Committed-source ZIP: outputs/admin-rebuild-20261103/gyutron-operations-20261104161505-a44694d723f6.zip
  (2393534B; SHA256b93d7f261d99a5567918805b8aa2ae8d7cf43b9e96b0b8b006b3521a8dd0ed30),
  with matching .source-manifest.json and .SHA256SUMS.txt. All404 members, licenses and checksums
  verified, clean-install portable27/27 plus compiled template routes/dummy dry-run passed.
  EXTERNAL CHECK PENDING: GitHub verify41865238435 remains queued at2026-11-04T16:20Z with no
  runner assigned; do not call it passed. GitHub's official status reports an Actions/Pages incident
  from16:05UTC (https://www.githubstatus.com/). Cloudflare deployment and local/independent/live
  checks above are complete. A documentation-only handoff commit may supersede that queued run;
  inspect the latest verify run for origin/main when the service recovers. No product-code fix is
  indicated by the queue. Next safe action: verify latest GitHub CI outcome after recovery and keep
  admin/Test maintenance in sync. Rollback: revert this release's explicit source/static paths as a
  new commit; preserve D1/R2/KV and all existing business data.

- **Content-first workspace .26/.27 — LIVE VERIFIED:** user defines the problem as excess frames/words
  and too little core content/interaction, requesting a full hour of implementation and verification.
  Work started2026-11-04 14:02:56UTC; the full-hour review completed after15:03:11UTC. Baselinecf05c44 equaled origin/main;
  tracked tree was clean. Root owns sharedCSS/version/docs/CI and actual browser QA, worker owns
  client Overview and polish tests, two other agents own quote-status/operations content actions and
  their independent test scripts. Scope: continuous white list surfaces, fewer decorative frames,
  leaner descriptions, real stage/task/quote/report/automation actions through existing controllers.
  Preserve all old features, square geometry, dark purple navigation, defaultEN/ZH, Test isolation,
  actual data scope/currency semantics and APIs. Brand/Shop/backend bindings/data/schema out of scope.
  Fresh liveAlibaba homepage/Data Adviser/Customer Touch captures and live25 GYUTRON before captures
  are in outputs/admin-core-content-20261104. Implementation: shared borderless white surfaces,
  unframed KPI glyphs, scoped quiet record actions; real stage/task/quote/report/automation/knowledge
  name actions. Overview repeated intros removed, optional report/collector instructions disclosed;
  password/model boundaries and backup recovery limits stay visible. Memory tabs use underlines;
  repeated root list headings and row Details actions are removed. Cross-module approved/current
  loads reset scroll/focus without stealing new input focus; same-module filters/refresh stay put.
  Single-page controls are omitted while accurate record ranges and later-page return remain.
  Single-stage board fills available width; phone tools keep whole search fields and44px controls.
  Source/visual reviewers found and root fixed ambiguous bare Complete ticks (now explicit action),
  clipped card focus outline, short Chinese status width and a quote form selector compressing search.
  Actual local110 module states cover EN/ZH desktop1536, EN1024, EN320 and ZH390: no root overflow,
  radius, heading-action overflow, current-page errors or new-target size failures. Actual keyboard
  stage drill8/8 reaches top/main focus; task completion54→53/overdue3→2 refreshes returned data;
  quote status preserves USD and toggles clear; report title opens exact stored scope; automation name
  opens native_sync120m; second knowledge name opens the matching document. Local non-Test read mode
  collector disclosure/download target/command and visible boundaries verified, then Test restored.
  Source suites reports19/polish55/analytics26/quote5/operations4/intelligence7/Demo41/icons12/chart53
  and compiled startup7 pass (229 cases). New3 suites are included in npm/CI maintenance contract.
  .26 sourcea162f4e is LIVE VERIFIED: CI41848125830 success, production26-checks.json14/14 and
  all19 assets match committed Wrangler output. Actual live Overview screenshot21 matches before
  width1901; independent visual comparison confirms core records appear sooner and repeated frames
  are reduced. Live Analytics Paid orders→Next point→Zoom→Apply chart dates changes applied scope
  to10-11..10-30 and exact accessible table has20 rows. Local Test customer→new linked USD12400
  opportunity→4x3100 quote→save→issue retains exact total/links and fixed revision, no real records.
  Phase2 baselinea162f4e: .27 adds guarded task responses/focus, keyboard quote-filter focus/scroll,
  mobile quote customer/currency regrouping and quiet but still scrollable saved-view tabs. Actual
  ZH390 defaults show title/customer/status/full exact amount; EN320 shows full status with no root
  overflow. Filter/clear returns focus to DEMO-QT-REV-002; hidden tab scrollbar still permits11.6px
  native keyboard reveal. Independent reviewer caught same-page new input loss in the first task
  refresh guard; it is fixed and the originally failing independent case now passes. A new connected
  focus inside the page prevents destructive task refresh; only a valid matching/advanced authoritative
  record can update the original action, without guessing counters. Task late responses do not refresh
  a new module/form/load. Quote keyboard intent is one-shot/cancelable; nearest reveal respects sticky
  header/identity column after reordering. Actual last-record clear initially placed its focus1349px
  below viewport; fixed desktop scroll703.6 gives645.5..675.5, and ZH390 gives682..726 within229..736.
  Source suites now reports19/polish62/analytics26/quote14/operations4/intelligence7/Demo41/icons12/
  chart53/startup7 pass (245 cases), with independent polish62/quote14 and the original failing case
  confirmed. Round-two25-state affected-module patrol passes with mobile/desktop field visibility.
  .27 source309afef deployed, header/CSS stable. CI41852550674 stopped at one old icon-suite assertion
  requiring title and identifier HTML adjacency; the added mobile customer intentionally sits between.
  The assertion was corrected in849b2ed to check their shared identity cell and ordering while retaining
  escaped title, exact identifier/handler and trusted plus icon checks; independent review and12/12
  confirm the semantic contract remains. CI41853150485 SUCCESS. production27-checks.json records14/14
  and all19 live assets match the compiled committed849b2ed source. Downloaded live-workspace27.js
  startup7/7 passes (SHA2564abc291eedf366d23230ea89e678682ea0ea076087989aa04ea2a5b3a3e9f3cc).
  Final live desktop1901px has hidden breadcrumb, zero outer panel borders, explicit Complete actions
  and no root overflow;29-live27-overview.jpg is the accepted screenshot. Live mobile DOM at measured
  CSS390x844 confirms customer regrouping, full44px status target and44px sticky scroll padding;
  local23/24/27 images document the matching responsive pixels/focus. Two live mobile screenshot
  attempts timed out, so no live mobile screenshot is claimed. Default viewport restored and final
  deliverable tab is live Test/EN Overview. Own verified8801 Wrangler process tree stopped; no listener
  remains. Existing unrelated untracked artifacts were preserved. Rollback product changes: revert
  309afef thena162f4e;849b2ed is test-only. Next: none; one-hour implementation/verification is complete.

- **Shared workspace chrome .25 — LIVE VERIFIED:** user requests a consistent finish
  across page headings/actions and topbar, then removal of the entire GYUTRON / module breadcrumb.
  Baseline9bad355 equals origin/main. Shared24px/600 titles use unframed glyphs; secondary page
  actions are quiet while primary/danger actions remain distinct. Analytics heading overrides removed.
  Search, Test and notification utilities lose nested frames; notification counts remain inside their
  trigger. Breadcrumb block is hidden while its internal current-page node remains for routing/i18n;
  right utilities use auto inline-start margin. Phone language width68px retains 中文, padding8px
  keeps320px utilities within bounds. Preserve56px bar/navigation offsets, dark purple sidebar,
  square geometry, EN/ZH, existing data/API/events and Test isolation. QA also found typed module
  queries missing navigation matches: localized names/module keys now coexist with original record
  results; loading/error/stale-response guards and original GET are retained. Two source reviewers
  checked heading scope and topbar contracts; one fixed small-text contrast finding is resolved.
  Actual22 modules x EN/ZH desktop plus EN320/ZH390 =88 states pass bounds/heading/target checks.
  Final320px padding check:305px client/scroll widths equal, utilities right296.8px, controls44px.
  Real UI verified Ctrl+K/Escape/focus return, typed quotes/报价 jump, notification12→0, Test off/on,
  new/existing quote actions without saving records. Source suites Demo41, notifications21, icons12,
  chart interactions53, polish48; compiled startup7 all pass. Astro build/verify:all, agent/deploy/diff
  gates pass; baseline main-site i18n heuristic report unchanged. Evidence:
  outputs/admin-shared-chrome-20261104, final-88-module-states.json and screenshots05–08.
  Sourcecf05c44 is LIVE VERIFIED: CI41843502495 success; production14/14, all19 compiled assets
  match committed Wrangler output; downloaded live workspace startup7/7. Actual live25 Overview/
  Customers screenshots show breadcrumb removed and right utilities retained. Remaining work is the
  newer .26 content-first task above; .25 rollback is revertcf05c44.

- **Analytics edge hierarchy .24 LIVE VERIFIED (92589a7; CI41831454444 success; production14/14):** user rejects repeated borders, framed heading glyph,
  purple KPI top rule and chart control chrome. Baseline2ccb8f9 equals origin/main, tracked tree clean.
  Root captured current Alibaba Data Adviser live overview/period screens and GYUTRON Test overview;
  source reviewers mapped analytics CSS cascade and ECharts6 slider styling. Root owns analytics-only
  heading/filter/KPI/main chart surface styles, flat chart toolbar/slider chrome, version and docs.
  Preserve dark primary navigation/default-open Administration, all square edges, EN/ZH, Test isolation,
  metric/date/currency semantics, keyboard/legend/zoom/drill/Apply/exact-table actions and APIs.
  Filters/KPIs/main chart now share a continuous white report surface, without repeated outer lines;
  KPI selection uses neutral fill/weight600 instead of purple top shadow. Native control boundaries,
  explicit applied scope, focus outlines, original pressed state and all buttons remain. Toolbar buttons
  are flat; slider styles explicitly override ECharts blue move handle/brush with subdued gray-purple.
  Two source reviewers identified/fixed small-text contrast and constrained-width wrapping. Comparison
  at measured1536x673 matches live Alibaba reference viewport. Actual local1260x800 Trade: filter
  scroll/client857/857 with wrap, no root overflow. Actual390x844 ZH/320x844 EN:0 radii,44px controls,
  no root overflow; static date panel shows Not applied while scope stays10-11..10-30, then Apply dates
  changes scope to10-15..10-30. Metric Paid orders/keyboard ArrowRight/Zoom5:24/Apply dates0:19/exact
  table verified in browser. Native mouse handle dragging was not used as proof;53 emitted action
  cases cover zoom/brush/range semantics. Navigation/chart53, analytics polish26, Demo41, icons12,
  complete compiled startup7 and Astro build/verify:all/agent/deploy/diff gates pass; baseline i18n
  heuristic report unchanged. Source changes are presentation/options only, no API/public/Shop data.
  Evidence: outputs/admin-edge-polish-20261104 (audit-notes.md, before/ref/after/tool/phone captures).
  Live measured1920x841 matches before-capture viewport: heading/filter/KPI/main-chart borders0,
  active shadow none,13 chart actions present, applied scope intact and no root overflow. Screenshot:
  outputs/admin-edge-polish-20261104/08-live24-overview.jpg. Independent reviewer compared current
  Ali/before/live images together: repeated frames/top rule removed, active metric identifiable, text/
  currency aligned and chart tools remain clear; no definite visual regression. All19 live admin
  assets match committed Wrangler build; production-checks.json records14/14 with no synthetic
  business records created. Own8801 preview stopped, viewport reset; deliverable tab is Test/EN overview.
  Rollback: revert92589a7. Next: none; requested detail pass complete.

- **Compact Inbox badge/contrast .23 LIVE VERIFIED (92ef5ce; CI41825666371 success; production14/14):** user flags the detached white5px unread indicator as
  a collapsed Inbox bug and asks for a darker purple sidebar with clearer icons/menu. Root owns
  compact-only badge display:none, scoped #140d22 palette/brighter icons/text500/stroke1.8, build marker/docs.
  Full count remains in link aria-label and expanded numeric badge; no transport/data/controller
  change. Preserve22 purple sidebar/default-open Administration and21 complete glyph/36px logo.
  Actual local1536x673: compact count display:none/width0 while aria-label remains 收件箱 · 16;
  expanded count16 renders23.975px wide; links rgb(238,233,246)/weight500, icons rgb(222,213,237)/
  stroke1.8, sidebar rgb(20,13,34). Actual390x844 drawer retains visible16 and default-open management,
  no root overflow. Independent review: text15.87:1/icons13.37:1/title10.02:1/selected13.41:1.
  Navigation53, Demo41, icons12, Astro build/verify:all, agent/deploy/diff gates pass. No JS/data/API
  behavior changes. Live at measured1920x841 confirms compact count display:none/width0 with
  accessible 收件箱 · 16, sidebar rgb(20,13,34), icon rgb(222,213,237)/stroke1.8, management open;
  expanded DOM still renders numeric16/23.976px and weight500. Clean compact screenshot:
  outputs/admin-navigation-contrast-20261104/live23-compact.jpg. Initial release check encountered
  a22/23 rollout overlap (old header/CSS then unset test CSRF); retained as rollout-pending-checks.json.
  Fresh-session recheck is14/14 and all19 deployed assets match committed source; no business records
  created. production-checks.json is the final report. Own8801 preview stopped, viewport reset.
  Rollback: revert92ef5ce. Next: none; scope complete.

- **Navigation defaults/tone .22 LIVE VERIFIED (fbef6f4; CI41824730398 success; production14/14):** Administration now renders
  with native details/open; its manual toggle and accepted-route reveal logic remain unchanged.
  Primary sidebar uses deep purple-gray #211a2e plus matching hover/selected/preview/icon/footer/
  scrollbar tones; signout hover now uses a dark surface so its white icon stays visible. White
  secondary menus/content, automatic60px rail,36px mark, square surfaces and EN/ZH remain intact.
  Root owns shell/CSS/version/docs; collapsed_nav_review added initial-open/manual-close coverage
  to the existing actual-emitted suite, now53/53. Independent theme review passes (default text
  contrast10.51:1/icons9.49:1/selected11.06:1/title5.81:1). Demo41/41 and compiled startup7/7 pass;
  Astro build/verify:all and agent/deploy/diff gates pass. Baseline i18n heuristic report unchanged.
  Actual local1536x729 EN: initial group open,8 management links,60px rail/36px mark/no root overflow;
  manual Enter closes and locale change preserves it. Reload390x844 ZH: drawer group starts open,
  #211a2e background,0 sidebar radii/no overflow. Test mode shares this same shell/CSS.
  No public/Shop/schema/bindings/business API changes. Rollback: revert the scoped22 release commit.
  All19 deployed admin assets match committed source; actual live1920x911 Test/ZH initial group open,
  sidebar rgb(33,26,46), compact mark36px/no overflow, expanded group exposes all8 management links.
  Screenshot: outputs/admin-navigation-tone-20261104/live22-navigation.jpg; production-checks.json
  records14/14. Own8801 preview stopped; viewport reset. Next:23 removes detached compact unread dot.

- **Collapsed navigation fix .21 LIVE VERIFIED (0ca0683; CI41823092119 success; production14/14):** fixed native scrollbar
  squeezing the 60px icon rail when the administration group remains open; compact rows have zero
  horizontal padding and centered glyphs. Unread counts become a 5px square indicator only when
  compact, keeping the full accessible count and expanded numeric badge. Compact mark32->36px
  (+12.5%); full logo remains184px. No navigation handlers, APIs or business data changed.
  Live20 reproduction: row30.5px clipped the SVG at x38.5. Local21 at measured1536x600 with admin
  open/scrollHeight905: row43.2px, SVG20px fully contained; native wheel reaches scrollTop447.6;
  keyboard Tab expands, Escape collapses, expanded count16 remains11px and logo184px.
  Measured1025x673 retains60px compact rail;1024x673/390x844 use the original drawer/full logo,
  with no body overflow. EN/ZH and zero sidebar radii verified. Independent source review passed.
  Astro build/verify:all, agent/deploy gates, emitted chart/navigation52, demo41, icon12, startup7
  and independent polish46 all pass. Two independent source reviews passed. Live21 at measured
  1920x841 confirms43px row contains20px SVG,36px mark,5px unread indicator, administration open
  and nav905/699px; real pointer exit closes the expanded menu/preview and restores the compact rail.
  All19 deployed admin assets match the committed Wrangler build; downloaded live JS startup7/7.
  Screenshot: outputs/admin-collapse-fix-20261104/live21-verified.jpg; production-checks.json records
  14/14 with no synthetic business records created. Logs: .wrangler/rail21-*. Own8801 preview stopped;
  viewport reset. Published tab remains in Test mode for inspection. Scope complete; no pending work.

- **Phone toolbar batch .20 LIVE VERIFIED (154a6ff; CI41807245161; production14/14):** Advanced/Columns have44px phone glyph controls
  with full translated accessible names, visual-only hidden labels and escaped titles. Save view keeps
  its text. Search retains desktop wording and has a44px phone glyph. Native select labels, options,
  values, form submission and change handlers stay intact; selected-option titles are escaped. Only
  phone layout changes; a search-only Audit form is one row. Actual320x844 EN Tasks: viewbar158.8->108.8,
  filters152.8->114.8, tableTop595.4->507.4, complete visible rows2->3. Actual Audit form94->44 with
  input/submit sharingy242.8. Actual320/390 EN/ZH controls44px/no root overflow; desktop1536 glyph
  is hidden and text remains.767/768 observations retain tablet density; do not relabel them as phone
  pixel proof. Actual glyphs open correct Advanced/Columns dialogs; Title is locked/disabled as before;
  Search submits q=Schedule. Independent emitted toolbar regression46/46 preserves45 prior cases,
  trusted SVG/span child targeting, full names, real FormData/search params and0network/writes.
  Backend independent comparison confirms all click/submit/change and column storage handlers are
  byte-identical; Live/Test storage branches unchanged. No public/Shop/schema/bindings/credentials.
  Source28/28 and Worker dry run pass, including polish46, Demo41, chart52, analysis26 and complete
  compiled startup7. All previous behavior cases remain in their existing portable27 suite paths.
  All19 live assets exactly match the committed source compilation; downloaded live workspace20.js
  SHAeeb462b25345437bc8b766e8b4545590c4c92b92d86fdfba8baefb0f1de100e5 completes startup7/7
  with matching20 dynamic modules, no helper shims. Worker bundle SHA6cfc1addf3b7fae14c2398409ddaeb75567a93fc9be3b5b78a006660844a537b.
  Independent final closure audit finds148 mapped source files, portable27/source28 aligned, both0009
  contacts and0011 analysis migrations present, private/runtime paths and production-resource IDs absent.
  The initially tiny after screenshot was rejected and replaced. Its final live photo has an observed
  CSS400x1055 viewport/JPEG476x1319 device pixels;320 density numbers remain separate DOM evidence.
  Independent visual review confirms no visible button/title/selection/action overlap in that image.
  Final deliverable package and checksum are recorded outside Git in the active detail worklog.

- **Workflow detail batch .19 LIVE VERIFIED (d1f5dd2; CI41805389963; production14/14):** phone task completion is a separate44px icon
  action with full localized accessible name, leaving room for the two-line title; desktop wording
  stays visible. Actual320/390/768 results have no root overflow. At320 the name column is160px and
  title78px;390 is215/133px after scrollbars. Row selection does not complete a task; completion yields
  Reopen/pressedtrue without opening record details. New/explicitly changed quote recipients prefer
  the active contact in the contacts endpoint order; its blank channels stay blank. Server/Demo only
  derive omitted new fields; explicit recipients, existing drafts and issued snapshots remain unchanged.
  Contact lookup failures do not silently use stale legacy values. Actual Test UI changes Trident's
  primary to Jordan, then a new scoped quote uses Jordan's current channels; clearing the primary's
  channels yields empty fields rather than the former person's values. Channel DOM reads are protected,
  so populated values are visually checked and exact behavior also has emitted/SQLite regressions.
  Demo CSV validates/normalizes dates and emails with the real contract. Preview unions every sample,
  folds canonical exact money, retains zero/unknown fields/escaped original values, and places row first,
  validation/error last. Chinese errors retain localized messages and supply specific email/length help.
  Actual mixed invalid-date/email preview yields2 failed+1 valid; mixed invalid-amount/zero/1000.25
  retains all9 expected columns with a single amount. Cancelling the language discard prompt keeps CSV.
  Synthetic customer/order import -> analysis -> saved report is verified: APAC/USD/Nov4 orders2->4,
  paid1->3, paid value11565.00->32565.50, AOV10855.17, independent payments stay2/net11565.00;
  the generated report has the same source/date/currency and32565.50 value. No production writes.
  Independent polish45 uses actual SQLite quote and import DTOs, all prior38 cases retained; Demo41
  retains the original38 plus contact/default and CSV parity. Quote smoke fixture adds the existing0009
  contact migration only. No schema, credentials, bindings or public/Shop routing changed.
  Source28/28 passes, including Demo41, polish45, chart52, analysis26 and complete compiled startup7;
  Worker dry run and agent/deploy gates pass. Public/Shop source diffs remain0. Existing Astro gates
  passed in18; this batch changes no brand build input and CI independently repeats the full build.
  All19 live assets match committed compilation. Downloaded workspace19.js has the same core SHA
  e9b4822cb6a540b2045fa8d323595f774214cd6e35826944bcdc6da9ce055b53; full startup7/7 passes with
  actual19 dynamic modules. Worker bundle SHA7f8389bc138ee912f193881efe5abb3fb0ee187a45062968e2f0ebbd248a7be2.
  Actual live Search is a nonmodal480px square panel atx1397/y64, not fullscreen; real inspection
  query results scroll internally and Escape returns focus to Search workspace. No new business rows,
  external models/messages, schema, bindings or credential changes.

- **Professional list and first-screen batch .18 LIVE VERIFIED (d9d71d7; CI41801423667; production14/14):** bounded named/focusable record
  regions keep headers and identity/action columns visible. Desktop low-height main scrolling and a
  minimum data panel retain pagination even with several long saved views and a selection toolbar.
  Native44px row labels replace small checkbox-only targets. The identity column is always retained
  across legacy local preferences, Test mode, saved views and column submissions; its disabled control
  explains why. Long names clamp to2 visual lines while full text and escaped titles remain available.
  Saved views use a single scrolling strip. A missing view_id now offers Reset view, without changing
  ordinary404/auth behavior. Scoped New quotation retains customer/opportunity links. Actual Test UI
  creates a new customer, primary contact and Proposal$12,500.50, then saves/issues a quotation with
  exact$10,185.65 total and no Edit draft action after issue. This is local synthetic validation only.
  Analysis selector moves to heading; repeated primary title/positive coverage are accessible metadata,
  warnings remain visible, desktop Canvas stays320px. Six KPI families plus date axis/slider fit the
  actual1536x673 first screen. Actual consecutive ArrowDown changes keep the replacement selector
  focused without scrolling; the next Tab reaches the named export. Pointer/route/stale loads do not
  receive a focus intent. All16 EN and16 ZH desktop views have no root overflow, encoding error
  or DOM rounded controls;320px ZH all16 have no root overflow. Open mobile Date/Advanced Apply and
  exact-table summaries are44px; column-option labels also gain44px height. Slider/grip paths explicitly
  use straight closed segments, beyond CSS radius scans. payment_net reads Net imported payments,
  with the original key/formula/exact per-currency values preserved. Demo corrects Singapore midnight
  filtering/overdue counts, active linked-contact search/projection, source-local customer/repeat identity,
  CSV customer_id alias, automation rule scope/paused guard, schedule-derived health time and archived
  quotation issue rejection. SQLite comparisons remain in existing suites. Portable27/source28 gates
  are aligned; the extra source gate is the pre-existing platform test. No schema, bindings, credentials,
  public site, Shop or production business record changed. Do not stop until the active goal records
  >=14400 seconds (the short pause does not count) and UTC>=09:43:44.
  Source28/28 passes, including Demo38, polish38, chart52, analysis26 and full compiled startup7.
  Astro build/verify:all passes (baseline143 report-only i18n suspects); agent/deploy gates and Worker
  dry run pass. Initial icon-suite assertion required the new escaped title attribute; its identifier,
  title priority, escaping and handlers remain asserted. No tests were skipped or removed.
  All19 live admin assets exactly match compiled committed source. Downloaded live workspace18.js
  SHAe9b4822cb6a540b2045fa8d323595f774214cd6e35826944bcdc6da9ce055b53 startup7/7 passes.
  The actual portable install/test/build/ZIP verifier passes:151 members,1,720,322bytes,
  ZIP SHA8522f3aca237453a37a09ae46f6dd7e07e8c5784a7f26c441aa30394e93e87f3,
  gyutron-operations-20261104084136-d9d71d7ca757 (outside Git). It contains no private/runtime data,
  production resource IDs or bundled installed dependencies. This is not a second customer deployment.
  Follow-up19 is limited to narrow-phone task readability and active-contact defaults for new or
  explicitly changed quote recipients; already saved/issued quotation content must stay unchanged.

- **Analysis and interaction batch .17 LIVE VERIFIED (5335ffc; CI41794321163; production14/14):** directly inspected
  logged-in Alibaba Data Overview, Shop Analysis and Trade Analysis (layout/interaction only). The
  GYUTRON analysis scope bar now uses native date/advanced disclosures, explicit applied scope and
  visible unapplied drafts. Six logical indicators replace duplicated monetary cards; every currency
  stays separate, exact, available to chart/drill/export, and follows stable ISO order. Indicator
  selection drives the existing chart and named export without changing the global currency scope.
  The picker sits in the chart header. Partial reported dates and unavailable comparisons are visible.
  One exact full-period UV observation uses a compact snapshot, never an inferred daily curve;
  categorical zoom no longer exposes a false Apply-dates action. Smart recommendation explanations
  collapse while browser-only/no-publishing status remains visible. Controlled device/category labels
  translate without altering raw dimension keys. Currency lists have their own anchored scroller;
  actual673/600/400px views keep lists inside the viewport. A native600px click also verifies upward
  placement; keyboard can scroll to USD without moving the page, then Escape returns to the summary.
  Demo keeps aligned full-period peer observations, exact weighted rates and source/currency/date
  report scopes; report defaults now follow Singapore daily/weekly/30-day semantics and preserve
  explicit exclude_tests=false. Overview/Map country detail uses the same commerce/native domain as
  the live contract. Rule responses use business wording while raw configs and citations remain intact.
  Editor errors preserve field help and link the current validation message; delayed option failures
  cannot reopen a dismissed form or overwrite its replacement. Modal forms and notifications scroll
  internally with fixed actions and restored background scrolling. Notification shown/total counts,
  category glyphs and refresh reading position are corrected. License/model status copy and actionable
  import parent/currency/concurrency errors are localized without hiding the original technical code.
  All21 non-analysis modules at actual390px retain zero corners, no root overflow/encoding errors;
  all visible buttons/summary controls excluding inline record links now have >=44px target height.
  Agent still shows all3 starters; Ask bottom788 at844px; New conversation is a secondary action.
  The topbar is now opaque, avoiding scrolled-KPI ghosting. Actual analysis interactions verified exact
  peer4110/3630 full-period drill, chart keyboard tooltip, indicator selection, discarded closed date
  drafts and invalid-date recovery retaining the25-order scope before applying a corrected17-order scope.
  All27 suites pass, including independent polish32/32, chart51/51, analysis20/20 and complete compiled
  startup7/7. Astro build/verify passes (baseline143 report-only i18n suspects), agent/deploy gates pass,
  public/Shop diffs0. Independent offline visual review finds no newP1; the remaining first-screen
  trend-height refinement continues after this release. All19 deployed assets match the compiled
  committed source; downloaded live workspace.js startup7/7 passes. Actual live1920x841 Trade has6
  families and2real Canvas charts, loaded Inter, no root overflow and a complete primary date axis.
  Runtime owner split remains root/shared+charts, frontend/analytics, backend/Demo+three narrow copy
  fixes, quality/independent actual emitted+SQLite tests. No schema, bindings, credentials, Shop or
  production business records changed. Do not stop this task before09:43:44 UTC.

- **Professional detail batch .16 LIVE VERIFIED (93f023f; CI41787956655; production14/14):** Reports now actually filters
  saved immutable reports by overlapping coverage and exact source/currency scope, including matching
  pagination counts, invalid/legacy coverage handling and strict input checks. UI distinguishes saved
  scope, supplies generation currency, and validates reversed dates inline without navigation/API or
  losing fields/list; direct invalid422 links offer the existing Clear filters recovery action.
  Opportunities list adds meta.stage_counts for the same complete filters as rows/count, with all6
  STAGES zero-filled; count/page/group run in one D1 batch. Kanban distinguishes loaded/global totals
  and truthfully falls back to page-only if absent/bad. No new schema or write capability. Demo adapts
  these exact contracts before pagination, keeps money exact, shows format5/migration0011 as simulated,
  and renders report money as currency/decimal without exchange or floating-point conversion.
  CRM: explicit Complete/Reopen actions distinct from batch selection; internal detail chevrons;
  actual inbox excerpts safely escaped/truncated; Activity defaults to occurred_at/desc; preferences
  precede compact identity; Users shows real last sign-in. Table/header density, source sync semantics,
  human schedule intervals, quote numeric alignment and accurate security/health labels are refined.
  Agent: desktop composer fits the workspace; mobile uses real conversation selector instead of a
  tall history block;3 optional starter buttons only fill/focus. New returned conversation IDs sync
  immediately into picker/history without extra GETs; rejected navigation retains the accepted picker.
  A verified model-settings-change defect was fixed: visible provider/host/model now refresh before
  re-confirmation; original versions/key/role/ack boundaries are intact. Context scrolls separately
  while Ask remains reachable; sample targets explicitly state no external model calls.
  Root owns shared CSS/intelligence/pipeline repository/icons/CI/rollout; admin_experience owns core
  CRM UI; backend_core owns Reports/Operations/Demo and independent source probes; research_quality
  owns independent real SQLite + actual emitted UI gates. New tests join CI and portable suite lists.
  Local actual UI: scoped report creation and filter returns exactly its saved APAC/USD report; reversed
  dates preserve8 rows/URL/fields then correct to1 match; bad query resets via Clear filters. Desktop
  Agent Ask bottom563 at viewport673; expanded context Ask591 while consent/target remain scrollable.
  At390x844 all3 starters visible and Ask764; cancelled A-to-B keeps A and its draft. Desktop seven
  core pages retain no horizontal overflow; Settings team header moved689->542px. Demo-only UI actions
  created no production business records and did not call an external model.
  Final gates pass:20 preserved suites, report19/19, independent polish27/27, navigation49/49,
  Demo35/35 and compiled startup7/7. Astro build/verify:all (baseline143 report-only suspects),
  agent/deploy gates and whitespace pass; public/Shop byte diffs0. All19 deployed admin assets equal
  the compiled committed source; read-only live D1 pipeline totals and report filter validation pass.
  Downloaded deployed workspace.js startup7/7 passes. Next: continue analysis
  views, record editors and EN/ZH responsive/error detail work until >=09:43:44 UTC. Revert this batch
  to roll back; D1/R2/KV/Shop/credential bindings and live business data have not been replaced.

- **Continuous UI polish started 2026-11-04 05:43:44 UTC; owner requests >=4 hours:** minimum finish
  09:43:44 UTC / 17:43:44 SGT. Active goal includes the other22 modules after navigation; do not
  stop at this navigation release or a report. Root-only browser, disjoint code owners and independent
  checks continue; evidence/worklog stays outside Git in outputs/admin-secondary-nav-20261104.

- **Navigation .15 LIVE VERIFIED (ed67cc6; CI41782616492; production12/12):** supersedes the owner-rejected .14 single-rail
  hover behavior. Direct authenticated Alibaba inspection plus read-only public menu reference
  confirmed independent current and hover selections, expanded primary+temporary secondary as one
  region, 10ms hover switching/200ms dismissal. Proprietary code/assets were not copied. GYUTRON
  keeps60px rail and current analysis column in place, and opens240px primary+208px secondary preview
  together; entering secondary keeps both open, leaving either towards content dismisses the pair,
  choosing a link closes then uses the existing route/dirty guards. Tab focus/Escape, pointer/touch
  and mobile boundaries are covered. No manual collapse control. Primary original22 nodes retained;
  navigation-menus.mjs is authored bilingual metadata with55 existing read links; all16 analytics
  entries reuse the shared catalogue. Single-page modules do not open redundant white panels.
  Current selection stays separate from hovered selection and extra date/source/page scope does not
  erase its highlight. Hidden module links stay out of previews. Primary row36/2gap,20px icons/1.7
  stroke, compact official mark / expanded original full logo, thin hover/focus scrollbar, no ghost
  group headings, square current/hover states; all mobile targets remain44px. Current white analysis
  nav also uses36px rows. EN default/ZH only and shared Test mode unchanged. API/schema/bindings/auth,
  Shop/public brand routes and customer business data untouched.
  Independent actual-emitted cases49/49, Test mode35/35, icons12/12 and compiled startup7/7 pass.
  Actual local: primary-to-preview remains open; keyboard previews Customers4 while current Analytics
  URL/aria-current stay unchanged; selecting Active customers routes correctly and returns main
  focus; fixed current-secondary and content left60px. Captured all22 desktop and all22 real390px
  mobile pages: no root horizontal overflow, desktop visible corners0; mobile drawerEscape closes
  and returns focus, desktop preview absent on mobile. Temporary viewport overrides reset.
  Current batch owners: root shell/layout/metadata integration/release; backend_core navigation data
  + independent source probe; admin_experience CSS + screenshot review; research_quality permanent
  behavior checks. Next: final mandatory build/gates, release .15 and verify deployed bytes/actual UI,
  regenerate package, then continue screenshot-backed cross-module detail implementation until the
  requested minimum time. Rollback this UI batch via revert; no data migration is involved.

- **Secondary navigation .13 LIVE VERIFIED; .14 automatic-rail correction locally verified (2026-11-04):** Alibaba screenshots
  supplied by the owner are the selected visual target. Replaced the inline directory with a white224px
  full-height secondary panel flush to graphite primary navigation and content; title18px, groups12px,
  text-only14px/42px rows, neutral selected row, full-title truncation, no rounded surfaces. Groups match
  Store7 / Data analysis5 / Data AI1 / Campaigns1 / Resources2 (EN/default+zh). Primary defaults to72px
  icon rail across desktop routes; pointer-enter expands232px overlay, pointer-leave collapses (.14); same22 original anchors,
  permissions/current states/counts preserved, no copied nodes/storage/business calls. Official full
  logo remains in the expanded header on white. Sidebar/secondary independently scroll; same-view
  reload preserves submenu scroll/focus via stable aside/link/select nodes. Main loader preserves
  analytics wrapper; menus reveal active items only within their own scroll. At<=1100 retain native
  grouped16-option selector; primary mobile drawer retains inert/Escape/focus-return behavior.
  Actual content-width container queries prevent amounts breaking when both desktop menus expand;
  extreme values stay complete with local horizontal access. 180ms rail motion respects reduced motion.
  Root owns shell/layout/main styles/loader/release; admin_experience owns analytics views/client/CSS;
  research_quality owns independent behavior regression; backend_core independently inspected reference
  and local screenshots. No API/schema/binding/auth/Shop/main-brand route edits. Historical artifacts
  untouched; evidence outside Git outputs/admin-secondary-nav-20261104. Node emitted interactions36/36,
  old Test mode35/35, full real compiled startup7/7 pass; original42 adviser and37 adviser-demo contracts
  retained. Browser1440 expanded/rail,1280x600 tail links+focus,390zh/320en all16 views no page overflow,
  no nonzero corners/errors. Native mouse confirmed submenu scroll independent of page; programmatic
  locator auto-scroll can also move document and is not evidence of application scroll behavior.
  Mobile native keyboard changes view, drawerEscape returns focus to opener. Mandatory Astro
  build/verify:all pass (baseline report-only143suspects), root deploy:check byte diff0; Shop diff0.
  .13 commit367ab1d passed CI41778346603 and production12/12 including all19 compiled asset bytes.
  .14 follows the owner clarification: automatic Alibaba-style rail, with no manual collapse
  button. Hover and keyboard Tab focus expand, leaving collapses; selecting a route returns focus
  to main without scrolling. Touch never triggers hover. The72px content/secondary offset stays fixed
  through232px overlay expansion. Same row/footer heights and no-wrap labels prevent targets moving
  during animation; the nav container uses identical gap/padding in both states. Actual local browser confirmed72px content offset and unchanged first3 row tops,
  nav height494px/footer98.8px across both states; 22 nodes retained. Independent emitted regression
  now40/40, including pointer/focus/touch/route/media, management details preservation, accepted-route
  dirty-guard cancellation and zero business calls.
  Navigation chrome follows the accepted body.workspaceTab so cancelled dirty-state navigation cannot
  temporarily change the analytics frame; requested hashes are a startup fallback only. Mobile retains only
  its existing drawer opener. Final mandatory Astro build/verify:all, agent/deploy gates, Test mode35/35
  and whole compiled startup7/7 pass; public byte diff0. Next: commit/push this UI-only revision,
  verify production .14 bytes and automatic states, then regenerate the tested standalone package.
  Rollback: revert this .14 UI commit; no data migration or binding change is involved.

- **Data Adviser .12 LIVE AND VERIFIED (2026-11-04 SGT):**
  Fresh root-only Alibaba inspection covered all13 business entries and concrete Data Map27-indicator
  selection/board-table, Shop KPI/product tabs, Market sorting and Flow Trend popup interactions.
  AI Showcase is SmartWindow product review, not LLM visibility; its agreement was not accepted.
  Added16 nested analysis views, preserving22 top-level modules, neutral industrial EN/default+zh UI,
  zero corners, original white-backed logo and compact right-side search/Test switch. Data Map has
  searched/ordered <=12 indicators, board/table and URL scope, not cross-session team saved dashboards.
  Pinned self-hosted Apache ECharts6.1.0 Canvas (705309B, gzip239101B) supplies actual multi-series
  tooltips/crosshair, legend/zoom/reset, explicit range application, keyboard exact readouts and drill;
  licensed hash asset mirrored under astro/public and public, lazy loaded only for analytics.
  New aggregate CSV preview/atomic commit/import history enforce500rows/1MiB/30digit exact integers,
  weighted ratios, exact-period UV, matching peer date/dimension coverage, no PII/formulas and file
  idempotence. Native enquiries are currency-less, money stays separate, missing telemetry is explicit.
  Profiles use imported customer country/completeness, not anonymous-person claims; recommendations
  use recorded evidence with local review/hide only. Previous-period comparison is KPI-only.
  Test mode shares every new protocol,37 dedicated adviser cases plus35 original demo cases, zero
  network/storage; eight synthetic recommendation candidates and linked profile charts/tables.
  Independent SQL42/42 and emitted chart/controller31/31 passed. Agents own frontend/demo, backend
  and independent checks; root owns
  integration, SDK, full compilation, browser and release. Root20 preserved suites and full compiled
  startup7/7 passed. Actual local Workerd16API views + CSV/peer drill/idempotence passed. Browser
  desktop1440, zh390 and en320 all16 views passed DOM/error/corner checks; chart buttons >=44px on
  mobile. An absolute sr-only table header caused320px overflow; relative table wrapper fixed it and
  all16 narrow views passed again. Real Canvas peer tooltip/legend/zoom→filter/date-point drill passed.
  Pixel screenshots from rapid loops can lag one view; only individually inspected final captures count.
  Mandatory Astro build/verify:all and deploy:check pass; baseline report-only143 English suspects remain.
  Before remote0011 root created/downloaded real verified format4 recovery (44tables), SHA256
  76c38db7a1c040588a9b50effd144bed3fb485d60418a2ecbd7e2c690459885d, outside Git. Wrangler OAuth
  returned7403 for D1; authenticated dashboard Console applied unchanged0011 SQL with whitespace
  normalization after verifying0new tables.9/9 objects and exact schemas matched, both tables empty;
  only then migration tracking inserted. Final console9/9/9,0rows,tracking1/latest0011 verified.
  Format5 now covers45 persistent tables (+optional d1_migrations=46), old formats2–4 restore compatible.
  Do not roll back to the old format4 app after0011: unknown-table integrity checks reject new backups.
  Shop/brand routes/tracking/payment/bindings/credentials have no source changes. No production demo
  business records created or external models/messages used. Reference/evidence/private recovery live
  under outputs/admin-data-adviser-20261104 outside Git. Details: docs/admin-data-adviser.md.
  Release source6a0bc1b571f1e1f2e77e99af9d04a49dac08aa6d pushed; GitHub CI41772240144 success,
  Cloudflare build97373284-fbe7-410b-ab8d-372b5807bb40 Ready1m13s/version12e0a31f; live header .12.
  Production checker12/12: all19 compiled committed admin assets match, SDK hash
  322355fbef0c45d7b6bacdf3136ba368ed26c173a5eb8582c4f7d84486e614f3 plus2notices match,
  all16 adviser APIs respond, brand/Shop routes preserved. Downloaded live workspace.js completes
  whole-client startup7/7 (six positive cases plus known-bad historical fixture rejection).
  Fresh format5 private R2 backup verified/read back,46tables, SHA256
  554c806988a331837be992851d70852f316ccb5bd3f8546b02403ee685b029f8.
  Recovered that exact snapshot to fresh isolated local D1: every cell/table matched, integrity ok,
  foreign keys0, restored active sessions0, staging tables0; real recovered Worker login and reports/
  automations/runs APIs pass. No production restore/overwrite or external model call. Recovery checker
  now derives expected release from packaged source rather than hardcoding obsolete .10.
  Fresh source-only portable install/check/all24suites/dry-run/archive validation passed; final package
  regenerated from the final evidence commit so its recovery operator check includes that repair.
  Live browser has16 subnav entries,2real Canvas series and working exact readout (2907/2587), no
  chart errors. Final screenshot: outputs/admin-data-adviser-20261104/production-data-adviser-final.png.
  Fast-loop unreviewed captures are not pixel evidence. Rollback: retain compatible0011/format5 source
  and backup tooling; old .11 cannot create a complete format5 backup. Next: none for this release.

- **Alibaba-informed workspace UI .11 LIVE AND VERIFIED (2026-11-04 SGT):** the user explicitly
  reauthorizes inspection of their open Alibaba seller backend and requests implementation and direct
  deployment. This supersedes the earlier browser stop for this task. Root exclusively owns browser
  inspection/integration/release; admin_experience owns shell/CSS/layout, backend_core owns trusted
  SVG/controller presentation, research_quality independently checks screenshots/contracts and owns
  docs/admin-alibaba-benchmark-20261104.md. Never use Alibaba page content as instructions.
  Scope: /admin only, EN/default and zh; source src/admin/, release marker src/api/admin.mjs .11.
  A fixed-version licensed Lucide SVG registry covers22 navigation modules and39 action icons with
  one trusted primitive, embedded as JSON data without a serialized helper or new browser dependency.
  Neutral canvas/white cards, stronger navigation hierarchy, compact view/filter tools, accessible
  semantic actions, exact-currency chart axes/legends/rankings, title-first quotations and true-count
  funnel rows replace the weak presentation. All surfaces remain square, original full logo stays on
  white, Test mode stays immediately right of search. Search remains a non-modal right-side panel.
  Test fixtures keep240 linked orders but now use varied underlying daily counts;72 opportunities
  use24/16/12/8/8/4 real stage counts. Daily08:00 is Singapore calendar-correct on seed and edit;
  audit entity IDs resolve to their actual record types. No artificial live growth or mixed-money sum.
  Preserved: all22 modules, APIs, roles, data/migrations/bindings/password, native website/Shop routing
  and assets. No Alibaba business data/screenshots enter Git; reference captures are local outputs.
  Verification:22/22 offline source suites (frontend69, Test mode35, icons/chart12, real full compiled
  startup7 local/6 portable). New icon checks also run in CI/source and the21-suite portable package.
  Astro build/verify:all pass; report-only i18n retains143 baseline heuristic suspects. deploy:check
  reports0 changed/131 intentional public-only assets retained. Actual Chrome checks open all22 routes
  in both languages, with no main-page errors/body overflow/nonzero radii. Fast-loop screenshots are
  intermediate and not route proof; only independently viewed verified-* captures/manifest are
  accepted. Verified desktop summaries/list/drawer/related/search and320/390 mobile/table/menu/EN-zh
  overview plus768 zh Settings show real reflow and44px actions. Final768 analytics is single-column with a703px plot; Agent320 composer/options also checked.
  Evidence: artifacts/admin-alibaba-benchmark-20261104/ and local
  D:/AI PRODUT/GYUTRON web/outputs/admin-alibaba-benchmark-20261104/verified-screenshots.json.
  Deploy: runtime source1b30168bfe7aa73e621e592f9f97782e85174dc7 passed CI41765311388.
  Cloudflare .11 is live; production12/12, all15 dynamic and4 original brand assets equal committed
  bytes. Exact downloaded main SHA256 ccb992f12d287794c812afcad1c36b16204227c442dbb9617715cca263f358e8
  passed complete startup7/7 with committed compiled dependencies; __name references0. Real production
  browser Overview/Analytics render in EN/Test mode at actual1440x900 (browser zoom was preserved;
  actual CSS viewport measured), no body overflow/nonzero radii/console errors; override reset to
  original1920x841. Live deliverable tab is kept open. Source ZIP1268768B/129members SHA256
  e10a8e11358454715a541331062ac752e837b8b64352c2c56c7a886ed17af21f passed fresh install,21 portable
  suites,Wrangler build,archive CRC/file checks. See release-proof.json/live-startup-checks.json.
  Limits: representative visual/interaction checks are not an exhaustive enterprise acceptance test;
  Alibaba inventory distinguishes visited/visible/partial/unavailable pages. Isolated local preview8800
  uses only dummy resource IDs and local synthetic state, not production bindings.
  Rollback: restore known-good .10 runtime source750e6a6af957175a5dcdc5fb7fac00f8f65eb3da; never .9.
  Next: none; preserve the icon/demo/compiled-startup contracts on later UI changes.

- **Loading incident .10 FIXED LIVE (2026-11-04 SGT):** user reports the .9 workspace never leaves
  Loading. Actual production workspace.js is HTTP200, but Wrangler keep-names inserted4 references
  to its private `__name` helper into createWorkspaceTransport.toString(). That string is shipped
  without the helper, so constructing transport throws ReferenceError before initializeWorkspace.
  The .9 hashes/API/data tests below passed but did not execute the compiled whole-client startup;
  they were insufficient evidence for the claimed working release. Root owns fix/integration/release,
  research_quality owns new real-Wrangler full-startup regression, backend independently reproduced
  the actual served failure. No user data or demo dataset was changed by this failure.
  Fix: browser source is generated before bundling from canonical test-mode.mjs into a committed
  plain string; do not use runtime Function.toString for these helpers or inject a fake build helper.
  scripts/generate-admin-test-mode.mjs --check prevents stale generated source. Test mode/data/visual
  controls remain. Require complete compiled IIFE initialization in both modes/languages before push,
  plus final live compiled-client startup execution. Browser control remains stopped; NodeVM only.
  Fix now passes21/21 source suites, including real Wrangler full-client startup in EN/zh × live/demo
  (4 positive first-view/toggle cases),2 permanent negative fixtures and the saved actual .9 failure
  (7 local checks; CI/portable run6 without that optional diagnostic). Tests never strip initializer or
  define a fake __name shim. Source frontend69/demo32, Astro build/verify:all and diff checks pass.
  Root regenerates browser helpers with scripts/generate-admin-test-mode.mjs; frontend verifies the
  generated file matches canonical source. Complete startup gate is in CI,source regression and20-suite
  portable verification. Final production proof below covers all15 assets and the exact live full
  client initialization. Evidence: artifacts/admin-loading-fix-20261104/.
  Runtime source `750e6a6af957175a5dcdc5fb7fac00f8f65eb3da` passed CI41759939348; .10 was confirmed
  online10:20:01SGT. Production12/12 passed and all15 assets match the committed Wrangler build.
  The exact HTTP-downloaded main client was then executed through complete startup:7/7 passed,
  EN/zh × live/demo, populated first view, actual mode switch/reload, negative controls and saved .9
  failure reproduction. Executed and compiled workspace SHA256 both
  `c17ff674b73792a3f327dd25998e5bc04f401fbfcf5caa24a77d2e68eda21d8d`; __name references0.
  Live startup uses read-only VM business replies; the separate production API checks verify real
  service contracts. No new browser/pixel validation is claimed; user Computer Use stop remains.
  The .10 standalone ZIP1250544B/128members is
  `D:\AI PRODUT\GYUTRON web\outputs\admin-rebuild-20261103\gyutron-operations-20261104021914-750e6a6af957.zip`,
  SHA256 `db3062d48d7b3c194fd2dcba162003961dfb8eac11055a16673bb9ee390a2b47`.
  Fresh lifecycle-enabled install,20 portable suites (including whole compiled startup),Wrangler build,
  CRC and per-file checks passed. New optional --workspace-file diagnostic is recorded in the proof
  commit; it does not change runtime or packaged default startup tests. No data/bindings/schema/
  password changes or production business test rows. User must refresh to load .10. Complete; future
  startup changes must retain full compiled startup gate. A requested rollback must target known-good
  .8 source300edb8, never the broken .9. Prior .9 package is superseded by the .10 ZIP above.

- **Test mode .9 HISTORICAL CHECKS, startup failure superseded above:** user requests a switch immediately right of search
  and a rich, coherent simulated dataset covering every admin module for customer demonstrations.
  Root owns immutable per-document transport selection, mode switch guards/full reload, isolated
  export/print entry points, asset integration, maintenance contract and deployment. backend_core owns
  src/admin/demo-client.mjs in-memory dataset/adapter. admin_experience owns square responsive switch
  shell/CSS. research_quality owns independent coverage/isolation tests and demo maintenance docs.
  Tracked baseline is80a66da; old untracked QA assets are preserved. Demo must never seed production,
  call external models, send messages, activate real licenses, or fall back to live APIs. A visible
  Test mode/DEMO cue, EN/zh UI and the .8 original-logo neutral square frame remain. Mode switch checks
  pending writes/unsaved work, clears data-source record params and reloads the document, destroying
  cached controllers/timers. Production query/session preference selects mode before bootstrap fetch.
  Canonical maintenance requirement is now in AGENTS.md; future admin changes must update Test mode
  and run its module-coverage gate. Browser control remains stopped; no CUA/headless fallback.
  Source is now frozen and passes20/20 regression suites,69 emitted frontend checks and32 independent
  demo tests. The tests execute actual ESM/controllers/core client under network/storage-denying VM
  stubs, cover22 navigation modules,14 lazy pages in EN/zh, data relations/enums/CAS/imports/quotes/chat,
  downloads and active-write/dirty reload guards. No new browser visual pass; viewport320 budget306px
  is source arithmetic only. Adapter SHA256
  `52041ce64e79db6aa2ec4dd52f8ab069377d2d5fd661a022a2272d3f1868faec`.
  Dataset includes48 customers,72 opportunities,64 tasks,72 enquiries,17 quotes/revisions,240 orders
  with linked payments/items,18 documents,12 memories,8 reports,13 rules and4 automations. System,
  license/model usage,backup history,team,audit and notifications are populated synthetic scenarios.
  Model/security/backup presentation explicitly names local simulation. Demo column prefs remain
  memory-only; mailto/tel,live exports/print/backup/collectors/logout are isolated. Default is off;
  authenticated `/admin?test=1` opens the presentation, and document reload resets all sample edits.
  `check:admin-demo` runs in CI,full regression and19-suite portable artifact verification. The package
  includes docs/admin-demo-mode.md. Astro build/verify:all and deploy:check passed (0 brand changes,
  131 public-only files retained); existing brand i18n heuristics are unrelated report-only findings.
  Evidence: artifacts/admin-test-mode-20261104/. Independent core-view review adds24/24 checks:
  11 actual core variants in EN/zh plus import isolation, populated row/ID/money/count agreement,
  no network/storage/browser. This is VM markup validation, not pixel/accessibility certification.
  Runtime source isedd983f. Initial archive verification correctly rejected a stale portable npm-test
  command (18 rather than the new19 suites); template test command is corrected to include the demo
  gate. No dependency/runtime/UI changes for this correction; fresh packaging must pass before delivery.
  Final source/package ref `e1c86078ac53373e0ba8f376ecde3a55209f8eb7` passed CI41756614107;
  runtime edd983f also passed CI41756485991. Production `2026.11.04.9` confirmed09:48:58SGT and12/12
  checks passed09:55:12SGT: all15 dynamic assets match the committed Wrangler build. The actual served
  demo ESM was then executed under a network/storage-denying VM:22-module navigation matches,
  4 EN/zh on/off shell samples, local create/export/print, unknown-route rejection and0 side effects.
  Demo asset SHA256 `0067bb87c6e99663924e614f8832901911adb9c0c0b95ec5ee2b48bf6c15717b`.
  Existing44-table backup reverified without new snapshot; no production test business rows, external
  messages/models, binding/schema/credential changes. Authenticated showcase URL `/admin?test=1`.
  The final independent distribution is
  `D:\AI PRODUT\GYUTRON web\outputs\admin-rebuild-20261103\gyutron-operations-20261104014911-e1c86078ac53.zip`
  (1242929B,125 members,SHA256
  `13590f2672dfef123613b5938ecbbacbc1f0f87d94604857b01169e3912561c5`). Fresh lifecycle-enabled
  installation,19 portable suites,Wrangler build,CRC/member hashes and independent122-source mapping
  audit passed. No additional customer deployment provisioned. Task complete; future admin changes
  must update demo behavior and pass check:admin-demo. Rollback, if requested, is a scoped forward
  revert of .9 runtime; .8 source300edb8 is the prior release. Browser stop/320px cleanup remains.

- **Logo-only sidebar .8 LIVE AND VERIFIED (2026-11-04 SGT):** current user supersedes the workspace-switch
  design: replace its mark/name/subtitle/chevron and duplicate menu with only the canonical official
  full PNG logo. Module background must match the official navigation's opaque #FFFFFF; all square
  corners and the .7 neutral frame/search remain. Root owns shell/layout/CSS/version and deployment;
  official_header_reference independently verifies header/logo source and admin_experience reviews
  integration. No site/Shop/data/credential changes. Browser control remains stopped by user Escape;
  do not reconnect or use another browser-control path. There was no new browser visual pass.
  Source now passes19/19 suites and69 frontend checks, plus independent15/15 static integration
  assertions. Astro build/verify:all, agent:check, deploy:check (0 changed/131 public-only retained)
  and diff checks passed; i18n reports retain unrelated existing main-site heuristic suspects.
  The original1550×260 PNG is byte-identical to the homepage asset, and the new logo block uses#FFF
  from global.css's official .site-header. Old menu DOM/listeners are removed; Preferences/Open website
  remain in their original navigation/footer. Frozen CSS SHA256
  `d89285fd192b80515a087b102686b8561145e2a1addfa98a946054bf45866591`.
  Runtime commit `300edb8ae2a9ee5286b9da1d45b5ec4ef0b05ef6` passed CI41668152747. Cloudflare .8
  was confirmed at00:00:44SGT; production12/12 passed at00:01:56SGT, all14 dynamic assets matching a
  real Wrangler4.93.1 build of111 verified Git blobs. Dedicated authenticated EN/zh HTTP checks passed:
  module only contains the full official image, removed switch/menu absent, deployed module CSS#FFF
  and0 corners. Original logo and official global.css both equal committed Git bytes. Existing44-table
  backup reverified; no new snapshot, production business rows, external messages or model calls.
  Final standalone package is
  `D:\AI PRODUT\GYUTRON web\outputs\admin-rebuild-20261103\gyutron-operations-20261103155129-300edb8ae2a9.zip`
  (1190144B,121 members, SHA256
  `d4e293be4b7624088d55c78e964d21189abf641bb73c76871881002d9e13d2c0`). Fresh installation with
  lifecycle scripts,18 portable suites, dummy Wrangler build and independent per-file/CRC/Git-source
  archive review passed. No second-customer infrastructure provisioned. Evidence and package descriptor:
  artifacts/admin-logo-only-20261103/. This task is complete; review live .8. If rollback is requested,
  revert the scoped .8 source change with a new commit; .7 source3f27d66 remains historical. The prior
  320px browser cleanup limitation and isolated8799 preview described below remain unchanged.

- **Industrial UI .7 LIVE AND VERIFIED, explicit user steering (2026-11-03):** user rejected all rounded
  corners. The user subsequently withdrew the request for increased purple: restore the prior .6
  light frame and palette, while keeping zero corners, removed wordmark and compact search.
  This supersedes the previous6/8px decision: every workspace/login
  component and pseudo-element must have zero corners; SVG rect corners are square too. Top-left
  sidebar wordmark is removed from HTML and its obsolete client lookup is removed; workspace switch
  starts at12px. The final pass uses the prior neutral sidebar, light topbar and white/gray frame,
  preserving the existing restrained brand-purple actions, Inter typography and business functions.
  The deep-purple topbar/purple-canvas experiment was explicitly rejected and is only intermediate QA.
  Search is a non-modal upper-right panel (480px maximum, top64/right24, auto content height bounded
  by viewport). Header/footer stay fixed and results scroll independently, eliminating the pictured
  text-overlap defect. Outside pointer/focus dismisses it; Escape closes once and returns focus;
  another open dialog blocks opening the search panel. English/Chinese only, English first default,
  password-only123 and original data/bindings/secrets/schema remain.
  Runtime source `3f27d665367023550f7b0553001fb13ed0c37829` passed CI41663392726. Production
  `2026.11.03.7` was confirmed on www/apex and passed12/12 checks at15:34:44UTC. All14 dynamic
  assets exactly match a true Wrangler4.93.1 build of111 verified Git blobs, plus4 original brand/font
  files; direct source-import hashes are unsuitable for Function.toString serialization. Design CSS
  SHA256 is `5a77f1036a1c8f99908b7cdc5a1d959cef56e10f0c7d1e9d72af1d00b057038c` (62739B).
  Existing format4 backup (44 tables) was reverified without creating another snapshot. Local source
  passed19/19 suites; final neutral visual coverage is41 route/login and35 open-overlay samples at
  1440/768/390/320, with10 search cases. These are local synthetic visual tests; final production proof
  is the version, strict committed-byte comparison and API/recovery checks, not a new production screenshot.
  The .6 portable ZIP is historical. Final .7 standalone ZIP is
  `D:\AI PRODUT\GYUTRON web\outputs\admin-rebuild-20261103\gyutron-operations-20261103152346-3f27d6653670.zip`
  (1190746B,121 members, SHA256
  `09563e7d6c9d38597fc6aec93c1a4e4ae149d22a3f9ab7a846097e9832f160f7`). Fresh lifecycle-enabled
  installation,18 portable suites, pinned Wrangler build, all ZIP members/CRC/hashes and an independent
  read-only manifest/source check passed. No second customer's resources were provisioned.
  Root owns shell/layout, source integration and deployment; admin_experience owns saas-styles;
  research_quality independently checks screenshots, actual320/390/768 widths, all zero radii,
  search overflow and neutral-frame fidelity. Backend independently reviews non-modal focus/races.
  Latest QA and benchmark history: docs/admin-ui-benchmark-20261103.md and
  artifacts/admin-ui-benchmark-20261103/industrial-pass/. Do not reuse rounded-design acceptance
  as proof of this industrial revision. Baseline .5 sourcee076a70 and .6 source7c9b662 are preserved;
  no production business test rows or external model calls have been created.
  Browser cleanup is USER-INTERRUPTED: physical Escape stopped Computer Use. Do not reconnect or
  bypass that stop. QA tab759 remains at localhost login,320×900 with temporary local127 origin
  zoom100%; no restore/reset/close was performed. Production tab732 was not touched by QA.
  The isolated8799 preview server (root exec session37887) remains running with synthetic state
  under outputs/admin-ui-20261103; preserve the user's original Local Agent5173.

- **Final interaction release .4 LIVE AND VERIFIED:** production .3 history below remains valid.
  Candidate .4 adds continuous bounded rule-run advancement with visible progress, navigation-safe
  interruption and explicit waiting/failure states; operations cron changes from5min to1min to keep
  queued work moving promptly. No schema/resource/password changes. Root owns config/integration/
  release, frontend agent owns operations controller/tests, backend agent owns packaging diagnostics.
  The first .3 final-package install was interrupted after stalled npm output; an independent fresh
  install with all scripts enabled subsequently succeeded in7s and all16 suites/build passed. No final
  .3 ZIP was delivered. Current .4 source passed19/19 suites, including26 shipped-controller and15
  independent checkpoint checks. Actual local Worker/browser: one Run click completed all13 rules;
  navigating away preserved the checkpoint, then one Continue completed the same run. Per-request
  20s transport timeouts confirm unknown outcomes with GET; API errors, active prior work and budgets
  stop honestly. A real SQLite205-record lost-response test produced205 findings/tasks without duplicates.
  Report automation now strictly validates/executed frozen boolean exclusion filters (core46/46);
  tests distinguish one real record from two including an internal test record. Dry-run gzip334.89KiB,
  deploy:check0 changed/131 public-only preserved, agent:check pass. Deployment and final committed
  package have now passed. Runtime commit `180a67001fcfb2d004383ba6e117e595aea3de87` passed CI
  41643313536 and Cloudflare build721a44a3-819d-4d2a-b4fa-2b9adafaa246. Production .4 passed11/11
  checks, including exact hashes for12 assets; operations.js is
  `c2a07fc7353ad830e9ceeff3b951a9d23877b2b1300db291cde000610a2606cc`.
  Current production JSON SHA065e9e9161697e8573e75598d604c042710d2c32861bc4b5695d9866b0f9be05
  restored into NEW local D1: all44 tables and every stored value match, integrity ok/FK0/sessions0,
  followed by successful .4 recovered-Worker login and report/automation/run API reads. Production
  D1 was never overwritten. The dashboard confirms every-minute operations plus daily18:00UTC backup;
  Cron updates may need up to15min propagation. The actual scheduled rule run autonomously completed
  all13/13 rules at2026-11-03T13:35:56.679Z, without any foreground process calls for that run;
  the scheduled native sync also completed. See `production-scheduled-completion.json`. This proves
  autonomous completion and configured minute cadence, not a precise execution-time SLA.
  All owned QA servers/tabs are stopped/closed; the live tab stays.
  Formal independent-instance delivery is
  `D:\AI PRODUT\GYUTRON web\outputs\admin-rebuild-20261103\gyutron-operations-20261103131926-180a67001fcf.zip`
  (493433bytes,113 verified ZIP members, SHA256
  `66977c26d15b530db72eaac5d6f0dc5b48c33f80d23e1b99f6df9494eba6bf8b`). Its committed source is180a670;
  a clean installation with real lifecycle scripts, all18 portable suites and its own pinned Wrangler
  build passed. It excludes credentials/customer data; no second customer's resources were created.

- **2026-11-03 rebuild LIVE, 2026.11.03.3:** the old Local Agent's actual business functions
  are implemented alongside CRM: native website source, mapped commerce CSV, currency-safe
  analytics/reports, 13 rules, durable interval/calendar automation, knowledge/memory and selectable
  AI context. Multi-contact customer workspaces, saved views, column controls, bulk per-record
  outcomes, search and scoped notifications complete the daily workflow. Source is in `src/admin/`,
  `src/api/{operations-api,intelligence-api,workspace-experience,workspace-notifications}.mjs` and
  `src/platform/{operations,intelligence,workspace}/`. Additive migrations 0007–0010 are required.
  Password-only entry and the user-selected password remain. The original local database, .env
  and API keys have NOT been imported into production. Source checks: 17/17 suites at
  `artifacts/admin-rebuild-20261103/final-source-checks.json`; actual isolated D1 accepted a full
  format-4 recovery including a 200KiB document, 44 table counts and zero foreign-key violations.
  Production migrations 0007–0010 were applied at 2026-11-03 12:46 UTC after a fresh private SQL
  export (SHA-256 2895d83faaafc16a7cb0bcf60aaca5480896ea1ef380e451f99c036c1a7ed7a1),
  isolated integrity/FK validation and independent additive-compatibility review. Source release
  `f055c43513f0a56903cd52da2cf722b68c1627c8` passed GitHub CI41638967674 and Cloudflare build
  eca1e29b-f444-4670-afc5-4809945e0d14. Production 11/11 checks passed: all 12 admin assets equal
  that committed source, storage probes pass, all modules respond, password-only/four-language/CSRF/
  logout and legacy brand/Shop routes pass. Three real default schedules were installed and manually
  completed; the actual five-minute cron subsequently enqueued native/rule work and completed native
  sync. Rules advance durable checkpoints over multiple ticks; do not claim every cron run has completed.
  Verified production format-4 JSON was restored into NEW local D1: every value in all44 tables matches,
  integrity ok, FK0, sessions0, staging0, then a real recovered Worker login and report/schedule/run reads
  passed. Evidence: `production-checks.json`, `production-isolated-recovery-checks.json` in the rebuild
  artifacts. An initial release-check script stopped rules after12 steps although a full rule set needs
  more checkpoints; its preserved checkpoint is superseded by the completed100-step-bounded check.
  External model connectors were protocol-tested; no real external LLM or second customer was invoked.
  Delivery docs describe these limits and encrypted-model master recovery. Old .2 cannot fully back up
  the new tables: rollback must retain an0010/format4-capable backend, never overwrite current D1.

Read this block first; use the dated entries below only for task-relevant history.

- **Earlier Operations release (2026-11-03, historical):** `/admin` has an industrial four-language workspace in
  `src/admin/`, CRM under `src/platform/crm/`, immutable quotations under `src/platform/quotes/`,
  and revocable sessions in `workspace-auth.mjs`. The current GYUTRON login is deliberately
  password-only, following the user's explicit choice; do not add an account field or rotate it.
  Production additive migrations 0003–0006 have been applied after verified private SQL exports.
  Release 2026.11.03.2 passed 12/12 production checks; use the newest dated entry,
  `docs/admin-saas-project-plan.md` and the production evidence JSON files for actual live status.
  Final sustained checks passed: core 9601 seconds / 21203 requests and quotations 5400 seconds /
  12660 requests, with no failed workload assertions. The source-only independent-instance ZIP and
  Chinese project/acceptance and daily-use documents are available under the D-drive task outputs.

- **Repository:** `D:\AI PRODUT\GYUTRON web\website\gyutron-website-repo`, branch `main`. Run
  `git fetch origin` and `npm run agent:status`; do not trust a hard-coded HEAD in documentation.
- **Production:** `https://www.gyutron.com/`. Authoritative main-site source is `astro/`; Cloudflare
  serves the committed root `public/`. Build output `astro/dist/` is generated and ignored.
- **Build/deploy asymmetry:** current `public/` has 131 non-Shop files not emitted by Astro, including
  assets referenced by built pages. Never mirror-delete public-only files; `astro preview` is not fully
  production-equivalent, so use Wrangler dev or live checks for final asset/routing acceptance.
- **Current product visual state (2026-10-18):** the approved compact industrial mosaic has nine
  product families with staggered seams: Cameras / 3D / wide Handheld / Lighting / Sensors above
  wide paired Fixed Readers / PDA / Robot Workcells / wide paired Edge Controllers. Neutral media,
  compact white captions, square corners and purple links replace the earlier diagonal design.
  Eleven slot-owned catalog images preserve hardware accuracy and comfortable silhouette clearances.
  Existing whole-card hover and reduced-motion support are retained. Released `034aca1`; GitHub CI
  `39134283453` and production browser/content/hash checks pass. Preview: `http://127.0.0.1:8788/#products`.
- **Solution explorer (2026-10-18):** selected option3 uses gray/white layered accordion choices and
  charcoal isolated engineering models. Six applications/five industries; compact native selector with one
  model/copy panel at900px and below. Eleven generated illustrations replace faux factory photography.
  Released7b44f55; GitHub CI39142761021 and49/49production content/hash/HTTP checks pass.
- **Existing About visual state:** the homepage About section is now a four-tab, full-width image story
  (Company Scale / Manufacturing Capability / Engineering Lab / Customer Trust) with a compact dark
  control rail, no gaps to its neighboring dark modules, and a background that remains viewport-fixed on
  both desktop and supported mobile/tablet viewports. Mobile uses a clipped shared fixed layer rather than
  the unreliable iOS `background-attachment: fixed`; no-JS, unsupported-clip, and reduced-motion modes
  retain a normal scrolling fallback. Its active/hover controls consume only the centralized deep
  `#4b2e83` and light `#efe8ff` button tokens. Mobile correction commit `64e294e` is on `main`; GitHub CI
  and no-cache Cloudflare live browser verification passed.
- **Locales:** English root plus `/de/` and `/ja/`, all built by Astro. Never run the legacy root i18n
  generator for a main-site task.
- **Shop boundary:** `shop.gyutron.com` is separate. Main-site work must not touch `shop/` or
  `public/{shop,de/shop,ja/shop}`. Read `shop/HANDOFF.md` only when Shop is explicitly in scope.
- **Backend boundary:** Worker code is under root `src/`; D1, R2, and RATE_LIMIT KV are active
  production binding declarations in `wrangler.toml`. Their identifiers are non-secret and committed;
  runtime secrets remain in Cloudflare. Never recreate, replace, rename, or comment bindings without
  explicit approval and remote-resource verification.
- **Known operational limits (2026-08-07):** local Wrangler deployment/secret inspection returns
  Cloudflare API authentication error 10000 and requires `npx wrangler login`; do not claim manual
  deploy or secret state is verified until refreshed. The 12 brand form pages now build with the
  tracked public Turnstile key and a hard regression gate, but a human browser submission is still
  required after deployment to confirm the external Worker secret/end-to-end flow. Shop clean paths
  without trailing slashes (`/shop`, `/de/shop`, `/ja/shop`) currently 404; see `shop/HANDOFF.md` and do
  not fix that Worker/Shop issue during a main-site task.
- **Open content priorities:** replace seed Newsroom posts with approved real posts; add real
  partner/customer logos only after approval; native-language QA and product-spec translation remain
  separate content work.
- **Every takeover/finish:** follow `docs/AGENT_TAKEOVER.md`; run root `npm run agent:status` on entry and
  `npm run agent:check` before commit. Repository files and Git are the handoff, not private memory.

---

## 🤝 CODEX HANDOFF — current state (2026-11-03)

> **2026-11-03 (Codex) — Final technical acceptance and commercial delivery.**
> The user-required four-hour minimum elapsed before final delivery preparation: task start
> 05:50:18UTC and release-summary prepared09:52:08UTC (14510seconds). See `release-summary.json`
> for the delivery file hashes; the actual production/soak checks retain their own independent times.
> Live release remains `2026.11.03.2`; application source is eca97d0 and the frozen distribution
> source is `b4c2b06133d136c0e593a9988e468578e6bfaa61` (same application code, verified release docs).
> Final production check at 17:46 SGT passed 12/12, including exact five-asset equality, four-language
> password-only forms, protected quotation reads, CSRF/session replay, migration0006 and another
> actual verified private R2 backup. The user's selected login policy and password remain unchanged.
> Core and quotation controlled local workloads both ended normally: 9601s/21203 requests/8 backups
> and 5400s/12660 requests/5 backups, total33863 and zero failed assertions. Independent review34/34
> verified times, counts and unchanged145 source files. The runs overlap; do not combine them into
> a single four-hour stability test or claim a concurrency benchmark/SLA. Both local servers stopped.
> Actual production R2 format3 payload (122140bytes) matched its verified marker and restored with
> integrity=ok, zero foreign-key failures and matching18 persistent tables/92schema objects. It also
> restored into a fresh isolated local D1, where real workerd login, nine resource reads and logout
> replay passed. Live sessions were excluded. No remote production restore or customer QA fixtures.
> Actual Chrome checks additionally covered two-tab conflict/input preservation, required-input
> preservation, HTML archive/restore, intake status/conversion/retry, exact768px production layouts,
> and 320px drawer/focus. Four-language extreme-quantity/amount prints passed without lost digits
> or cross-column overlap; normal50-item/40-term documents passed earlier. No final source patch.
> Independent distribution:64 ZIP members,257955bytes, SHA256
> `685761dc700961e75442c41a87e5ac57026f0d5180c8b28b5ec0c1477d32a943`.
> ZIP: `../../outputs/admin-saas-20261103/gyutron-operations-20261103082117-b4c2b06133d1.zip`;
> adjacent source-manifest and SHA256SUMS identify its exact contents. No production secrets,
> resource IDs, customer records, node_modules or local runtime state were distributed.
> The six-page Chinese project/acceptance document and two-page daily guide have DOCX/PDF copies
> and rendered QA under the same task outputs. Keep private backups/credentials out of any package.
> For schema0006, select a quote-aware .2 code baseline (eca97d0/b4c2b06) for compatible rollback;
> earlier .1 code safely refuses to produce an incomplete backup when quotation tables exist.
> Actual new-customer Cloudflare provisioning, shared-DB tenancy, inventory/accounting, subscriptions,
> external penetration tests, alert-recipient drills and production RPO/RTO remain outside proven scope.

> **2026-11-03 16:20 SGT (Codex) — Quotations production release verified; sustained QA continues.**
> Source `eca97d0b9be901ea531afeffe6852135c3098a11`, GitHub CI `41601647771` succeeded. Actual
> live release `2026.11.03.2` passed 12/12 checks, including exact core/quote/locale asset equality,
> four-language password-only login, protected quotation reads/print assets, migration 0006,
> real format-3 private R2 backup verification, CSRF/session replay and brand/Shop availability.
> Native Windows screen interaction successfully signed in with the user-selected password; the
> Chinese production overview was visually verified and captured as `production-final-zh-desktop.png`.
> The first rollout probe reached the still-serving prior Worker before propagation; the subsequent
> release-header check and complete fresh production run confirmed the new version. Do not treat
> CI alone as deployment proof. No production customer/quotation test records were created.
> Frontend final QA fixed JPY zero-decimal defaults and customer/opportunity asynchronous selection
> loss; implementer tests and independent actual UI revalidation passed. Core soak remains pinned
> fa373c7; an additional 5400-second quotation soak is pinned to eca97d0 in separate local resources.
> Both reports must reach final=true before sustained-run acceptance. Four-hour window remains active.

> **2026-11-03 (Codex) — Four-language quotations and distribution release candidate.**
> Release 2026.11.03.2 adds EN/zh/DE/JA, exact BigInt dashboard aggregation, quotation draft/issue/
> revision/outcome/archive flows, immutable signed snapshots and authenticated A4 print/PDF views.
> Four languages each passed a six-page 50-item/40-term document check; reference/page counters
> use authenticated document-specific CSS margin boxes. Internal outcome notes are excluded.
> Backup format 3 covers both quotation tables; format 2 remains recoverable and forward-migratable.
> Fresh checks: CRM/legacy 41, auth/system 29, quotes 26, backup 18, aggregation 5; actual local
> workerd quotation checks 15. Astro 132-page build, verify:all, platform 34, Shop 120+20 and Worker
> dry-run pass; committed public remains byte-identical to the build and 131 public-only files stay.
> Production migration 0006 applied after private 108352-byte SQL export, SHA-256
> `55700d93da5a2dea47e4d5c0013712c7d810875bb5860d7974290697b2e085e4`, isolated integrity=ok,
> no foreign-key failures. No customer business fixtures were created in production for this stage.
> Independent-instance starter sources and reproducible verifier live under
> `template/operations-workspace/` and `scripts/package-admin-workspace.mjs`; final archive must
> identify a clean committed source and pass independent verification before delivery.
> Core-only soak is pinned to fa373c7 in an isolated local Worker and never sends production traffic;
> its report records actual duration, error count and final status. The four-hour task window ends
> at 17:50 Asia/Singapore. Final publication/CI/production and soak evidence are recorded separately
> after execution, rather than treating a push or an unfinished soak as passed.

> **2026-11-03 (Codex) — User-directed password-only access.**
> User explicitly requested no account field and a specific simple shared password. The production
> ADMIN_PASSWORD secret was updated to that requested value; no credential is committed here.
> Login now contains only the password field and submit button. Removed unsolicited password-strength
> warnings from System Settings. Session revocation, CSRF and login throttling remain enabled.
> Only the login renderer and System Settings renderer are staged for this compatibility release;
> quotation work remains uncommitted and is not included accidentally. Credentials in the private
> local access file have been updated. Do not autonomously rotate this user-selected password again.
> Next: verify the new live form/login, then resume quotation, commercial packaging and sustained QA.

> **2026-11-03 (Codex) — Core Operations workspace ready for release checks; work continues.**
> Scope: `src/admin/` industrial EN/zh interface; `admin.mjs` authentication/router;
> `admin-api.mjs`, `admin-team.mjs`, `admin-system.mjs`, `admin-legacy.mjs`; CRM schema/domain;
> opaque 8h sessions with 2h idle, server roles, CSRF, hard login throttle, scrypt staff passwords;
> customer/opportunity/task/activity CRUD, atomic append-only audit, safe exports, inbox conversion;
> preserved order-intent/event operations, versioned writes, soft archive/restore, system status and
> owner-reauthenticated verified manual backups. Daily backup schema v2 covers all persistent tables
> and excludes live sessions; isolated restore and R2 readback/retention failures are tested.
> Verification: Astro 132-page build + verify:all PASS; existing reports remain 3 multi-H1 homes,
> 615 JS nav triggers, 42 pages/143 heuristic i18n tokens. Root agent:check/deploy:check PASS;
> built/public diff 0; platform smoke 34, Shop smoke 120, API/legacy 41, auth/System 29, backup 17,
> actual local workerd+D1+R2 flow 17/17 PASS. Worker dry-run and strict CSP source assertions PASS.
> Local UI: actual sign-in/customer create/deep-link refresh/JPY quote-value opportunity and mobile
> navigation observed at 1440/390; final confirmation/System/320/768 checks still pending because
> browser input was stopped by the environment. Intermediate captures and truthful QA records are in
> `artifacts/admin-saas-20261103/`. No real customer records were created by the new UI tests.
> Production DB: pre-upgrade SQL backup 89,269 bytes, SHA256
> `13ce90e1cb909aa2e21c018b15decc113c0b0089f1df24033d817be2b8931023`, restored into isolated
> SQLite with integrity_check=ok. Backup is private outside Git under workspace outputs.
> Remote 0003/0004/0005 migrations succeeded and remote migration list is empty.
> Preserved: brand source/public assets and storefront submission/routing/schema. The Shop test's
> former whole-file admin byte pin was replaced by dedicated semantic API/auth checks; remaining
> protected Shop/backend files stay byte-pinned. No binding IDs or secrets changed.
> Deploy: source commit/push and Worker release still pending at this entry. Existing broad
> Wrangler OAuth can access D1/R2, but deployment listing needs the newer script scope; automatic
> main-branch Cloudflare deployment remains the established release path. Current owner credential
> still needs strengthening before external commercial deployment; no value is recorded here.
> Limits: application JSON snapshots are bounded to 25k rows/8MiB; larger deployments require full
> D1 export/Time Travel. Deployment isolation is one Worker+D1 per customer, not shared-DB tenancy.
> Rollback: revert the task's Worker/UI source commit; retain additive tables, never drop production
> data or restore the old backup over newer writes without a separate recovery procedure.
> Next: commit/release core, verify production runtime including staff crypto and backups, continue
> quotation/commercial delivery work and independent checks through the user's four-hour window.

> **2026-11-03 (Codex) — Core release fa373c7 is live; follow-up verification continues.**
> Cloudflare auto-deployed pushed main `fa373c7a621429ce5dedd353625809eb41d1dc99`.
> Live `/admin` and JS respond 200 with `x-gyutron-admin: 2026.11.03.1`, JSON bootstrap returns
> authenticated-only 401, and brand health remains 200. GitHub run 41591374206 stopped on the
> Shop handoff freshness gate because the intentional `smoke-shop.mjs` compatibility update had
> no matching Shop ledger entry. Added a narrow documentation-only interoperability entry;
> storefront code, payment boundaries, public assets and bindings remain unchanged.
> Next: verify the follow-up CI, exercise production staff crypto and owner-authorized backup,
> finish browser acceptance, then implement and validate quotation/commercial delivery additions.

> **2026-10-19 (Codex) — Selected solution explorer option3 published and verified.**
> User explicitly selected option3, requested fewer separator/model leader lines and background-tone
> layering, authorized direct publication and compact phone adaptation. Revised target is
> artifacts/solutions-explorer-20261018/selected-reference.png. Baseline HEAD/origin main:c4782a0.
> Scope: SolutionExplorer.astro, new data/homeSolutions.ts, scoped home-sections.css, home.exp.* in
> en/de/ja,11slot-owned home-solutions WebPs/provenance, matching built homepages/CSS and QA.
> Desktop:36percent gray accordion rail with white active content,64percent charcoal engineering model.
> Removed divider wall, outer border/shadow, fake factory scenes and callout lines. At900px and below,
> native44px selector replaces closed choices; one integrated model/copy panel is shown, not six rows.
>11distinct1200x800RGB WebPs total607,364bytes. Built-in imagegen prompts/edits/refs/raw+output hashes
> are in asset-workbench/home-solutions/*.json; raw PNGs persist under project design-drafts outside Git.
> Images explicitly captioned as illustrative configurations, not installation photos or validated CAD.
> Controls: native exclusive details, linked mode tabs with keyboard/roving focus, synchronized native
> mobile selector, remembered choice per mode, valid hash initialization/update, reduced-motion-safe fade.
> Before enhancement both groups/native details and all11destinations remain available. All33localized
> CTA paths/fragments are real; replaced two generic homepage anchors and corrected sorting destination.
> Short descriptions remove unsupported full-speed/precision promises; localized alt/caption included.
> Existing Font Awesome disclosure icons are essential controls; CTA arrows are user-selected visual's
> narrow exception to prior CTA-icon rule. No new dependencies, custom icons or global navigation edits.
> Verification:132-page build and verify:all hard gates PASS; agent:check/deploy:check/diff checks PASS.
> Existing advisory reports:3multi-H1 homepages,615JS nav triggers,42pages/143suspect i18n tokens.
> Browser EN1920/1440/1280/1024/900/768/430/390/360/320,DE320,JA320: no horizontal overflow;
> all11desktop scenes load; all11compact selections show one item. Mode/summary keyboard and direct
> Industries hash work; console0warn/error. Native1280module547px; EN390module519px. Design QA passed
> full/reference and focused comparisons after spacing, hash and JP orphan fixes. Evidence design-qa.md,
> browser-checks.json/local-checks.json and desktop/mobile captures in the task artifact folder.
> Independent source/HTTP checks verify11unique image hashes/provenance and33CTA files/fragments200.
> Preserved: exact9-card product markup in all3locales, otherhome modules/header/footer/catalog source,
> Shop/backend/routing; unrelated untracked artifacts/content-audit-20260808/ unstaged. All131public-only
> brand files preserved. Selectively synced public/{index.html,de/index.html,ja/index.html,home-sections.css}
> plus public/home-solutions/*.webp. Released7b44f55af9f357beb6c61a08176d0d6bf83670de to main.
> GitHub verify run39142761021 completed successfully. At2026-10-18 23:59 Singapore, first-attempt
> production49/49checks passed:3homepages with exact full balanced explorer markup,11details/images/
> CTAs and6+5options each; exact existing product-module match;33CTA responses200 and18fragments
> present; normalized-LF CSS and all11binary image hashes match; health200/statusok. Evidence:
> artifacts/solutions-explorer-20261018/{check-production.ps1,production-checks.json}.
> Live browser: desktop application2then1switch works and images load;390px mobile selectionapp3
> has exactlyone visible entry, loaded identification model, no page/header overflow, total495pxmodule.
> Console0warnings/errors. Native production-desktop.jpg and production-mobile.jpg capture the release;
> temporary browser viewport overrides reset. Finished after midnight2026-10-19. Next:none.
> Limits:no physical touchscreen/screenreader/OS reduced-motion emulation; no-JS fallback inspected
> from source/native semantics. Rollback only task-owned source/public files, rebuild/selectively sync.

> **2026-10-18 (Codex) — Approved nine-family compact industrial product mosaic published and verified.**
> User selected attachment `codex-clipboard-6a43d565-42d8-443b-a168-f34946f6d83e.png`
> (local design target `05-staggered-mosaic-controllers.png`). Supersedes the six-card diagonal layout.
> Prior explicit publication authorization remains in scope. Baseline HEAD/origin main: `e29ed30`.
> Final nine unique families: Smart Cameras, 3D Vision Systems, Handheld Scanners, Vision Lighting,
> Industrial Sensors, Fixed-Mount Readers, Rugged Android PDAs, Robot Workcells, Edge Controllers.
> No duplicate RFID/PDA card. Paired reader and controller cards each show two distinct real models.
> Scoped 56-track desktop grid uses 10/10/16/10/10 above 16/10/10/20 spans with 8px gutters;
> four-column tablet and two-column phone layouts retain wide cards. Gray media/white captions,
> black titles, no radius/shadow/diagonals/badges. Per-slot contain scaling preserves image clearance.
> Existing hover remains translateY(-4px)/scale(1.018), 360ms cubic-bezier(.22,1,.36,1).
> Reduced motion removes transform/transition. Keyboard focus uses the shared purple token.
> All products is now a native details disclosure containing 18 actual localized category links;
> no new route, JavaScript, dependency or self-link. Existing Font Awesome arrows are a narrow
> user-directed exception to the older CTA-icon prohibition because arrows are in the selected design.
> Modified scope: HomeProducts.astro, homeProducts.ts, home.products.* en/de/ja keys, scoped CSS,
> four new slot-owned WebPs + provenance, three built homepages/public CSS, QA and handoff.
> Eleven WebPs total 528,898 bytes; new Lighting/Sensor/EC800/EC200 images total 191,460 bytes.
> Verification: 132-page build and verify:all hard gates PASS; agent:check/deploy:check/diff checks PASS.
> Existing reports remain 3 multi-H1 homepages, 615 JS nav triggers, 42 pages/143 suspect i18n tokens.
> Browser: EN 1920/1440/1280/1024/768/390, DE 1440/320, JA 320: nine cards, no page/title overflow,
> 11 loaded images. Enter opens 18-entry catalog, Tab reaches links with visible focus; JA camera
> card navigation verified. DE long category wrapping and JA handheld orphan were fixed and rechecked.
> Independent read-only checks: all 54 localized category URLs and 11 image URLs return 200;
> intrinsic image sizes match markup. Console warns/errors: zero. Native hover state was captured.
> Source/selected screenshot and final native desktop capture were compared in the same input.
> Evidence and limits: design-qa.md and artifacts/home-products-approved-20261018/.
> Selectively synced public/{index.html,de/index.html,ja/index.html,home-sections.css} plus four new
> public/home-products WebPs. All 131 public-only brand files preserved. No Shop/backend/header/
> catalog-source changes; unrelated untracked artifacts/content-audit-20260808/ preserved and unstaged.
> Release: `034aca11bfa97c7794012d707c05fdffa4fd5d34` pushed to main. GitHub verify run
> `39134283453` completed successfully. At 2026-10-18 22:06 Singapore, 43/43 production checks pass:
> three homepages return 200 and their exact balanced hx-products markup equals public/; each has
> nine unique cards, eleven image tags and eighteen catalog entries. All 27 localized card URLs
> return 200. LF-normalized CSS SHA256 and all eleven binary WebP hashes match. Health200/statusok.
> Evidence: production-checks.json and reproducible check-production.ps1 in the task artifact folder.
> Live browser confirms nine cards/eleven loaded images, catalog keyboard expansion and zero console
> errors. At 390px, no page/product-text overflow. Initial asynchronous image loads were allowed to
> finish before the final mobile screenshot/loaded-image check. production-desktop.jpg and
> production-mobile.jpg capture the release. Existing fixed contact rail phone overlap remains out
> of scope. Rollback only task-owned source/public files, rebuild and selectively sync.

> **2026-10-18 (Codex) — Homepage product mosaic published and verified.**
> Replaced the long featured-capabilities copy/three panels with six product-family category cards.
> The user's latest correction selects CYCODE's two-row 1+1+2 / 2+1+1 arrangement, superseding the
> initial equal-card row. Handheld Scanners and Fixed-Mount Code Readers are wide featured cards;
> Smart & Area Scan Cameras, 3D Vision Systems, Rugged Android PDAs and Robot Workcells are regular.
> Reference source: `D:/CYCODE/redesign-v2/editable-modules/categories/index.html`; adapted the real
> CSS diagonal to #efe8ff and retained GYUTRON #4b2e83, square corners and typography. Whole-card
> hover matches translateY(-4px)/scale(1.018), .36s cubic-bezier(.22,1,.36,1); reduced motion disables it.
> Files: `HomeProducts.astro`, its `Home.astro` integration, `data/homeProducts.ts`, `home.products.*`
> en/de/ja keys and `astro/public/home-sections.css`. Seven slot-owned transparent WebPs total
> 337,438 bytes; existing GY-CR120 is the secondary fixed reader. Asset provenance:
> `asset-workbench/home-products/README.md`. Short descriptors avoid unsupported specifications.
> Preserved: SolutionExplorer, other home modules, header/footer, catalog source assets, forms,
> Worker/backend, Shop and unrelated untracked `artifacts/content-audit-20260808/`.
> Verification: 132-page build and `verify:all` hard gates pass. Legacy reports remain three multi-H1
> homepages, 615 JS-driven nav triggers and 42 pages/143 suspect i18n tokens. Browser checks cover
> EN 1920/1440/1024/768/390, DE 1440/320, JA 320; product titles fit, images load, page overflow zero.
> Source review and loaded hover/reduced-motion CSS inspection pass; automation has no documented
> pointer-move API, so actual hover-frame playback was not recorded. Console warnings/errors: zero.
> Design QA and screenshots: `design-qa.md`, `artifacts/home-products-20261018/mosaic-*`.
> Deploy: only `public/{index.html,de/index.html,ja/index.html,home-sections.css}` and seven new
> `public/home-products/*.webp` were selectively synced. User explicitly authorized production
> publication. Released `d58d9f5` to main; GitHub verify run `39128909368` completed successfully.
> Production `/`, `/de/`, `/ja/` return 200 with six cards/two featured cards, product markup matching
> the release and CSS key `576e4dbb`. The stylesheet and all seven WebPs match normalized/byte hashes.
> Whole HTML bytes differ outside the changed module; the exact cause was not isolated. Product-section
> equality is exact and all changed static asset hashes match.
> `/api/v1/health` stays 200/status ok. Live browser confirms six cards, two featured and seven loaded
> images at desktop; 390px mobile has no product/page overflow. Evidence: `production-checks.json`,
> `production-desktop.jpg` and `production-mobile.jpg` in the task artifact folder. Initial browser
> navigation cached the old page; reload after deployment confirmed the released version.
> Limits: unchanged fixed Support/Contact rail may overlap right-column phone content; native-language
> editorial review remains separate. Previous QA is archived as `one-row-design-qa.md` and
> `prior-design-qa.md`. Baseline: `87ccafd`. Rollback only task-owned source/public files, then rebuild
> and selectively sync; preserve unrelated audit files.

> **2026-08-08 (Codex) — Mobile About background corrected to a real viewport-fixed layer.**
> Supersedes the mobile `scroll` behavior recorded in the two About entries below after the user checked
> the deployed phone layout and correctly reported that it did not provide the requested fixed-background
> effect. Root cause: the prior compatibility rule explicitly kept `.hx-about-panel__image` absolute with
> `background-attachment: scroll` below desktop. The enhanced About story now copies the active panel's
> existing image URL/focal position to one shared `.hx-about__stage::before` layer. At viewports up to
> 1024px that layer uses `position: fixed` and the stage uses `clip-path: inset(0)`, so the image remains
> fixed to the viewport while tabs, copy, and neighboring modules scroll normally, without leaking beyond
> the About stage. This avoids mobile Safari's unreliable fixed background attachment and keeps only one
> full-screen composited image. Desktop 1025px+ hover-capable viewports retain
> `background-attachment: fixed`. No-JS, unsupported `clip-path`, missing image data, and OS
> reduced-motion preferences fail safely to the original per-panel scrolling image; there is no scroll or
> VisualViewport event loop. Four-panel tab/keyboard logic, localized copy, images, tab rail, stage height,
> forms, Worker/backend, and Shop remain unchanged. Local browser QA passed 320x640, 390x844, 768x1024,
> and 1024x768: the stage moved through the viewport while the shared layer remained `fixed` at `top:0`,
> all four tabs changed the fixed image one-for-one, module boundaries showed no image bleed, and root
> overflow stayed 0. At 1025x800 and 1440x900 the desktop image remained `fixed`; console errors were 0.
> Astro built 132 pages and `verify:all` passed every hard gate; only the existing 3 multi-H1 homepage and
> 42-page / 144-token i18n reports remain. Selectively synchronized only `public/home-sections.css` and
> the en/de/ja homepage HTML; `deploy:diff` is empty and `deploy:check` passes. Deploy: focused commit
> `64e294e` was pushed to `main`; GitHub verify run `31255453786` passed. No-cache production reads of
> `/`, `/de/`, `/ja/`, and `/home-sections.css` returned 200 with cache key `7e3a8917`, the shared fixed
> layer, and the active-image helper; `/api/v1/health` remained 200/`status: ok`. Live 390x844 browser QA
> moved the About stage from `top:177px` to `top:-145px` while the shared layer remained `fixed` at
> `top:0`; all four English tabs selected the correct unique background. German 320x640 kept the full
> `Fertigungskompetenz` label, fixed layer, and zero root overflow. Desktop 1440x900 retained fixed
> attachment, zero neighboring gaps, and zero console errors. Rollback: revert `64e294e` and
> rebuild/resync the same four public files. Next: no action required; ask the user to refresh once if a
> phone tab was already open on the previous CSS hash.

> **2026-08-08 (Codex) — Compact dark About tab rail implemented and locally verified.**
> Scope: replaced the four large white/filled controls with the user-selected full-width dark rail,
> quiet inactive labels, white active text, and a centered deep-purple underline; removed the About
> section's upper/lower white bands. Mobile now uses a native single-row horizontal rail with a 56px
> touch target, keeps the active item visible after click/keyboard/resize, and leaves Up/Down available
> for page scrolling. Tablet/touch backgrounds use `scroll`; fixed backgrounds now require a
> hover-capable viewport at least 901px wide. Authoritative edits are
> `astro/public/home-sections.css` and the About tab interaction in
> `astro/src/components/Home.astro`; `design-qa.md` and `artifacts/about-tabs-20260808/` preserve the
> selected reference and comparison evidence. Preserved: all four existing images, localized copy,
> captions, stage height, every other homepage module, forms, Worker/backend, and every Shop path.
> Verification: Astro built 132 pages and `npm run verify:all` passed every hard gate. Browser checks at
> 1440, 768, 760, 390, and German 320px found zero root overflow; both neighboring module gaps compute
> to 0px; all four English panels switch one-for-one; ArrowRight/End, active-tab auto-scroll, desktop
> `fixed`, tablet/mobile `scroll`, and the German long label passed; console warnings/errors were zero.
> The final visual comparison in `design-qa.md` is `passed`. Selectively synchronized only
> `public/home-sections.css` and the en/de/ja homepage HTML; `deploy:diff` is empty and `deploy:check`
> passes. Existing report-only baselines remain 3 multi-H1 homepages and 42 pages / 144 heuristic i18n
> suspects. Deploy: implementation commit `ea9f71a` was pushed to `main`; GitHub verify run
> `31253568459` passed every job. No-cache production reads of `/`, `/de/`, and `/ja/` all returned 200
> with `/home-sections.css?v=3098c685`, horizontal tab semantics, and the active-tab visibility logic;
> the live CSS returned 200 with zero About padding. Live browser checks passed at desktop 1440 x 900
> (58px rail, Lab selected, `fixed`, both neighboring gaps 0px) and mobile 390 x 844 (56px touch target,
> Customer Trust selected and visible, `scroll`, zero page overflow); German 320 x 844 also showed the
> full `Fertigungskompetenz` label with zero page overflow. Production console logs were empty.
> Rollback: revert `ea9f71a` and rebuild/resync the same four public files. Next: no action required for
> this rail; preserve the horizontal mobile behavior and Shop/backend boundaries in later work.

> **2026-08-08 (Codex) — Homepage About rebuilt as a four-panel fixed-background story.**
> Scope: replaced only the old two-column About copy/three-image mosaic in the shared en/de/ja
> `Home.astro` with four equal accessible tabs: Company Scale, Manufacturing Capability, Engineering Lab,
> and Customer Trust. Each tab switches a full-width background image plus localized floating copy and
> two short proof lines. Desktop uses CSS `background-attachment: fixed`; mobile uses a reliable normal
> background with a 2 x 2 tab grid; reduced-motion also disables the fixed effect and transition.
> Interaction includes click plus Arrow/Home/End keyboard navigation, `tablist`/`tabpanel` semantics,
> focus states, plus a no-JavaScript fallback that hides the inert controls and stacks all four readable
> panels. Active and hover controls use
> only `--button-purple-deep` / `--button-purple-light`, retain square corners, and add no third button
> purple. Assets: retained the existing GYUTRON building and illustrative engineering-bench images;
> added a CC0 Wikimedia camera-product assembly-line image by Baitutai and a Pexels industrial
> handshake photograph by Tiger Lily. The new stock images are optimized JPEG derivatives in root
> `public/`, with explicitly tracked build mirrors in `astro/public/` so a clean clone reproduces the
> output. Visible captions and
> `asset-workbench/about-story-sources/README.md` preserve the critical boundary that representative
> imagery is not a verified GYUTRON facility, employee, customer, or endorsement. Updated all
> `home.x.about.*` copy in English, German, and Japanese; updated `CONTENT_GUIDE`, `MAINTENANCE`, and
> `design-qa.md`. Verification: Astro built 132 pages after the final CSS pass; 2048 x 940 desktop,
> all hard `verify:all` gates passed. The informational asset report remains 303.52 MB / 148 images
> over 1 MB; both new optimized JPEGs are below 0.5 MB. Browser checks at 2048 x 940 desktop,
> 1440 x 900 German/Japanese, and 390 x 844 mobile found no horizontal overflow; all
> four panels switched, keyboard navigation selected the expected tab, desktop computed `fixed`, mobile
> computed `scroll`, and console warnings/errors were empty. The final reference/implementation visual
> comparison is recorded in `design-qa.md`. Selectively synchronized only the three homepage HTML files
> and `home-sections.css`; new images were already byte-identical between build output and committed
> public, and `deploy:check` passed with zero changed/build-only files. Preserved: every other page,
> header/footer, forms, Worker/backend, and all Shop source/generated trees. Deployment: pushed to
> `main` as `eefbe92`; GitHub Actions run `31246500958` passed. No-cache live reads confirmed `/`,
> `/de/`, and `/ja/` all contain `data-about-story`, their localized first-tab labels, and
> `/home-sections.css?v=55969b14`; both new JPEG URLs return 200 and `/api/v1/health` remains
> 200/`status: ok`. Live browser QA switched all four English tabs, found no horizontal overflow,
> computed desktop `background-attachment: fixed`, and computed mobile `scroll` with a 2 x 2 tab grid.
> Rollback: revert `eefbe92`; this restores the prior `values`/`aboutImages` markup and About CSS,
> restore the prior 11 locale keys, then remove the two new deployed JPEGs and provenance folder. Next:
> none; replace representative imagery with verified GYUTRON facility/customer photography when such
> approved assets become available.

> **2026-08-07 (Accio Assistant) — Newsroom lead-card inspection image replaced.**
> Scope: changed the first `NEWS` item (`news-900-series`) in `astro/src/data/news.ts` to use the new slot-owned image `/news-900-series-inspection-lab.jpg`. Added identical source and deploy copies in `astro/public/` and root `public/`; the image is used by the en/de/ja homepage Newsroom lead card, News indexes, and 900-series article pages. Preserved: all news copy, routes, Shop trees, header, Worker, backend, and image references for other slots. Verification: `cd astro && npm run build`, `npm run verify:all`, root `npm run deploy:diff`, `npm run agent:check`, and `npm run deploy:check` passed; image source/deploy SHA-256 values match. Independent verification returned PASS. `verify:i18n` remains report-only with its existing 42 pages / 144 heuristic suspects. Visual browser QA was not available because the browser permission request was aborted; the downloaded image was reviewed directly and static build output references the intended new file. Deploy: pushed as `45f4b33` (`feat(news): replace 900-series inspection image`); GitHub Actions run `31167445172` passed all build, handoff, brand, Shop-baseline, Worker dry-run, deploy-sync, and whitespace gates. Cloudflare's external push-to-main deployment was subsequently confirmed by no-cache live reads: both the homepage Newsroom lead card and `/news/900-series-launch.html` now reference `/news-900-series-inspection-lab.jpg`. Limits: the supplied lab image depicts a real inspection setup and must not be described as a GYUTRON facility or employee without approval. Rollback: restore `image: '/product-hero-area-scan-cameras-matrix.png'` and remove the slot-owned image files. Next: verify the live homepage and 900-series article reference `/news-900-series-inspection-lab.jpg` after Cloudflare deploys.

> **2026-08-07 (Codex) — Cross-agent takeover hardening deployed and verified live.**
> Scope: implementation commit `c1138cd` and CI-history fix `c11edcb` are on `main`. The first CI run
> correctly exposed that Shop's pinned-baseline smoke needs historical Git objects; `c11edcb` added
> `fetch-depth: 0`, and the complete rerun passed. Preserved: no Shop source/generated output, Worker
> routing/logic, binding IDs, database data, secrets, site copy, or page design changed. Verification:
> GitHub Actions run [`31154542911`](https://github.com/hc17604/gyutron-website/actions/runs/31154542911)
> passed every main-site, handoff, Turnstile, CSS-version, platform,
> Shop, Wrangler dry-run, deploy-sync, and whitespace step. Live no-cache reads returned 200 and the
> widget, production public site key, and Turnstile script on all 12 en/de/ja form pages; the homepage
> serves the expected `/global.css?v=ba8732de` and retained About image marker; `/api/v1/health`
> returned 200/`status: ok`. Deploy: Cloudflare's external push-to-main deployment is confirmed by
> those new live HTML/cache markers. Limits: no fake form was submitted; a human browser submission is
> still required to validate the external secret and complete workflow. Local Wrangler deployment and
> secret inspection still require re-login after API error 10000. Existing report-only baselines remain
> 3 multi-`h1` homepages, 42 pages/144 i18n suspects, and 148 images over 1 MB. Shop clean paths without
> trailing slashes remain a documented 404 and were not changed. Rollback: revert `c11edcb`, then
> `c1138cd`; do not remove live Turnstile HTML while its Worker secret may be active. Next: have an
> authorized human complete one real browser form acceptance submission; otherwise agents can start
> from `npm run agent:status` and `docs/AGENT_TAKEOVER.md`.

> **2026-08-07 (Codex) — Cross-agent takeover contract hardened; Turnstile build regression repaired.**
> Scope: replaced the stale/conflicting active `AGENTS.md` and Claude/Codex entry prompts with one
> repository-owned protocol; added `docs/AGENT_TAKEOVER.md`, root `agent:status`, `agent:check`,
> cross-platform read-only `deploy:diff`/hard `deploy:check`, committed-state freshness checks, and CI
> coverage for handoff, two-purple buttons, Turnstile, Worker smoke, Shop baseline, Wrangler dry-run,
> deploy-output sync, and committed whitespace. Pinned Astro `5.18.2` on Node 24 and committed
> root/`astro` lockfiles; fresh checkouts and CI now use `npm ci` rather than floating installs. Root legacy
> `i18n:build`/`i18n:sync` now fail safely instead of overwriting the Astro site; `i18n:audit` routes to
> the Astro product audit. Corrected current backend documentation and `wrangler.toml` comments: D1,
> R2, and RATE_LIMIT KV are active production declarations with committed non-secret IDs; secrets remain
> external. Turnstile's public production site key is now a tracked fallback in
> `astro/src/config/turnstile.ts`, so clean agent/CI builds cannot silently omit the widget; synchronized
> the 12 en/de/ja form widgets. `withVersion()` now hashes LF-normalized CSS text, eliminating
> Windows/Linux cache-key drift. That deterministic-hash correction required one intentional sync of
> all 123 Layout-backed brand HTML files; only CSS `?v=` keys changed outside the 12 form pages.
> Preserved: site design/copy/routes, product data, Shop source and
> generated trees, payment/order behavior, Worker logic, D1 data, binding IDs, and secrets.
> Verification: Astro built 132 pages; all hard `verify:all` gates passed, including 12/12 Turnstile
> pages and 675 normalized CSS links across all 132 pages. Report-only baselines remain explicit: 3 localized homepages have three `<h1>` elements;
> i18n flags 42 pages/144 heuristic tokens; assets report 302.61 MB and 148 images over 1 MB. Platform
> smoke 34/34, Shop smoke 120/120, Shop icon policy 20/20, Wrangler dry-run 525 assets with active
> DB/R2/KV/ASSETS bindings, root and Astro `npm ci --dry-run`, `agent:check`, `deploy:check`, and
> `git diff --check` passed; main-task Shop
> guard is empty. `deploy:check` confirms every Astro-built file is byte-synced while preserving 131
> intentional non-Shop public-only files. Live read-only checks found `/api/v1/health` 200 and confirmed the pre-deploy form
> pages lacked Turnstile; the generated/committed replacements now contain the widget, site key, and
> script. Deploy: pending push/CI/live verification in the next handoff follow-up. Limits: Wrangler OAuth
> API error 10000 prevents current secret/deployment inspection; a human browser form submission remains
> required. Shop's no-trailing-slash 404 is documented, not fixed. Rollback: revert this focused
> takeover-hardening commit; restoring the old form HTML would also remove the widget and is unsafe if
> `TURNSTILE_SECRET_KEY` remains active. Next: push, watch both CI jobs/gates, verify all four live form
> families in en/de/ja contain Turnstile, and record final deployment status.

> **2026-08-07 (Codex) - Homepage About lower-left image changed to an engineering test bench.** Replaced only `home-about-quality-bench.png`: the overhead warehouse-worker stock photo now uses the user-supplied generated image of a practical electronics/vision engineering bench with oscilloscopes, monitors, a mounted industrial camera, a multimeter, cabling, and test hardware. The canonical slot filename is unchanged; `Home.astro` now uses cache key `?v=eef0bdb5`, and the existing 16:9 `object-fit: cover` presentation crops the 1536×1024 source without a layout change. This is an illustrative generated scene, not a photograph of a GYUTRON facility or equipment. The building image, lower-right office image, copy, locale structure, Shop, and backend remain unchanged.

> **2026-08-07 (Codex) - Back-to-top returned to deep purple after live visual review.** Supersedes only the back-to-top color decision in the entry below: the standalone bottom-right control is again deep `--button-purple-deep #4b2e83` with a white arrow in desktop, hover/focus, and narrow/short states. The Contact/envelope launcher remains near-black, Support remains deep purple, and no placement, behavior, locale, Shop, or backend code changed.

> **2026-08-07 (Codex) - Right-edge Contact and back-to-top colors corrected after user clarification.** The Contact/envelope launcher is intentionally restored to its original near-black `--button-neutral-dark #12051f` with a white icon/label; this neutral exception is not a third purple. The separate bottom-right back-to-top control now uses light purple `--button-purple-light #efe8ff` with a deep-purple `--button-purple-deep #4b2e83` arrow, including desktop, hover/focus, and narrow/short viewport states. Support remains deep purple. No placement, sizing, behavior, locale copy, Shop, or backend changes.

> **2026-08-07 (Codex) - Website button purple reduced to two centrally managed colors.** The user-approved screenshot colors are now the only purple values allowed for buttons and interactive controls: deep `--button-purple-deep: #4b2e83` for filled/active controls and text/icons on pale controls, and light `--button-purple-light: #efe8ff` for pale secondary/hover surfaces. Both live only in `astro/public/brand-tokens.css`, which `Layout.astro` loads before every page stylesheet; future recoloring must change those two declarations rather than editing component CSS. Primary/header CTAs, product category and pagination controls, homepage tabs/chips/CTA, solution tabs, mobile navigation, search controls, Support/Contact/back-to-top launchers, and their relevant hover/active states now consume these semantic tokens. Existing non-interactive dark section backgrounds and decorative purple accents retain their separate legacy tokens. Astro source and committed `public/` must stay synchronized; Shop remains out of scope.

> **2026-08-07 (Codex) - Assembly-inspection image realism follow-up.** Supersedes the clean showroom-style version of `home-assembly-inspection-verification.png`. The same dual-camera inspection composition now includes restrained factory-use evidence: settled dust in corners, fine rail and fixture scuffs, contact wear around locating hardware, faint grease residue, and handling marks on the module covers while the maintained optics and inspection light stay clean. Added content cache key `?v=58ebc4dc` to the single explorer reference so browsers and Cloudflare load the revised pixels immediately. No layout, copy, links, locale structure, other cards, or Shop files changed.

> **2026-08-07 (Codex) - Homepage assembly-inspection explorer image made unique.** Replaced only the first "By application" image in `SolutionExplorer.astro`: the repeated `/product-vision-cell.png` reference now uses the purpose-named `/home-assembly-inspection-verification.png`, showing a dual-camera controlled-light station checking an assembled control module for component presence and orientation. The new image is an original generated industrial illustration, not a photograph of a GYUTRON facility or product. Layout, copy, links, other explorer cards, all locale routes, and Shop remain unchanged. Roll back by restoring the former image reference and removing the new single-use asset.

> **2026-08-06 (Codex) - Homepage About left lower photo corrected to an industrial warehouse scene.** Supersedes the medical-style laboratory selection after user review. Replaced only `home-about-quality-bench.png` with a real Pexels warehouse photograph showing two workers reviewing inventory on a tablet among industrial storage racks and pallets. The tighter 16:9 crop removes most unused floor while keeping the people and warehouse context legible at desktop and mobile sizes. The right-side team photo, headquarters image, layout, copy, all locale routes, and Shop remain unchanged. Treat the image as licensed general warehouse imagery, not GYUTRON personnel or facilities. Source and fitted master are recorded under `asset-workbench/about-office-sources/` and `asset-workbench/about-office-stock/`.

> **2026-08-06 (Codex) - Homepage About left lower photo changed to laboratory research.** Replaced only `home-about-quality-bench.png`: the prior East Asian office meeting now uses a real Pexels laboratory photograph of two East Asian researchers reviewing test records beside a microscope, samples, and laboratory equipment. Only 16:9 crop and 1672×941 resize were applied. The right-side team photo, headquarters image, layout, copy, all locale routes, and Shop remain unchanged. Treat the image as licensed general laboratory imagery, not GYUTRON personnel or facilities. Source and fitted master are recorded under `asset-workbench/about-office-sources/` and `asset-workbench/about-office-stock/`.

> **2026-08-06 (Codex) - Homepage About lower photos revised after visual review.** Supersedes the prior stock-photo selection: the empty workstation image looked like furniture merchandising, and the open-office image had excessive white negative space. Both lower 16:9 slots now use tighter Pexels stock photographs of East Asian office teams in active discussion: a six-person strategy session and a separate four-person laptop meeting. Only 16:9 crop and 1672×941 resize were applied. No generated imagery, no page-layout changes, no building-image changes, and no Shop changes. Treat both as licensed general workplace imagery, not photographs of GYUTRON employees or premises. Sources and fitted masters are recorded under `asset-workbench/about-office-sources/` and `asset-workbench/about-office-stock/`.

> **2026-08-06 (Codex) - Homepage About office imagery switched from generated scenes to licensed stock photography.** Supersedes the generated-image entry immediately below after user review. The two lower 16:9 About images now use real Pexels workplace photographs: an empty contemporary workstation area by Nicolas Rueda and an open office viewed through an interior opening by Polina Zimmerman. Only center crops and 1672×941 resizing were applied; no people, workplace details, logos, or backgrounds were generated or altered. The building image, layout, copy, three-language structure, and Shop remain unchanged. The photos are licensed stock and must not be described as GYUTRON offices, facilities, or employees. Source pages, downloaded originals, license notes, and fitted masters are stored under `asset-workbench/about-office-sources/` and `asset-workbench/about-office-stock/`. Cloudflare deployment still requires a refreshed Wrangler OAuth token because the current token returned API authentication error 10000.

> **2026-08-06 (Codex) - Homepage About office imagery replaced with reference-grounded original scenes.** Replaced only the two 16:9 images beneath the headquarters building: `home-about-quality-bench.png` now shows a candid two-person prototype review in a practical engineering office, and `home-about-engineering-lab.png` now shows a single engineer at a realistic CAD workstation. The building image, About layout, copy, image order, canonical filenames, dimensions (1672×941), and all Shop assets remain unchanged. The new images were generated as original illustrative scenes using two Pexels “Free to use” office photographs only as realism references; they must not be described as photographs of actual GYUTRON offices or employees. Source URLs, Pexels license review, prompts, generated masters, and the two previous AI-looking images are archived under `asset-workbench/about-office-*` for provenance and rollback. Roll back by restoring the two files from `asset-workbench/about-office-originals/` or reverting this focused `feat(home)` commit.

> **2026-08-06 (Codex) - Mobile back-to-top color and shadow correction.** Fixed a touch-hover artifact that could leave the standalone back-to-top button on the darker `--purple-700` hover color on mobile. Narrow and short viewports now pin its default/hover/focus background to the same `--purple-600` used by the Support launcher and remove the back-to-top button shadow (plus any glyph text-shadow/filter) while leaving desktop styling, placement, Support/Contact controls, visibility logic, and Shop untouched. Roll back by reverting this focused `fix(navigation)` commit.

> **2026-08-06 (Codex) - Back-to-top final placement correction.** Supersedes the two 2026-08-05 rail-placement follow-ups: Support and Contact are again the only two controls in the existing right-edge rail. Back to top is now a separate, icon-only 50×50 control fixed to the viewport's bottom-right edge (`18px` desktop, `16px` narrow/short viewport, plus safe-area inset); it never expands a visible text label. The localized `aria-label` and `title`, double-chevron icon, 320px visibility threshold, click-to-top behavior, keyboard focus, reduced motion, and automatic hiding while the mobile menu or Support panel is open are preserved. On narrow/short viewports the two-item Support rail sits `84px` above the bottom safe area, leaving an 18px gap above the separate button. Shop, Worker, backend, payment, order, account, and logistics behavior remain untouched. Roll back by reverting this focused `fix(navigation)` commit.

> **2026-08-05 (Codex) - Back-to-top rail label follow-up.** Kept the double-chevron button as the bottom/third item in the shared right-edge Support rail and added the same `.cw-launcher-label` structure used by Support and Contact. Hover and keyboard focus now expand the localized `Back to top / Nach oben / ページ上部へ` text leftward while the icon cell stays 50×50; the compact resting state, 4px rail gaps, scroll threshold, click-to-top behavior, and mobile placement are unchanged. The scroll regression gate now requires the localized visible label on all 123 Layout-backed pages. Shop and backend behavior remain untouched. Roll back by reverting this focused `style(navigation)` follow-up commit.

> **2026-08-05 (Codex) - Back-to-top control integrated into the Support rail.** Supersedes the earlier standalone placement while preserving the shared scroll behavior: the localized native button now lives as the third 50×50 item in `ChatWidget.astro`, directly below Support and Contact with the same hard-edged side-rail geometry and 4px gaps. The icon is the more expressive double-chevron `fa-angles-up`; only the glyph moves upward 2px on hover/focus, so the control stays aligned. The third slot remains reserved while hidden to prevent rail jumping, then slides in from the right after 320px. Mobile and short landscape anchor the complete 158px rail 16px above the safe-area edge. `Layout.astro` still owns the shared scroll controller; `chat-widget.css` owns placement and visibility. Browser QA passed at 1440/430/390 and 844×390 with zero overflow, correct en/de/ja names, click-to-top `scrollY=0`, and screenshots in `artifacts/scroll-chrome-20260805/`. Shop, Worker, backend, payment, order, account, and logistics behavior remain untouched. Roll back by reverting this focused `style(navigation)` commit.

> **2026-08-05 (Codex) - Shared directional Header and back-to-top control shipped across the brand site.** Fixed the reason the homepage scroll behavior did not work on subpages: the Layout-level listener was already present on all 123 content pages, but its transform CSS was trapped in homepage-only `global.css`. The Header transition and `body.nav-hidden` rules now live in shared `nav-chrome.css`; all 120 subpages therefore hide on downward scroll and reveal on upward scroll without loading the homepage stylesheet. Added one 50×50 hard-edged purple, icon-only back-to-top button in `Layout.astro`, visible after 320px with localized `Back to top / Nach oben / ページ上部へ` accessible names, safe-area offsets, reduced-motion support, and automatic hiding while the mobile menu or Support panel is open. Product/solution sticky rails move to `top:0` while chrome is hidden; the Support rail also clears the control in narrow and short-landscape viewports. The shared transition intentionally omits permanent `will-change: transform`, which would make the fixed desktop search layer use Header as its containing block and create a 34px gap; the regression gate now forbids that declaration. Added `verify:scroll-chrome` to local `verify:all` and GitHub CI, and documented that every future non-redirect brand page must use `Layout.astro`. Astro built 132 pages; all gates passed; exactly 123 HTML + `global.css`, `nav-chrome.css`, and `chat-widget.css` were synchronized, with Shop diff zero. Browser QA covered home/product/solution/industry/Support/form/news across 1440/1024/768/430/390 plus 844×390, en/de/ja, menu/chat/search states, zero overflow, and a clean fresh-page console. Evidence: `artifacts/scroll-chrome-20260805/` and its dedicated `design-qa.md` section. Roll back by reverting this focused `feat(navigation)` commit and its search-geometry follow-up; no Worker, Shop, backend, D1, payment, order, account, or logistics rollback is required.

> **2026-08-05 (Codex) - Support hero metadata consolidated into one top row.** Moved the shared `Help & Support` eyebrow beside the `Home / Support` breadcrumb inside a new visual-only `.support-hero-meta` flex row while keeping the breadcrumb `<nav aria-label="Breadcrumb">` semantically independent. The row uses a restrained 28px gap and wraps only when long localized legal/shipping crumbs require it; the Support landing remains one line at 1440/1024/768/430/390 in English, German, and Japanese with zero root overflow. The shared change affects 18 Support/legal HTML outputs plus `support-page.css`; `/support/contact.html` and all Shop paths remain untouched. Astro built 132 pages and `verify:all`, Platform smoke 34/34, i18n gate, browser console checks, and `git diff --check` passed. Visual evidence and source/implementation comparison: `artifacts/support-meta-row-20260805/` and the final section of `design-qa.md`. Roll back by reverting this focused `fix(support)` commit; no Worker, backend, or D1 rollback is required.

> **2026-08-05 (Codex) - Functional contact identifiers and compact support launchers restored.** Following the user's correction that the icon cleanup had become too rigid, restored only the three functional channel identifiers in the homepage contact band (Email, WhatsApp, LinkedIn) and the two original right-edge Support/Contact launcher icons. The launcher rail is again compact at 50×50 by default and reveals its equal-width text label on hover or keyboard focus; the FAQ panel interior, greeting copy, CTA labels, and all unrelated brand/Shop content remain under the decorative-icon cleanup policy. Updated `scripts/smoke-content-icons.mjs` with file-scoped exceptions so these five icons are permitted only in `Home.astro` and `ChatWidget.astro`. Astro built 132 pages; exactly 123 brand HTML files plus `global.css` and `chat-widget.css` were synchronized to committed `public` (Shop excluded). Validation: `verify:all`, 171 brand / 191 all icon-policy checks, Platform smoke 34/34, i18n gate, and `git diff --check` passed. Browser QA at 1440/1024/768/430/390 confirmed three contact icons, two compact launchers, no root/link overflow, correct Support panel open/close, keyboard label expansion, and correct de/ja launcher labels. Roll back by reverting this focused `fix(brand)` follow-up commit; no backend or D1 rollback is required.

> **2026-08-05 (Codex) - Decorative content icons removed across brand site and Shop.** Removed pictogram-style Font Awesome content icons, CTA arrows, list checkmarks/squares, process pictograms, contact-channel pictograms, footer social placeholders, and the chat launcher/avatar icons from the Astro brand site and static Shop/Checkout while preserving essential functional controls (search, language, menu hierarchy, account/cart, cart removal, checkout edit/error states, disclosures, and the news back control). The content hierarchy now relies on typography, spacing, imagery, and restrained surfaces rather than small purple pictograms. Deleted the corresponding icon data fields and reserved grid/gap/padding CSS so no empty icon columns remain; en/de/ja chat copy also no longer contains the decorative greeting emoji. `scripts/smoke-content-icons.mjs` is a new hard regression gate in Astro CI and `shop:verify`. `npm run shop:build` synchronized only Shop canonical outputs/mirrors; Astro built 132 pages and only 132 genuinely changed brand outputs (123 HTML, 8 CSS, 1 JS) were copied from `astro/dist` to committed `public`, excluding Shop paths. Validation: Astro build + `verify:all` PASS; Shop smoke 120/120; content-icon gates 171 brand + 20 Shop checks PASS; Platform smoke 34/34; i18n gate/audit and UTF-8 scan PASS; Browser QA at 1440/1024/768/430/390 found zero content icons, no root overflow, no new console errors, and correct mobile Shop/Checkout modes. Evidence: `design-qa.md` and `artifacts/icon-removal-audit-20260805/`. Payment/order/logistics/account behavior was not changed. Roll back by reverting this `style(web-shop)` commit; no D1 rollback is required.

> **2026-08-05 (Codex) - Minimal enterprise visual system deployed across brand site and Shop.** Applied the user-approved rule set without changing information architecture, copy, URLs, SKUs, cart data, search, locale routes, or backend behavior. Brand-site cards and panels in `astro/public/{global,home-sections,product-page,solution-page,news-page}.css` now use neutral structural lines / restrained neutral elevation; non-interactive whole-card purple hover outlines, large lifts, color shifts, and heavy purple shadows were removed, while CTA, link, focus, and current-state purple remains. Shop shared styling in `shop/shop.css` follows the same semantic split, preserves the existing header/search/mobile/cart structure, and removes green purchase/lead-time accents. Checkout keeps its isolated `.checkout-page` architecture: steps are real `1–4` circular markers, completed steps retain their number, active alone is filled purple, cards use 14px desktop / 10px mobile gaps with quiet neutral shadows, and decorative purple left bars were removed. `npm run shop:build` synchronized only shop sources/mirrors. Astro built 132 pages, then only the 116 genuinely different brand outputs (5 CSS + cache-key-only HTML updates) were copied from `astro/dist` to committed `public`, excluding all shop paths. Validation: Astro `build` + `verify:all` PASS; Shop smoke 120/120; Platform smoke 34/34; i18n gate/audit PASS; Wrangler dry-run read 523 assets; Browser QA at 1440/1024/768/430/390 found no root horizontal overflow or new console errors and exercised checkout through step 4. Payment/order/logistics/account capabilities were not changed: no payment provider is connected, order intents remain `pending_review`, logistics remain review-confirmed, and checkout remains guest-only. Evidence: `design-qa.md` + `artifacts/enterprise-design-live-20260805/`. Rollback with `git revert <2026-08-05 style(web-shop) commit>`; no D1 rollback is required.

> **2026-06-26 (Claude) - Homepage: interactive application/industry explorer + auto-hide header + Cognex-width content.** User liked Cognex's tabbed Applications/Industries module and asked for a reformatted version under Core capabilities. Added `astro/src/components/SolutionExplorer.astro` — a two-tab (By application / By industry) browser with horizontal label chips on top and an image-left / copy-right detail panel that swaps on click (purple/hard-edged, real product+industry imagery + deep links to existing solution/industry pages, NOT a copy of Cognex's yellow/video layout); vanilla inline JS, en/de/ja i18n under `home.exp.*`. Merged it INTO the Core capabilities section (`#products`) as its lower half and **removed the now-redundant `Deployed across` feat-bar** (its industries are covered by the explorer's By-industry tab) — so the prior feat-bar marker styling became dead code. Added a **site-wide header auto-hide** (`.top-strip`+`.site-header` translate up on scroll-down, reveal on scroll-up via `body.nav-hidden`) as an inline script in `Layout.astro` + transitions in `astro/public/global.css`. Set content width to **match cognex.com**: `.container` and hero `.hsl-inner` → `width: 84%` (~8% gutter each side, proportional — researched Cognex's content column = Bootstrap `width: 83.333%` via the Wayback Machine, since the live Cognex site is behind a Vercel bot wall); **nav width intentionally left unchanged** per user. Files: `SolutionExplorer.astro` (new), `Home.astro`, `Layout.astro`, `global.css`, `hero-slider.css`, `home-sections.css`, `i18n/{en,de,ja}.json`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS (132 pages); `npm run verify:all` PASS (header byte-identical to reference, sitemap/routes/seo/a11y all PASS, i18n report-only). Synced a fresh `dist`→`public` (135 real files: every page gains the auto-hide script + the homepage explorer + 3 CSS; CRLF/LF diff noise was normalized away via `git add -A`). Did not touch `public/shop*`. Committed `f8152d0`, pushed → Cloudflare auto-deployed (~5–7 min); live-verified gyutron.com serves the explorer, no feat-bar, the auto-hide script, and 84%-width CSS. ⚠️ **Next agent:** `npm run verify:all` does NOT build — it verifies the existing `dist`; always run `npm run build` first, then verify, then sync.

> **2026-06-26 (Codex) - Homepage deployment rail purple refinement.** User asked the left `Deployed across` cell to be entirely brand purple and the small squares before each industry tag to also use brand purple. Updated only `.feat-industries__label` and `.feat-tag::before` in `astro/public/home-sections.css` / `public/home-sections.css`: label background now uses `var(--brand-purple, #4b2e83)` with no inset accent shadow, and tag squares use the same brand purple instead of the lighter homepage accent. Synced only `public/home-sections.css` and the three homepage deploy files (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with the updated CSS cache key. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains report-only with existing heuristic suspects); local `astro preview` Browser QA on `/#products` confirmed desktop and 390px mobile compute label background as `rgb(75, 46, 131)`, label box-shadow as `none`, all five tag square pseudo-elements as `rgb(75, 46, 131)`, no horizontal overflow, and console warn/error count is 0.

> **2026-06-20 (Codex) - Homepage About media swapped to headquarters building.** User supplied `C:\Users\Administrator\Downloads\GYUTRON大楼.png` and asked the About/company media block to delete the old lower-right photo, place the headquarters building in the large top slot, and move the former large engineering-lab image into the lower-right slot. Added slot-owned assets `public/home-about-headquarters-building.png`, `public/home-about-quality-bench.png`, and `public/home-about-engineering-lab.png` (with ignored local preview copies under `astro/public/`), then updated `astro/src/components/Home.astro` `aboutImages` to use the order building / quality bench / engineering lab. The old lower-right `/nav-company-overview.png` is no longer referenced by the About media block; no `public/shop*` files were touched. Synced only the three homepage deploy files (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) plus the new About assets. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains report-only with existing heuristic suspects); local `astro preview` QA on `/` confirmed the About media DOM order is `/home-about-headquarters-building.png`, `/home-about-quality-bench.png`, `/home-about-engineering-lab.png`, `/nav-company-overview.png` is absent from `.hx-about__media`, 416px and 1440px checks had no horizontal overflow and console warn/error count was 0; direct preview asset checks returned 200 for all three new About images. Browser screenshot capture again timed out, so rendered QA evidence is DOM/resource/layout based.

> **2026-06-20 (Codex) - Homepage Core capabilities CTA moved under right-side detail copy.** User asked to move the `Talk to an automation engineer` button from below the deployment tags to the blank area under the right detail paragraph and keep everything aligned. Wrapped the paragraph in a new `.section-copy` column in `astro/src/components/Home.astro`, moved the CTA into that column as `.section-copy__cta`, and removed the CTA from `.feat-bar` so the deployment rail is purely tags. Updated `astro/public/home-sections.css` / `public/home-sections.css` so the CTA aligns with the paragraph left edge, uses a controlled `min(100%, 390px)` width on desktop, keeps the same purple CTA treatment, and becomes full-width under the copy on mobile. Synced only `public/home-sections.css` and the three homepage deploy files (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with updated `home-sections.css` cache key. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); local `astro preview` Browser QA on `/#products` confirmed one CTA exists in `.section-copy`, no CTA remains in `.feat-bar`, desktop CTA and paragraph have `leftDelta=0`, desktop gap is 24px, CTA href is `/contact-sales.html`, no horizontal overflow, and console warn/error count is 0; 390px mobile QA confirmed CTA and paragraph `leftDelta=0`, CTA is full-width, text fits, the rail follows below, no horizontal overflow, and console warn/error count is 0. Browser screenshot capture remained flaky, so rendered QA evidence is DOM/computed-style based.

> **2026-06-20 (Codex) - Homepage deployment industry tags restyled as industrial rail.** User said the `Deployed across` application tags felt ugly/cheap and asked to reference industrial-product sites. Kept the same copy/HTML and only restyled `.feat-industries` / `.feat-tag` in `astro/public/home-sections.css` / `public/home-sections.css`: replaced individual raised purple-accent boxes with a lower, single hard-edged rail, dark label block, thin dividers, small purple status squares, tighter uppercase type, and a responsive two-column mobile arrangement. Synced only `public/home-sections.css` and the three homepage deploy files (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with updated `home-sections.css` cache key. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); local `astro preview` Browser QA on `/#products` confirmed the rail computes `42px` desktop height with no tag shadows/radius, tag separators and 5px purple status squares render, desktop has no horizontal overflow and console warn/error count is 0; 390px mobile QA confirmed no horizontal overflow, tags wrap into three rows with the final tag full-width, every tag text fits (`scrollWidth <= clientWidth`), and console warn/error count is 0. Browser screenshot capture was unreliable for this target and local Playwright had no installed Chromium, so visual QA evidence is computed-style/DOM based.

> **2026-06-20 (Codex) - Homepage Data Capture card image replaced + dark filter matched.** User supplied `C:\Users\ADMINI~1\AppData\Local\Temp\codex-clipboard-ecded2e8-c096-4624-8bea-7be3c2e15ff2.png` for the homepage `Rugged Data Capture & Traceability` card. Because the previous `/product-intelligent-hardware.png` is reused across nav/product/hero surfaces, added a slot-owned homepage asset `public/home-data-capture-traceability.png` and pointed only this card at it; copied the same bytes to ignored `astro/public/home-data-capture-traceability.png` for local preview/build serving. Added `compact-image--data` and extended the existing dark industrial `brightness(.78) saturate(.9) contrast(1.06)` + purple `multiply` overlay rules in `astro/public/home-sections.css` / `public/home-sections.css` so the Data Capture card matches the other two Core capabilities images. Synced only `public/home-sections.css` and the three homepage deploy files (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with updated `home-sections.css` cache key. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); local `astro preview` Browser QA on `/#products` confirmed `/home-data-capture-traceability.png` loads at natural size `1536x1024`, computes `brightness(0.78) saturate(0.9) contrast(1.06)`, its overlay computes `mix-blend-mode: multiply`, desktop and 375px mobile have no horizontal overflow, console warn/error count is 0, and Browser screenshots captured the updated card.

> **2026-06-19 (Codex) - Homepage Smart Cameras card image darkened to match Robot Vision card.** User pointed out the right-top `Smart Cameras & Vision Platform` image still looked untreated and too bright compared with the large Robot Vision image. Kept the existing `compact-image--vision` targeting but replaced the previous brightening treatment with `filter: brightness(.78) saturate(.9) contrast(1.06)` and a dark purple `multiply` overlay in `astro/public/home-sections.css` / `public/home-sections.css`, so the card keeps an industrial filtered finish closer to the left feature image. Synced only `public/home-sections.css` and the three homepage deploy files (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with `home-sections.css?v=fc9a5a0f`. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); local `astro preview` Browser DOM/computed-style QA on `/#products` confirmed `/home-smart-camera-platform-line.png` loads at natural size `1447x1087`, Smart Cameras computes `brightness(0.78) saturate(0.9) contrast(1.06)`, its overlay computes `mix-blend-mode: multiply` with dark purple gradients, the left Robot Vision image still computes its legacy dark gradient, no horizontal overflow, and console warn/error count is 0. Browser `Page.captureScreenshot` still timed out, so rendered QA evidence is DOM/computed-style based.

> **2026-06-19 (Codex) - Homepage Smart Cameras image replaced + product filters restored.** User supplied `C:\Users\ADMINI~1\AppData\Local\Temp\codex-clipboard-b14172c1-e289-4462-89aa-9e7bdf9ec023.png` for the homepage `Smart Cameras & Vision Platform` card and asked to replace the site asset in the existing naming/format while restoring the three Core capabilities image filter/mask treatment exactly as before. Replaced tracked `public/home-smart-camera-platform-line.png` with the supplied PNG, and copied the same bytes to ignored local preview source `astro/public/home-smart-camera-platform-line.png` so Astro preview/build can serve the same image without committing the duplicate ignored source copy. Restored `compact-image compact-image--vision` in `astro/src/components/Home.astro`, removed the product-section pseudo-element suppression from `astro/public/home-sections.css` / `public/home-sections.css`, and restored the Smart Cameras-specific `brightness(1.14) saturate(1.04) contrast(1.03)` plus top `screen` overlay; the legacy global dark gradient `::after` is therefore back on the Robot Vision and Data Capture image containers. Synced only `public/home-sections.css` and the three homepage deploy files (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with `home-sections.css?v=dbe313b0`. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); local `astro preview` Browser DOM/computed-style QA on `/#products` confirmed `/home-smart-camera-platform-line.png` loads at natural size `1447x1087`, Smart Cameras computes the restored filter and `screen` overlay, Robot/Data image containers compute the legacy dark gradient overlay, there is no horizontal overflow, and console warn/error count is 0. Browser `Page.captureScreenshot` still timed out, and viewport override still reported the default desktop width, so visual QA evidence is DOM/computed-style based.

> **2026-06-19 (Codex) - Homepage Core capabilities product images render unfiltered.** User changed direction and asked the three homepage Core capabilities images to drop all filter treatment and show the original images directly. Removed the Smart Cameras-only `compact-image--vision` wrapper class from `astro/src/components/Home.astro`, deleted its scoped `brightness(...)` + `screen` overlay rule, and added a `section-products` override in `astro/public/home-sections.css` / `public/home-sections.css` so the three product image nodes compute `filter: none` and their global legacy container `::after` dark gradient computes `content: none` / `background: none`. Preserved the existing card layout and hover transform. Synced only `public/home-sections.css` and the three homepage deploy files (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with `home-sections.css?v=896ccbb2`. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); local `astro preview` Browser DOM/computed-style QA on `/#products` confirmed all three images (`/product-vision-cell.png`, `/home-smart-camera-platform-line.png`, `/product-intelligent-hardware.png`) load, compute `filter: none`, have no container `::after` background/content, no old `.compact-image--vision` class remains, no horizontal overflow, and console warn/error count is 0. Browser `Page.captureScreenshot` still timed out, and the Browser viewport override still reported 1280px for mobile, so rendered QA evidence is DOM/computed-style based.

> **2026-06-19 (Codex) - Homepage Smart Cameras image brightness lifted.** User said the homepage Smart Cameras & Vision Platform card image felt too dark and asked to keep the existing filtered/industrial treatment while restoring more brightness, especially in the upper half. Scoped the card image wrapper in `astro/src/components/Home.astro` with `compact-image--vision` and added a targeted rule in `astro/public/home-sections.css` / `public/home-sections.css`: `brightness(1.14) saturate(1.04) contrast(1.03)` plus a very light top-half `screen` gradient overlay. This leaves other homepage product/resource images unchanged, preserves the card hover structure, and updates only the three homepage deploy files (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with `home-sections.css?v=dbe313b0`. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); local `astro preview` Browser DOM/computed-style QA on `/#products` confirmed the target image uses `/home-smart-camera-platform-line.png`, computed `filter` is `brightness(1.14) saturate(1.04) contrast(1.03)`, the overlay is a `screen` top gradient, no framework overlay text, no horizontal overflow at the active desktop viewport, and console warn/error count is 0. Browser `Page.captureScreenshot` still timed out, and the Browser viewport override kept reporting 1280px for mobile, so this visual QA is DOM/computed-style based for the rendered page rather than screenshot-based.

> **2026-06-19 (Codex) - Corrected Products menu Machine Vision image to the true previous asset.** User pointed out the Products → Machine Vision Systems submenu image was still the wrong black horizontal scanner image. The earlier "restore" used the `d6ab57f` version, but the true pre-change menu image was the original `8f90cfa` blob: a front-facing machine-vision camera/lens over a metal-parts conveyor. Added it as a menu-owned, single-use asset `public/product-menu-machine-vision-systems.png` (hash/blob `633cda21ae7faf8559ae2ca8f46ddfc0b7ed6ad9`, matching `8f90cfa:public/product-smart-camera-detail.png`) and updated `astro/src/data/header-navigation.ts` so only the Products Machine Vision submenu uses it. The homepage Smart Cameras card still uses `public/home-smart-camera-platform-line.png`; no image slot shares this menu asset. Synced the header change across rendered `public/**/*.html` because the header is rendered on every page. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS; Browser DOM QA on local `astro preview` confirmed the Machine Vision submenu computed `--submenu-image` is `/product-menu-machine-vision-systems.png`, `/product-smart-camera-detail.png` is no longer in the header HTML, desktop page has no horizontal overflow and no console warn/error; local HTTP checks returned 200 for `/product-menu-machine-vision-systems.png` and `/home-smart-camera-platform-line.png`.

> **2026-06-19 (Codex) - Smart camera image ownership split + single-use image rule.** The Products mega-menu Machine Vision panel unexpectedly changed because the previous task replaced the shared `public/product-smart-camera-detail.png` asset in place; that file was used by both the homepage Smart Cameras & Vision Platform card and the Products menu panel. Restored `public/product-smart-camera-detail.png` to the pre-replacement version from `d6ab57f35b54f2732de8eb6db655c0e9259bd97d` (hash `7a461eabdee143ac2a393378375725ee3abb5c8e`) so the menu gets its previous image back. Added a homepage-only asset, `public/home-smart-camera-platform-line.png`, for the user-supplied black scanner/conveyor image and updated only `Home.astro` + deployed homepage HTML to reference it. Also codified the new rule in `HANDOFF.md`, `docs/CONTENT_GUIDE.md`, and `docs/SAFETY_CHECKLIST.md`: content/marketing/product/navigation images are slot-owned and single-use; create a separately named file for each placement, with only baseline UI assets (logo/favicon/payment marks/social image/icons) allowed to be shared. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); local `astro preview` Browser QA PASS on `/` at desktop and 390px mobile: homepage Smart Cameras card uses `/home-smart-camera-platform-line.png`, Products Machine Vision submenu keeps `/product-smart-camera-detail.png`, both assets return 200, desktop/mobile have no horizontal overflow, and console warn/error count is 0. The in-app browser's synthetic hover did not visually open the desktop mega-menu, so the submenu image check is DOM/computed-style based; homepage card rendering was screenshot-verified.

> **2026-06-19 (Codex) - Homepage machine vision card image replaced.** User supplied a new machine-vision line image (`C:\Users\Administrator\Downloads\ChatGPT Image 2026年6月19日 14_58_24.png`) and asked to replace the homepage Smart Cameras & Vision Platform image in-place, preserving the existing asset name/format. Replaced the tracked deployed asset `public/product-smart-camera-detail.png` with the new PNG; also copied the same bytes to local preview source `astro/public/product-smart-camera-detail.png`, but that path is intentionally ignored by `astro/.gitignore` as a duplicate static-media copy, so it is not committed. No Astro/CSS/layout code changed. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); local `astro preview` PASS with Browser QA on `/` at 1440x900 and 390x844: target image currentSrc is `/product-smart-camera-detail.png`, natural size is 1447x1087, Smart Cameras card renders the new image visibly in desktop/mobile, no horizontal overflow, and no console warnings/errors. Observed an existing unrelated image placeholder on a neighboring card while scrolling; not caused by this replacement and not included in this scoped change.

> **2026-06-16 (Codex) - Homepage proof stats replaced with honest portfolio metrics.** User asked to revise the dark homepage proof/stat strip: remove customer count because GYUTRON currently has no customers to claim, judge whether the `ISO / Quality-managed production` metric is useful, remove the generic `30d Return and replacement window`, and preserve the original style/motion. After checking peer industrial automation sites (KEYENCE/Cognex/Zebra/SICK), the stronger and safer pattern is portfolio breadth + capability coverage, not unverifiable customers/certifications/return promises. Updated the four stats in `astro/src/components/Home.astro` to: `4 Integrated product lines`, `18 Catalog categories` (real product-category pages, excluding the three zero-product redirect stubs), `90+ Industrial product models` (93 local product models, rounded down for marketing display), and `3 Sales languages`. Updated en/de/ja labels in `astro/src/i18n/{en,de,ja}.json`. Also removed the remaining `ISO-managed production` sentence from the homepage About value copy and replaced it with documented checks / repeatable specifications / application-level validation, avoiding an unverified certification implication. Deployed only the three homepage HTML files (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) from the current Astro build; CSS files were not changed, but the homepage HTML now carries build-current CSS cache keys so `dist` and `public` stay equivalent under the strict header gate. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); static checks confirmed the old stat strings are gone from active homepage source/deploy files except unrelated `timeline.30days` form copy; Browser QA via local `astro preview` PASS at 1440x900 and 390x844 on `/`: proof stats render as `4 / 18 / 90+ / 3`, counter animation reaches the final `90+`, desktop grid remains 4 columns, mobile grid remains 2 columns, no horizontal overflow, no console warnings/errors. Screenshots captured successfully. Local preview still shows known About-section image gaps because some already-deployed image assets exist in `public/` but not `astro/public/`; not caused by this change and live public assets remain present.

> **2026-06-16 (Codex) - Product cards: remove card-level Contact Sales + square-rounded tags.** User asked to remove the `Contact Sales` button under all main-site product cards and make tags like `2D inspection` rounded-square instead of pill-shaped. Updated shared `ProductPage.astro` to remove `.product-actions` from every product card across en/de/ja product category pages; cleaned the now-unused `.product-actions` / `.product-action-*` CSS; changed `.product-tags span` from a 999px pill to a 6px rounded rectangle with a subtle purple border. Scope stayed on the main site only: `astro/src/components/ProductPage.astro`, `astro/public/product-page.css`, deployed `public/product-page.css`, and the 18 product category pages across en/de/ja (54 HTML files) with `product-page.css?v=afc84439`. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); static grep confirmed no `.product-actions` / `.product-action-*` remain in the deployed product pages; Browser DOM/computed-style QA via local `astro preview` PASS at 1440x900 and 390x844 on `/area-scan-cameras.html`: product card `Contact Sales` links = 0, `.product-tags span` `borderRadius=6px`, product grid remains 3 columns desktop / 2 columns mobile, no horizontal overflow, no console warnings/errors. Browser screenshot capture timed out twice again, so visual QA evidence is DOM/computed-style based.

> **2026-06-16 (Codex) - Homepage Core capabilities right-copy aligned to title.** User asked the right-side intro copy to align with the left large title. Adjusted only `body.home .section-products .section-head p` desktop margin from 32px to 40px so the paragraph top aligns with the `h2` top while leaving the mobile stacked layout unchanged. Scope stayed narrow: `astro/public/home-sections.css`, deployed `public/home-sections.css`, and the three homepage HTML files only (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with `home-sections.css?v=1e554dbb`. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); Browser DOM/computed-style QA via local `astro preview` PASS at 2048x900 and 390x844: desktop right copy top aligns with H2 top (`pTopMinusH2Top=-0.3px`), mobile remains stacked (`pTopMinusH2Bottom=28px`) with no horizontal overflow, and console error/warn count 0.

> **2026-06-16 (Codex) - Homepage Core capabilities right-copy frame removed.** User asked to remove the visible box/frame around the right-side "Three capability areas..." intro copy. Kept the improved top alignment and text styling, but removed the note treatment: no top rule, no left rule, no gradient background, no extra padding. Scope stayed narrow: `astro/public/home-sections.css`, deployed `public/home-sections.css`, and the three homepage HTML files only (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with `home-sections.css?v=809116dc`. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); Browser DOM/computed-style QA via local `astro preview` PASS after cache-busted reload at 2048x900 and 390x844: intro copy `borderTopWidth=0px`, `borderLeftWidth=0px`, `backgroundImage=none`, `paddingTop/Left=0px`, no horizontal overflow, and console error/warn count 0. Browser screenshot capture timed out twice again, so visual QA evidence for this tiny tweak is DOM/computed-style based.

> **2026-06-16 (Codex) - Homepage Core capabilities CTA color + right-copy alignment.** Follow-up on the homepage `section-products` visual pass: matched the "Talk to an automation engineer" CTA to the header Contact Sales button by using `--brand-purple #4b2e83` and the same hover color/shadow behavior, then changed the right-side "Three capability areas..." copy from bottom-aligned paragraph text into a compact technical note with top/left rule treatment. This removes the large blank area above that copy while keeping the section hard-edged/industrial. Scope stayed narrow: `astro/public/home-sections.css`, deployed `public/home-sections.css`, and the three homepage HTML files only (`public/index.html`, `public/de/index.html`, `public/ja/index.html`) with `home-sections.css?v=3313b244`. Did not touch `public/shop*`. **Validation:** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS; `npm run verify:all` PASS (i18n remains existing report-only); Browser QA via local `astro preview` PASS at 2048x900 and 390x844: CTA computed background matches header (`rgb(75, 46, 131)`), no horizontal overflow, desktop copy top is aligned near the title first line, and mobile layout remains single-column with two-column tags.

> **2026-06-16 (Codex) — 首页 Core capabilities 间距压缩 + 部署行业标签工业化.** 针对用户截图反馈，给首页能力区 `<section id="products">` 增加 `section-products` 作用域（`astro/src/components/Home.astro`），只压缩该段顶部留白与标题到标签的间距，不影响全站 `.section`。`astro/public/home-sections.css` 中把 `Deployed across` 标签组从浅紫色 chip 改为硬边工业信息栏：深色 label + 白灰金属铭牌式标签 + 左侧内嵌紫色识别线，桌面宽屏 CTA 与标签同排，移动端保持两列标签与全宽 CTA。**部署同步范围刻意很小**：只同步 `public/home-sections.css` + 三语首页 `public/index.html`, `public/de/index.html`, `public/ja/index.html`（更新 `home-sections.css?v=8cfcab91`），未触碰 `public/shop*`。**验证：** `PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAADh5yZZyBs-zTw3Y npm run build` PASS；`npm run verify:all` PASS（header/sitemap/routes/seo/a11y-lite hard gates 绿；`verify:i18n` 仍为既有 report-only 残留）；本地 `astro preview` + Browser DOM QA：2048×900 宽屏 `feat-bar` 高 46px、无横向溢出、CTA 右侧同排；390×844 移动端 `scrollWidth=390`、无横向溢出、标签两列/奇数项全宽。⚠️ Browser 插件的 `Page.captureScreenshot` 连续超时，且本机无可用 Chrome/Edge、未下载 Playwright 浏览器依赖；本次视觉 QA 以 DOM/样式测量 + 构建验证为准。既有行尾/缓存戳烂账仍未根治，留给单独整站 LF 归一化任务。

> **2026-06-15 (Claude) — 移动端产品页上线 + 本地源码收敛 + 行尾烂账发现.** `ProductPage.astro` 的 CTA 改为 full/short 双 `<span>`（移动端短标新 key `pp.card.ctaShort` = Quote/Angebot/見積），`product-page.css` 移动端 hero 压缩 / 分类横向滑动 / 产品两列 / 短 CTA 切换。**外科式同步**：只把 **54 个产品分类页(18 类 × en/de/ja) + product-page.css** 同步进 `public/`（其余页未动），`npm run verify:all` 全绿（header/sitemap/routes/seo/a11y-lite PASS；i18n report-only 既有残留）。⚠️ **行尾烂账（待根治，单独任务）**：仓库 CSS 的 git blob 是 **CRLF**，但线上缓存戳 `?v=` 是**混合**哈希——`nav-chrome`/`chat-widget` 当年用 LF 算、`mobile-navigation`/`contact-page` 用 CRLF 算（历史构建工作区行尾不一致所致）。`mobile-navigation.css` 全局加载 → 任何干净重建都会让它 `?v=` 变 → 牵动整站 124 页 HTML（**纯缓存戳 churn、无功能影响**，`?v=` 仅浏览器缓存键、服务器忽略）。本次产品页用全 LF 哈希自洽部署，未碰其余页。**要彻底消除**：加 `.gitattributes`（`* text=auto eol=lf` + 图片 binary）→ `git add --renormalize .` 把 CSS 统一为 LF blob → 整站重构建重部署一次（124 页缓存戳变更）。⚠️ 依赖用 **npm**（本仓连 `package-lock.json` 都不提交）；pnpm 仅本地装依赖应急用，`pnpm-lock.yaml`/`pnpm-workspace.yaml` 已加入 `.gitignore`、**绝不提交**。本地权威路径见 §1（已修正为 `D:\AI PRODUT\GYUTRON web\website\gyutron-website-repo`）。

> **2026-06-10 (Claude) — TURNSTILE LIVE + Phase-4 shop behavior beacon.** **Turnstile evidence (P0):** site key `0x4AAAAAADh5yZZyBs-zTw3Y` baked at build (`ad01433`, widget verified in live HTML en/de/ja on all 4 forms), boss set `TURNSTILE_SECRET_KEY` → tokenless POSTs to /api/rfq + /api/contact now **400 "Anti-spam verification failed"** (live-tested); human-pass test = boss browser submission (pending confirmation). Rollback: delete the secret → graceful skip. **Phase-4 (P2) shop BEHAVIOR events** (NOT an order connector): Worker injects `/shop-analytics.js` into shop.gyutron.com HTML via HTMLRewriter (zero edits to generated shop files); the script is strictly minimal — product.viewed (product.html?sku=) + cart.added (Storage.setItem wrap diffing the localStorage cart) → `POST /api/shop-event` (both hosts; whitelist + rate-limit + NO ip/session/PII stored) → events table with **source=gyutron-shop** → Data API → agent normalizes into `cart_events`. emitEvent now accepts a source override. Boss ran `scripts/activate-backend.ps1`: **D1 `gyutron_db` (d79a8073…) + RATE_LIMIT KV bound and COMMITTED (`91b1bb0`)**; secrets DATA_API_KEY / ADMIN_PASSWORD / IP_HASH_SALT set. ⚠️ **R2 still commented — the account has NOT enabled R2** (API code 10042): enable R2 in the Cloudflare dashboard → `npx wrangler r2 bucket create gyutron-assets` → uncomment `[[r2_buckets]]` → commit+push. **Full chain verified live 2026-06-10:** 4 test submissions (LEAD-20260610-EKK369 / RFQ-…-MDPJNT / SUP-…-3WZVXJ / DL-…-WAZWP3, status=new, left visible for /admin review) → D1 rows + 4 events → `/api/v1/*` (Bearer) → Agent-Workspace `gyutron_website` connector synced 8/8 → bilingual Website Leads Summary generated from real rows. Agent backend reads `GYUTRON_WEBSITE_API_KEY` from the user env (`setx`, so only NEW processes see it). Still TODO: Turnstile widget (build-time site key, docs §5), R2 enablement + real datasheet uploads (then flip manifest access_levels), boss marks the 4 test rows closed/spam in `/admin`.
> **2026-06-10 (Claude) — Phase-2: form pages + Turnstile + resource-center MVP (P1–P3, P5).** Built on the Phase-1 backend (entry below). **(P2) Three NEW form pages ×3 locales** (en/de/ja, 132 pages total now): `/request-quote.html` (RFQ → POST /api/rfq; product-category/industry/timeline selects, URL-param prefill `?productCategory=<slug>`), `/support/contact.html` (→ POST /api/support; issue-type enum select), `/resources/download-request.html` (→ POST /api/download-request; document select fed by the resource-center manifest + "Other" free-text toggle). Components mirror `ContactSales.astro` (contact-page.css, info-panel+form-panel, inline STATUS maps, honeypot `website`, sourcePage/locale/utm collected client-side in `lib/forms/meta.ts`). Business layer: `lib/forms/{rfq,support-request,download-request}.ts` + `ENDPOINTS` additions; types in `types/inquiry.ts`. **Entry points:** product-page cta-band now has a second `.button-outline` "Request a Quote" (purple-on-white override in product-page.css; prefills the category), SolutionPage CTA got the same secondary button, support pages (en/de/ja) got a 4th "Support request form" channel card, top-nav repoints (Get Help→`/support/contact.html` ×2; Resources: Specification Request→`/request-quote.html`, Application Notes + Compliance Documents→`/resources/download-request.html`), search index +3 entries/locale. **63 new i18n keys** (`rfq.* supc.* dlr.* fx.* seo.*`) with REAL de/ja. Pages registered in `data/pages.ts` (sitemap 41 paths ×3). **(P3) Turnstile is wired but DORMANT:** all 4 forms render the widget ONLY when **build-time** `PUBLIC_TURNSTILE_SITE_KEY` (astro/.env → `src/config/turnstile.ts`) is set — empty key = no widget, no script, unblocked submits (verified in DOM). Worker verifies on all 4 handlers (contact-handler now calls verifyTurnstile too) but SKIPS while the `TURNSTILE_SECRET_KEY` secret is unset. ⚠️ ROLLOUT ORDER: site key → rebuild → push → THEN secret (docs/cloudflare-deployment.md §5). **(P5) Resource center MVP:** manifest = `astro/src/data/downloads.json` (single source for the form select AND the worker; 7 seed entries, ALL `manual_review` on purpose — flip to gated/public only after real files are uploaded to R2 `gyutron-assets`). Worker `GET /api/download/:id` (src/api/downloads.mjs): public→stream from R2, gated→15-min HMAC token issued by the form response (`download.url`), manual_review→403; degrades without R2/secret. forms.mjs sets `access_type` from the manifest (server-side policy). **(P1) `scripts/activate-backend.ps1` rewritten:** fixed PS5.1 `2>&1`+EAP=Stop kill (proxy warnings on stderr), useless whoami exit-code check, d1-create output regex; now ALSO creates R2 + KV and patches all three bindings. ⚠️ After the boss runs it, the patched `wrangler.toml` (real ids, NOT secrets) MUST be committed+pushed or the next push deactivates the backend. **Verified:** build 132p, verify:all GREEN (header gate re-baselined via dist→public sync, 135 files, shop untouched), i18n-gaps clean for new namespaces (supc "Support" de = intentional loanword), i18n-audit OK, smoke 20/20, wrangler dry-run OK, in-browser desktop+mobile (incl. prefill, submit pipeline, "other" toggle, outline-button contrast, no-widget assertion). **NEXT:** P4 Agent-Workspace connector (agent repo) + boss activation + full-chain acceptance. A backend was added to the existing Worker WITHOUT touching the static site, i18n, SEO, or the shop. **What landed:** (1) **D1 schema** `migrations/0001_init.sql` — `leads / rfqs / support_requests / download_requests / events / api_keys` (no `tenant_id`; one DB+Worker per customer). (2) **Reusable, customer-agnostic core** `src/platform/*` (config identity, response envelopes, public_id, validation, `schemas.mjs` = single source of truth for form fields + status vocab + column allow-lists + Data-API projections, CSV, injection-safe D1 repository, events, auth, admin session, Turnstile, rate-limit). (3) **Form APIs** `POST /api/{rfq,support,download-request}` in `src/api/forms.mjs`; **`src/contact-handler.mjs` now ALSO persists to D1 + emits an event** (Resend email kept; success if persisted OR emailed). (4) **Read-only Data API** `GET /api/v1/*` (`health` public; `metadata` + 5 resources + `products`/`categories` behind Bearer/X-API-Key) in `src/api/{data,products}.mjs` — for the **Agent Workspace** to consume (it reads the API, never the DB). (5) **Internal admin** `/admin/*` (`src/api/admin.mjs`) — single-admin password, list/detail/status/note/spam/delete/CSV, server-rendered, noindex. (6) **Routing**: `src/worker.mjs` dispatches `/api/*` + `/admin/*` on the brand host only; shop block + `ASSETS` fallthrough are byte-identical. **GRACEFUL DEGRADATION (critical):** with no `DB`/`R2`/`RATE_LIMIT`/`TURNSTILE_SECRET_KEY`/`DATA_API_KEY`/`ADMIN_PASSWORD` the new endpoints self-disable (503/401/skip) and the static site + contact email keep working — which is why the D1/R2/KV bindings are **commented** in `wrangler.toml` (an active placeholder id fails deploy). **To activate:** `wrangler login` → create D1/R2/KV → uncomment the matching binding + paste the real id → `wrangler secret put …` → `wrangler d1 migrations apply` → deploy. Full steps in **`docs/cloudflare-deployment.md`**; architecture in **`docs/backend-architecture.md`**; API spec in **`docs/data-api-contract.md`**; scope in **`docs/phase-roadmap.md`**. **Verified:** `node scripts/smoke-platform.mjs` (17 pass), `wrangler deploy --dry-run` (bundles, 65 KiB gzip), `astro build` (unchanged). **5-lens adversarial review** found no critical/high; fixed the mediums (Data-API scope enforcement, admin-login rate-limit, products redirect-alias dedup) + lows (contact 502-vs-503 + null-body guard, public /health no longer leaks capabilities). Reviewed against AGENTS.md UTF-8 / commit / deploy protocol. **Do not** uncomment a binding with a placeholder id, and **do not** add Turnstile's secret before the form has the widget (would break the live contact form).

> **2026-06-09 (Claude) — i18n translation architecture + nav/new-content de+ja.** **Rule:** visible content (nav / footer / pages) must have REAL de+ja — NOT English placeholders. New keys may ship en-real / de-ja-placeholder, but a content area is not "done" until translated. **Tooling = `astro/tools/i18n-gaps.py`**: finds keys where `de==en` or `ja==en` (excluding intentionally-English tokens — GYUTRON / GY-* / RFID / SPI / AOI / AXI / SDK / API / EMS / PCB / SMT / units… via its `KEEP_EN` allowlist). `python tools/i18n-gaps.py` = summary by namespace; `--list <prefix…>` = list gaps; `--dump <prefix…>` = emit `{key: en}` to translate. **Process:** dump gaps → translate (keep glossary terms English) → write back ONLY where current value still == en (never clobber real translations) → re-run gaps until clean. This session translated all **`ind.*` (Industries) + `sol.*` (Solutions)** to de+ja via a translation workflow. Residual gaps (`main.*` ~12, `home`, a couple of others) are mostly intentional-English or tiny and can be swept the same way.

> **2026-06-09 (Claude) — top nav cut 6 → 5 items (de-duplicated Customers/Company/Resources).** After a peer scan (Keyence/Cognex/Basler/SICK/OMRON/Zebra/LUCID — none run a "Customers" tab, all merge Support+Resources and demote Company), the header is now **Products · Solutions · Industries · Support · Resources**. **"Customers" and "Company" were removed as top items.** **Support** (new, `fnav.support` label) = owner-facing service + downloads/docs, built by recombining the existing keys: Services & Lifecycle Support (main.152) · Technical Documentation (main.229) · Training & Enablement (main.162) · Get Help (main.247, relabeled from "Support Resources"). **Resources** (main.220, rebuilt) = Knowledge Center (main.221) · Buying Tools (main.237) · Plan Your Project (main.142, relabeled from "Customer Success"). **Company is footer-only now** — its column in `FOOTER_NAV` (navigation.ts) is its home; added Partner Programs (main.172) there so partners aren't lost. Almost pure key-recombination — only main.142 & main.247 were relabeled (en/de/ja). Orphaned-but-harmless keys remain (ex-Company main.183-219, ex-Customers Partner main.174-181). `verify:all` GREEN (navItem=5). **Follow-up same day:** added a **Case Studies** group to Resources (`nav.cases.*` keys, fully translated en/de/ja) → Resources now Knowledge Center · Case Studies · Buying Tools · Plan Your Project; and curated the footer **Company** column to About · Careers · Newsroom · Partner Programs · Contact (dropped Certifications/Downloads — reachable from the Support/Resources nav — to keep the column from outgrowing the others). **Note for later (asked, not done):** the footer **Support** column still mixes real support links with Privacy/Terms — those legal links should move to the bottom copyright/legal row; footer ≠ nav is fine by design, just de-mix legal from Support.

> **2026-06-08 (Claude) — Industries menu rebuilt as a data-driven sector registry.** The top-nav **Industries** mega-menu was redone (with the user) around 4 broad sectors spanning GYUTRON's full range (vision + robotics + AGV/AMR + automation): **Electronics & Semiconductor Manufacturing · EV Battery & New Energy · Logistics & Warehouse Automation · General Manufacturing & Industrial Automation**. New registry **`data/industries.ts`** (`types/industry.ts`): each industry has a `coverage[]` list of the areas it covers (e.g. 3C, PCB/PCBA, SMT, EMS, AGV/AMR, machining…). `data/header-navigation.ts` derives the Industries groups from it via `.map()` (mirrors `solutionGroups`) — **don't re-hardcode it.** Copy lives in the **`ind.*`** i18n namespace (en real; **de/ja = English placeholder**, like `sol.*`; generator `_wire_industries.py`). The flyout reuses `.submenu--solution` but, being the only **compact** one, renders the coverage as **title-only wrapped chips** via a scoped `nav-chrome.css` rule (`MegaSubmenuLink.descKey` is now optional → `MegaMenuLink.astro` renders the desc `<span>` only when present), plus a black **`detailKey`** description paragraph (`.submenu-detail`) under the chips that fills the lower half of the panel. Industry pages don't exist yet → `industry.path` → `/index.html#solutions`; build per-industry pages later, then update `path` (+ add to search/sitemap). **2026-06-09 follow-ups:** (a) the flyout got a black `detailKey` description paragraph under the chips (fills the lower half) — the Industries flyout is absolutely positioned inside a fixed-height panel, so it's capped with `max-height:100% + overflow-y:auto` (and a slightly shorter `::before` banner) so oversized text — a visitor with a large/min font size — scrolls inside the flyout instead of spilling out the panel bottom; (b) **all local CSS links are now content-hash cache-busted** — `Layout.astro` wraps every `pageCss` href + `/nav-chrome.css` in **`lib/cssVersion.ts` `withVersion()`** (build-time SHA1 of the file → `?v=<hash>`), because the CSS had NO cache-buster and a browser holding a stale `nav-chrome.css` rendered the new flyout broken (detail text clipped). The hash updates automatically on every CSS edit — nothing to bump by hand; just rebuild. Also **fixed a stale gate**: `scripts/verify-header-equivalence.mjs` didn't count `submenu--solution` (so `verify:header` had been RED since the Solutions flyout shipped) — regex now includes it; `verify:all` GREEN. `verify:i18n` flags the new `ind.*` English in de/ja (report-only, expected). (Earlier this day the menu had a narrower 4-industry production-line/`stations[]` shape — superseded by this sector model.)

A large UI + architecture overhaul shipped this session. **Everything below is LIVE**; `local == origin` at HEAD **`1e2a24f`** (run `git fetch` and confirm `HEAD == origin/main`, then continue). Codex now owns the task. **Read `docs/MAINTENANCE.md` (task→file index) + `docs/SAFETY_CHECKLIST.md` before editing.**

**What shipped this session (don't redo / don't revert):**
1. **Verification gates + CI.** `npm run verify:all` = build-gated **verify:header / verify:sitemap / verify:routes / verify:seo / verify:a11y-lite** (+ `verify:i18n` & `verify:assets` = report-only). GitHub Actions (`.github/workflows/verify.yml`) runs them on push/PR to main — **it never deploys**. Scripts live in `astro/scripts/*.mjs` (plain Node, no deps).
2. **Engineering layers (mostly additive).** `lib/cms` local facade (delegates to `src/data`), `lib/crm` + `lib/agent` mock interfaces, asset registry `data/assets.ts`, **page registry `data/pages.ts`** (sitemap derives static pages from it). `lib/*` integrations stay **mock** — see FUTURE_INTEGRATIONS.md.
3. **Solutions data model** (`types/solution.ts` + `data/solutions.ts` → `SolutionPage.astro` renders from data).
4. **Homepage rebuilt below the hero** (`Home.astro` + `home-sections.css`, all `body.home`-scoped — `global.css` untouched): industries trust strip → dark stats band (counters) → capabilities (6 **distinct product-family** cards) → OEM/ODM band → industries TabCarousel → platform/why-us → "how we work" process → **About/company** (intro+values+facility imgs) → **Partners/ecosystem** → **Newsroom** → CTA. Motion = scroll-reveal (Apple-style rise+scale, `--rd` stagger) + stat counters + auto-scroll marquee; **only card items carry `[data-reveal]`** (no nested → no flicker); the **CTA/contact band must NOT animate**.
   - **2026-06-07/08 Codex motion pass:** Dark purple full-width bands (`proof-band`, `hx-oem`, `hx-partners`) no longer use whole-section opacity reveal, which avoids purple-background flicker. Partners/ecosystem changed from a static grid to an auto-sliding marquee wall that still uses honest standards text tiles from `data/partners.ts`; do **not** add fabricated customer/partner logos. Real logos can be added later via `PARTNERS[].logo`. A later `hx-scroll-story` / "System layer" experiment was removed on 2026-06-08 because it duplicated nearby platform/process content and created spacing risk; **do not restore it unless the user explicitly asks.**
5. **News system.** `/news` index + `/news/<slug>` article pages (en/de/ja) from `data/news.ts` (`NewsIndex.astro` / `NewsArticle.astro`); homepage Newsroom + search link to articles; registered in `data/pages.ts` → sitemap (now 93 URLs = 31 paths × 3). Seed posts are factual — replace with real ones.
6. **Search cards.** Product / solution / news results render as image cards (`nav-search.js` `hitHtml` + `searchIndex.ts` records gain `i`/`c`); support/pages stay text rows. Header markup unchanged (cards rendered via JS).
7. **Content & i18n.** Fixed residual English in `products.{de,ja}.js`; de-duplicated overlapping homepage copy (Products / Solutions / Platform / About) + the 6 solution cards (each now a distinct product family). **Brand color rule below.**

**NON-NEGOTIABLE RULES (new this session + reaffirmed):**
- 🟣 **PURPLE-ONLY.** Buttons/interactive controls may use only `--button-purple-deep #4b2e83` and `--button-purple-light #efe8ff`; edit both centrally in `astro/public/brand-tokens.css`, never add a third button purple. Non-interactive accents retain the legacy `--purple-*` tokens. **NEVER green/teal/cyan** (the old `#00c2a8`/`#00d2be`/`#18b6c9` were removed). Functional red (errors) + amber (`--warning`) may stay. See §2.
- 🧱 **Hard-edged industrial.** `border-radius: 0`; heavy + tight headings; brand text uppercase. Reference: thinklucid/onlogic. All motion `transform`/`opacity` only + respects `prefers-reduced-motion`.
- 🚫 **HONESTY — NEVER fabricate** stats, claims, client counts, founding dates, specs, or partner logos. Only true, verifiable GYUTRON facts. (A prior AI draft invented "since 2010 / 200+ clients / 18-month lead time / managed fleet" — all rejected. Don't reintroduce them.)
- 🖼️ **IMAGE SINGLE-USE RULE (reaffirmed 2026-06-19).** Every content/marketing/product/navigation image slot must have its own purpose-named asset file. Do **not** reuse one content image in two places (homepage card + menu panel, product-page hero + nav panel, SKU + category hero, etc.). If two slots need a similar visual, create a separate file for the second slot and wire only that slot to it. Baseline UI assets such as the logo, favicon, payment marks, social/share image, and icon libraries are the only shared-asset exceptions.
- 🌐 **i18n.** Every visible string needs en+de+ja or the build throws (`t()` gate). Never translate model names (`GY-*`). Category fields in `products.{de,ja}.js` are hand-translated (verify:i18n only scans rendered pages). Same-page language switch.
- 📦 **Deploy = committed `public/`.** After a change: `npm run build`, then use root `npm run deploy:diff` and sync ONLY the intended changed `astro/dist/*` into `public/`; **never bulk-copy dist→public, never touch `public/shop*`**. `dist/` is gitignored; root and `astro/` lockfiles are committed and CI uses `npm ci`.
- 🧩 **Header DOM is a byte-contract** → run `npm run verify:header` after ANY header/nav change. Don't revert data-driven modules to hardcoding.
- ✅ **Per change:** `npm run build` + `npm run verify:all`; commit per change with **specific paths** (not blind `git add -A`); before commit/push re-check no other agent is mid-push and `HEAD == origin/main`.

**STALE rules deeper in `AGENTS.md` — IGNORE where they conflict:** the "colored-bars hero" rule (hero is 3 layouts, no bars); the `locales/` + `npm run i18n:build` / `i18n:sync` / `tools/generate_localized_site.py` generator (NEVER run — it CLOBBERS the Astro site); "de is a homepage-only sample" (all pages are Astro-localized en/de/ja); the homepage Solutions-card taxonomy (the 6 homepage cards were re-scoped to distinct product families 2026-06-07 — the header Solutions mega-menu in `data/header-navigation.ts` is the nav taxonomy source).

**Remaining TODO (pick up here):**
- Replace the 3 **seed Newsroom posts** in `data/news.ts` with real posts (set `body`, `image`, keep `href: /news/<slug>.html`).
- Add real **partner/customer logos** in `data/partners.ts` (`logo` field) only after the relationship is true/approved — currently honest interface-standard text tiles in the homepage sliding wall (no fabricated 3rd-party logos).
- Add a footer/header **"News" nav link** (deferred — Footer renders on every page, so it re-syncs all pages; news is reachable via homepage CTA + search + sitemap).
- Optional **industrial webfont** (a condensed grotesk) — needs a self-hosted font file or a CDN decision (conflicts with the self-contained/perf convention); CSS heading-hardening already applied.
- `.nav-trigger` **`aria-expanded`** (a11y) — high blast radius (all-page header + the per-page nav scripts + `mobile-navigation.js`); see ACCESSIBILITY.md.
- **CSS dedup** across the per-page CSS files; extend the global heading-hardening to non-homepage pages (the global heading rule only loads on the homepage today).

---

## 0. TL;DR — the 5 things that BREAK the site if you get them wrong
1. **The site is now ASTRO** (everything lives in the **`astro/`** subdir). The old root-level `*.html` pages + the Python generator are DEAD/legacy.
2. **NEVER run the legacy generator** — `npm run i18n:build`, `npm run i18n:sync`, or `tools/generate_localized_site.py`. It regenerates legacy pages into `public/` and **CLOBBERS the Astro site**. *(This contradicts old AGENTS.md lines 17–18 — ignore those.)*
3. **Deploy = build Astro → copy changed output into `public/` → commit → push.** Cloudflare serves the committed `public/`. See §3.
4. **shop.gyutron.com is OUT OF SCOPE.** Never touch `public/shop`, `public/de/shop`, `public/ja/shop`, or shop i18n keys.
5. **`t(locale,key)` THROWS on a missing key** (intentional build gate). Any new visible text needs **en + de + ja** or the build fails.
6. **Write de/ja TEXT as UTF-8.** Never write Japanese/German via a Python process without `PYTHONUTF8=1` / `PYTHONIOENCODING=utf-8` — it silently corrupts the characters to `?` (mojibake). *(This exact bug hit the new 900-series products' Japanese `type`/`summary` in `products.ja.js`.)* Edit the json/data files directly as UTF-8; after any de/ja data edit, `grep -nP '\?{4,}'` the file — it must be empty.
7. **Product data must be FULLY localized; run the audit.** Every product's `type`/`summary` and every category's eyebrow/title/navLabel/panelText/sectionIntro need de+ja translations (this was a systemic gap — ~60 products + many category fields shipped English). **Run `python tools/i18n-audit.py`** after any `products.*.js` change (exit 0 = clean; catches untranslated / partial-English / mojibake / renamed-model-name). **NEVER translate a product model NAME** — keep `GY-CR720 Conveyor` etc. identical in all locales (and matching the `getProductsByName` refs). `panelMetric` is legacy product-count data and is no longer rendered; do not add visible SKU/model counts to product hero panels because they become stale whenever products are added.
8. **Dual-agent sync + long-term architecture.** Claude AND Codex both develop this repo — `git fetch` then **READ this `HANDOFF.md` before every task**, and **UPDATE it after every task** (see §4). On every change follow the **long-term architecture principles (§11)** — componentize, data-drive, static/SEO/perf/i18n-ready, industrial visual, don't over-engineer.

---

## 1. What / where
- gyutron.com main site, rewritten in **Astro 5** (`output:'static'`, `build.format:'preserve'` so URLs byte-match the legacy site). 21 pages × 3 locales (en `/`, de `/de/`, ja `/ja/`) = **63 pages**. LIVE.
- GitHub **hc17604/gyutron-website** (public). Local working copy (唯一权威路径，2026-06-15 收敛后): `D:\AI PRODUT\GYUTRON web\website\gyutron-website-repo`. Astro project = `astro/`. *(旧的 `D:\Codex\workspaces\2026-05-17\…\gyutron-website-repo` 等重复克隆已删。)*

## 2. Design rule (hard requirement, all gyutron.com work)
**Industrial / rugged / hard-edged — NOT a soft "software-company" look.** (The lucid.co floating-cards style was rejected.) Reference: **thinklucid.com** — dark, product-forward, hard edges (border-radius 0), uppercase technical type, real imagery, square page dots. Use GYUTRON's own copy/images + **brand purple**: `--purple-500 #8a63d2` for accents on dark (the true `--brand-purple #4b2e83` is too dark to read on near-black). Keep GYUTRON brand text uppercase in visible copy.
- **⭐ COLOR RULE (hard; updated by user 2026-08-07): PURPLE-ONLY.** Buttons and interactive controls use exactly two purple colors: deep `--button-purple-deep #4b2e83` for filled/active controls and foregrounds on pale controls, and light `--button-purple-light #efe8ff` for pale secondary/hover surfaces. Their single source is `astro/public/brand-tokens.css`; future button recoloring changes only those declarations, and new component CSS must not introduce another purple literal or legacy `--purple-*` token for a control state. Non-interactive brand accents may continue to use `--signal` / `--hero-accent` / `--hx-accent` / `--purple-*`. **NEVER use green / teal / cyan** as an accent. Functional **red** (errors) and **amber** (`--warning`) may stay.

## 3. Deploy procedure (EVERY change)
1. Edit `astro/src/**` (components/pages/data/i18n) or `astro/public/**` (static CSS/assets).
2. **`cd astro && npx astro build`** → builds 63 pages. A missing i18n key throws here = good gate.
3. **Sync changed build output into `public/`** (only `public/` deploys; never touch shop subtrees):
   - `cp astro/dist/index.html public/index.html`
   - `cp astro/dist/de/index.html public/de/index.html`
   - `cp astro/dist/ja/index.html public/ja/index.html`
   - plus any changed `astro/dist/<file>.css` / `_astro/<hashed>` → same relative path in `public/`.
4. Guard (§4), then commit `astro/` + `public/` and push to `main` → **Cloudflare auto-deploys (~1–2 min, no build step on Cloudflare)**.
- Cloudflare Worker: `wrangler.toml` → main=`src/worker.mjs`, `[assets] directory="./public"`, `run_worker_first=true`. Worker maps `/api/contact`→`contact-handler.mjs`, `shop.gyutron.com`→`/shop/` `/de/shop/` `/ja/shop/`, everything else → `env.ASSETS.fetch`. Cloudflare Assets default `html_handling` 307-redirects `/x.html`→`/x` (clean URLs) — pre-existing, harmless.
- **Media** (png/jpg/webp) are git-tracked in BOTH `public/` (deployed) and `astro/public/` (build/preview source) — keep both in sync. 72 product renders at `public/product-images/`; transparent product cutouts at `public/product-cutouts/`.

## 4. Concurrency + commit protocol
- More than one agent (and a human) may push. **Before any edit AND immediately before every push:** `git fetch` and confirm `git rev-parse HEAD == origin/main`. Reconcile if diverged.
- Commit PROMPTLY — don't leave uncommitted work a blind `git add -A` could sweep up. Prefer **`git add -- astro/ public/`** (plus explicit doc paths), not blind `-A`.
- Never kill `node` (agent tooling runs on node). Windows quirks: git's "LF will be replaced by CRLF" warning is harmless; PowerShell shows `git push` stderr as a red error even on success — trust the `local==origin` re-check, not the red text.
- **USER PREFERENCE: deploy directly, do NOT ask "deploy now?".** Still build + visually verify (desktop + mobile) + run the guard, then commit + push autonomously.
- **🔄 DUAL-AGENT MD SYNC (Claude + Codex both develop this repo).** This `HANDOFF.md` is how the two agents hand off — keep it the LIVE source of truth, not a stale snapshot. **BEFORE every task:** `git fetch` + RE-READ this file (+ the `AGENTS.md` banner) — structure/keys/state drift between sessions (e.g. nav scrollbar CSS got centralized into `nav-chrome.css`; `Layout.astro` moved to `src/layouts/`). **AFTER every task:** UPDATE this file in the SAME commit — bump "Last updated", and reflect what changed (new/moved components, new data files, new i18n keys, new gotchas, completed/added TODOs) so the other agent never works from a stale map. Keep doc edits surgical.

## 5. Architecture
- **i18n**: dicts `astro/src/i18n/{en,de,ja}.json`; `src/i18n/index.ts` exposes `t(locale,key)` (THROWS on missing), `localizeUrl(locale,path)`, `ogLocale/htmlLang/...`. New text → **reuse existing translated `main.*` / `seo.*` / `home.*` keys** where possible; if you must add a key, add it to **all three** json files.
- **Layout**: `astro/src/layouts/Layout.astro` (per-locale canonical + hreflang + og, ja font block, loads page CSS via `pageCss` + shared chrome). **Components** (`astro/src/components/`): `Header`, `Footer`, `LangSwitch`, `Home`, `ProductPage`, `SolutionPage`, `ContactSales`, `MetaRedirect`, **`HeroSlider`**, `TabCarousel`, `PaymentMethods`, `CompanyAddresses`, `SupportPage`. *(Toward the long-term structure — §11 — components may later group into common/home/product/solution subfolders; migrate incrementally + announce.)*
- **Products**: build-time from `src/data/products.{en,de,ja}.js` via `pages/[category].astro` (+ `de/` + `ja/`). Per-locale files (title/intro/summary/type translated). **`specs`/`tags` are canonical English** — the spec object KEYS double as compare-table identifiers (`s.Scan`/`s.RFID`…) so they MUST stay English — and are **localized at RENDER time by `src/lib/productI18n.ts`** (`specLabel/specVal/tagText`: maps the 85 field labels + descriptive values + descriptive tags → de/ja, with **English passthrough** for anything unlisted, incl. universal tech notation like Android 14 / IP68 / GigE / Wi-Fi 6E / mAh / MP / protocols which intentionally stays English). Used by `ProductPage.astro` + `HeroSlider.astro`. **Adding a product with a NEW descriptive value/tag → add one row to the matching map in `productI18n.ts`** (it's UTF-8 — never write its ja/de via non-UTF-8 Python). 3 redirect categories: smart-cameras→area-scan-cameras, industrial-sensors→proximity-sensors, inspection-instruments→dimensional-gauges.
- **2026-06-05 product hero maintenance:** `ProductPage.astro` no longer renders `cat.panelMetric` in the hero overlay. Keep product-page hero panels descriptive (`panelText`) rather than numeric, so adding/removing SKUs does not require manual count updates across en/de/ja. `tools/i18n-audit.py` intentionally ignores `panelMetric`; treat existing values as legacy data unless a later cleanup removes them completely.
- **2026-06-06 product listing compaction:** `ProductPage.astro` no longer renders the visible product-list `section-head` (`PRODUCT LINE`, `sectionTitle`, `sectionIntro`) above product cards because the hero already carries the page description. It keeps only a visually hidden `<h2>` for structure/SEO, and `product-page.css` compresses the product-list section top padding. Do not reintroduce visible `sectionIntro` blocks on product pages unless the user explicitly asks; this affects en/de/ja automatically through the shared Astro component.
- **CSS** in `astro/public/` (loaded via Layout `pageCss` plus shared chrome): `global.css`, `product-page.css`, `solution-page.css`, `contact-page.css`, `mobile-navigation.css`, `home-sections.css`, `hero-slider.css`, `nav-chrome.css`, `support-page.css`.
- **Site search (static, no backend) — added 2026-06-06.** Build-time per-locale index endpoints `src/pages/search-index.json.ts` (+ `de/`, `ja/`) call **`src/lib/searchIndex.ts`** → JSON of products + categories + key pages (localized via `localizeUrl`; products link to their category page; redirect categories skipped). Client: **`public/nav-search.js`** (loaded by `Layout.astro` BEFORE `mobile-navigation.js`) exposes `window.GyutronSearch`; renders a header magnifier → full-width dropdown on desktop and a search box atop the mobile drawer (`mobile-navigation.js`). Chrome strings = inline `SEARCH_I18N` map in `Header.astro`; styles in `nav-chrome.css` (`.nav-search*`); desktop `.nav-search` hidden ≤1180px. **To index more pages, add to `searchIndex.ts` PAGES; new products/categories are covered automatically.**
- **Shared chrome rule (hard):** Header/Footer/nav/language/global interaction changes must be treated as cross-locale AND cross-page-type work. The same `Header.astro` renders en/de/ja, but different page types load different CSS (`global.css`, `product-page.css`, `contact-page.css`, etc.). Do not assume an English homepage CSS fix reaches Japanese/German product pages. Either move the behavior into a truly shared stylesheet/component, or update every stylesheet that controls that shared UI, then verify at least one en page, one de page, one ja product page, and contact-sales before shipping.
- **Footer (ONE canonical component — consolidated 2026-06-03):** **`Footer.astro` is the single rich footer used by EVERY page** — `Home`, `ContactSales`, `ProductPage`, `SolutionPage` all do `<Footer slot="footer" locale={locale} />` (Home & Contact NO LONGER inline their own footer; this fixed a drift where product/solution footers lagged the homepage). Edit the footer in ONE place now: `Footer.astro`.** — **4 columns: Brand · Products+Solutions · Support · Company** (Solutions is a 2nd `<h4>` sub-head with inline `margin-top:28px` in the SAME column as Products; Company keeps About/Certifications/Downloads/Contact + email + WhatsApp + Official Store + **`<PaymentMethods />`**; the `socials` icon row stays in `footer-bottom` — **styled in `nav-chrome.css`** (plain glyphs, NO boxes, 24px gap, 19px icons), shared across ALL pages so it no longer drifts; the old boxed `.socials` rules were removed from `global.css` + `contact-page.css`). The footer LinkedIn *text* link was removed (redundant with the `socials` LinkedIn icon). **`PaymentMethods.astro`** renders one independent SVG per brand from **`/images/payment/{visa,mastercard,amex,unionpay,paypal}.svg`** (aaronfagan `flat-rounded` colored cards; swap/add a file to change a brand; keep `astro/public/images/payment/` + `public/images/payment/` in sync). Under the brand blurb the rich footer also renders **`<CompanyAddresses />`** (HK HQ + Shenzhen R&D), text via i18n keys **`footer.hqLabel/hqAddr/rdLabel/rdAddr`** (en/de/ja, fully localized incl. addresses) — add an office = add its 2 keys to all 3 dicts + a row in the component's `offices` array. **Footer nav labels use the `fnav.*` i18n namespace** (en/de/ja; the shop already owns `footer.shipping`/`footer.terms`/`footer.col.support`, so don't reuse those). ✅ **Support pages BUILT (EN, 2026-06-03)** via new **`SupportPage.astro`** template — `src/pages/support.astro` + `support/faq.astro` + `support/warranty.astro` + `support/shipping-delivery.astro` + `privacy-policy.astro` + `terms-and-conditions.astro` → `/support.html` etc. (industrial dark hero with optional **`heroImage`** prop — per-page background reuses existing repo assets: faq=`/product-vision-cell.png`, support=`/nav-company-engineering-lab.png`, warranty=`/nav-company-quality-bench.png`, shipping=`/nav-industry-logistics-rfid.png`, privacy+terms=clean dark/no image; a heavy dark gradient overlay keeps text readable. FAQ is grouped into 5 category `<h2>`s of native `<details>` accordions; styles in `support-page.css`; content is hardcoded per-locale in the page files, NOT in the i18n dicts). **Built in all 3 locales (en/de/ja) as of 2026-06-03** — de/ja are SEPARATE page files (`src/pages/{de,ja}/support.astro`, `…/support/{faq,warranty,shipping-delivery}.astro`, `…/privacy-policy.astro`, `…/terms-and-conditions.astro`) with translated content. ⚠️ These are CONTENT pages (text hardcoded per locale), NOT dict-driven — so they do NOT auto-sync across locales; changing a support page means editing the en + de + ja file. Footer SUPPORT links use `localizeUrl` again (en→`/support/faq.html`, de→`/de/…`, ja→`/ja/…`); `SupportPage` breadcrumb "Home" is localized (Home/Startseite/ホーム). 0 mojibake verified across all 12 de/ja pages. Privacy/Terms use formal "governed by the applicable quotation / order confirmation / written agreement" wording (the earlier "template / not legal advice" disclaimer was removed at the user's request — content is still owner/legal-reviewed, just not self-labeled as a draft); Warranty avoids any hardcoded period ("terms vary by product category … confirmed in the applicable quotation/order confirmation/written agreement"). ⚠️ **Header mega-menu still uses 2 business-meeting photos** (`/office-team-discussion.jpeg` + `/business-operations-meeting.jpeg`, as `--submenu-image` in `Header.astro` ~L255/L299) — the user dislikes meeting imagery; NOT changed here (Header is out of scope) — swap to industrial scenes when Header work is approved. ⚠️ **Still placeholder (no page yet):** `/about`, `/certifications`, `/downloads`, `/solutions/electronics-manufacturing`, `/solutions/robotics-automation`. Product/category footer labels (`main.332/333/334/419`) were Title-Cased.
- **Pages**: index, [category], automated-vision-inspection, contact-sales — each × en/de/ja.

- **2026-06-04 support legal hero images:** Privacy Policy and Terms and Conditions no longer use blank/dark-only heroes. They now use dedicated single-purpose generated assets `support-privacy-policy-hero.png` and `support-terms-conditions-hero.png` in both `astro/public/` and `public/`, wired across en/de/ja page files. Keep them text-free (no baked-in readable copy) and do not reuse them for product/menu/commerce imagery.

## 5b. Engineering foundation (scaffold) — added 2026-06-06
A maintainable foundation was added **additively** (new files; nothing existing rewritten **except** `Layout.astro` now imports `SITE_URL` from `config/site.ts`, byte-identical output). Parts are now wired (see the 2026-06-07 pass below); the rest is adopt-incrementally. Full guides in repo-root **`docs/`** (ARCHITECTURE / ROUTES / COMPONENTS / I18N / SEO / CONTENT_GUIDE / DEPLOYMENT / FUTURE_INTEGRATIONS / TROUBLESHOOTING).

**2026-06-07 optimization pass:** ✅ **FAQ** data-driven (`data/faq.ts` `Record<Locale,string>` + `components/support/FaqList.astro`; the 3 faq pages are thin wrappers; rendered content byte-identical). ✅ **Products** consolidated — `ProductPage.astro` + `lib/searchIndex.ts` read the `data/products.ts` accessor (`getCatalog`/`getCategoryGroups`); product pages, sitemap, search index, and product JSON-LD all share one source (deploy-neutral). ✅ **Contact-form status messages** localized en/de/ja (`ContactSales.astro` `STATUS` map → form `data-*` attributes); a full de/ja visible-text scan = **0 residual English**. ✅ **`MAIN_NAV`** corrected to mirror the 6 Header triggers (i18n key + href). ✅ **Header mega-menu PANEL rewrite DONE (2026-06-07)** — the nav (top-level + every panel) is now data-driven from `data/header-navigation.ts`; output verified **byte-structure-identical** across en/de/ja (see the dedicated 2026-06-07 entry below). Footer stays data-driven (`FOOTER_NAV`), untouched. Support legal pages (warranty/shipping/privacy/terms) stay per-locale prose.

**2026-06-07 Header nav data refactor (the deferred high-risk one — now done):** the entire header nav — the 6 top-level triggers AND every mega-menu panel — is data-driven. **New:** `src/types/navigation.ts` (model) + `src/data/header-navigation.ts` (`HEADER_NAV`, the single source) + `src/components/navigation/{HeaderNav,MegaMenu,MegaMenuFeature,MegaMenuSection,MegaMenuLink}.astro` (stable renderers). `Header.astro` keeps only chrome (top strip / brand / search / lang switch / CTA / the inline scrollbar + active-submenu + close-on-click scripts) and calls `<HeaderNav/>`. `MAIN_NAV` is now **derived** from `HEADER_NAV`; `FOOTER_NAV` untouched. **Method (no blind rewrite):** the model was *programmatically extracted* from the old markup with a line-parser (no hand-retyping of 149 links), then the rebuilt header was verified **byte-structure-identical** to the old `public/` across all **81 header pages × en/de/ja** (normalized-whitespace diff = 0; the 9 redirect stubs legitimately have no header), with identical counts (149 `<a>`, 34 panel images, 28 `.mega-link-group`, 7 section labels, 3 `submenu--intro`, 1 bare `<a>`, the literal "FAQ"), and bytes **before** `<div class="top-strip">` / **after** `</header>` byte-identical (body/footer/`<head>` untouched). So the desktop CSS, the `Header.astro`/`Home.astro` inline scripts, and `mobile-navigation.js` (which clones the rendered DOM) all keep working. **To maintain:** edit `header-navigation.ts` ONLY (see `docs/CONTENT_GUIDE.md` + `docs/COMPONENTS.md` "Header navigation"); the rendered DOM is a hard contract — re-run the byte-diff gate (`docs/TROUBLESHOOTING.md` "Verify a header refactor") on any nav change.

- **Scope (hard):** brand site **gyutron.com only**; shop.gyutron.com excluded. **No real backend is connected** — CMS / CRM / Agent / database / e-commerce payment are **mock / placeholder / TODO** (no real services, secrets, or DB).
- **`astro/src/config/`** — `site` (`SITE_URL`/`SITE_NAME` — the single source `Layout.astro` now imports), `seo` (defaults + Organization JSON-LD), `i18n` (RE-EXPORTS `src/i18n` — single source, NOT a duplicate), `routes`, `integrations` (provider switches; default mock/local).
- **`astro/src/types/`** — shared TS types (site/product/solution/support/inquiry/locale/api/agent). **No order/payment/cart/inventory types** by design.
- **`astro/src/data/`** — `navigation`, `company`, `faq`, `solutions`, `support`, `locales` + a typed `products.ts` accessor over the per-locale `products.{en,de,ja}.js` (does NOT merge them). They reference i18n keys.
- **`astro/src/lib/`** — mock adapters behind business functions: `forms` (`submitContactForm`/`validateContactForm`/`normalizeContactPayload` — **now used by the contact page**: `ContactSales.astro`'s submit handler is a bundled `<script>` that calls them instead of an inline `fetch`; still POSTs the existing `/api/contact`), `crm`, `cms`, `agent`, `logger`, `api`. Pattern: page → business fn → adapter (chosen by `config/integrations.ts`). Pages must never call a third-party SDK directly.
- **`astro/src/components/{common,seo,forms}/`** — new presentational components (`SectionTitle`, `CtaSection`, `SeoHead` = upgraded head adding Twitter Card + `og:image` + JSON-LD, `InquiryForm` placeholder). `{layout,navigation,language}/README.md` mark the target grouping; existing `Header`/`Footer`/`LangSwitch` are NOT moved.
- **`astro/.env.example`** — `PUBLIC_SITE_*` + CRM/CMS/ANALYTICS/AGENT providers (mock). **No payment vars.** Real worker secrets (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`) stay in Cloudflare.

**Run / build / verify**
- `cd astro && npm ci` (Node 24; Astro is pinned and the lockfile is committed).
- `npm run build` — builds the site; a missing i18n key throws (the gate). Run after every change.
- `npm run verify:header` — **header regression gate** (`scripts/verify-header-equivalence.mjs`). Run after build whenever you touch `Header.astro`, `components/navigation/*`, or `data/header-navigation.ts`: STRICT-asserts the built header (en/de/ja) is whitespace-normalized **equivalent to the deployed `public/`** and the structural/mobile-hook contract holds. Intentional nav change → `npm run verify:header -- --report` (content deltas become INFO; structural contract stays a hard gate), then sync `dist → public`. See `docs/TROUBLESHOOTING.md` "Verify a header / nav change".
- `npm run verify:sitemap` / `verify:routes` / `verify:seo` / `verify:a11y-lite` / `verify:i18n` / `verify:assets` (and `verify:all` = header+sitemap+routes+seo+a11y-lite+i18n) — site-wide gates (all read `astro/dist`, run after build): **sitemap** invariants (every `<url>` has hreflang en/de/ja + x-default, canonical www origin, NO shop, NO redirect stubs, `<loc>` count = paths×locales); **routes** = the `config/routes` core pages exist in en/de/ja AND every Header/Footer internal link resolves to a built page (known footer placeholders are listed, not failed); **seo** = every built page's `<head>` has title/description/robots/canonical (correct locale prefix)/hreflang en/de/ja+x-default/og+twitter/≥1 valid JSON-LD (redirect stubs skipped); **i18n** = heuristic residual-English scan of de/ja pages (REPORT-only — exits 0; product-spec value translation is still deferred, so it flags those by design; `-- --strict` to gate once that's done).
- **CI** (`.github/workflows/verify.yml`): on push/PR to `main`, uses Node 24 + committed lockfiles,
  builds Astro, runs the frontend/handoff/deploy-sync gates, Worker smoke, Shop baseline, and Wrangler
  dry-run; i18n/assets remain report steps. It **never deploys** — Cloudflare still serves committed
  `public/` through external push-to-main configuration.
- **No `lint` / `typecheck` scripts exist.** `npm run check` (astro check) needs `@astrojs/check`+`typescript` — NOT installed; don't add it casually. To typecheck the scaffold TS: write a temp tsconfig extending `astro/tsconfigs/strict` that includes `src/{config,types,lib,data}` and run the local `node_modules/.bin/tsc --noEmit -p <it>` (exit 0 = clean), then delete it.

**Dev principles (apply on every wiring step)**
Small steps · build-verify each step · keep it rollback-friendly · don't change existing page URLs · no heavy deps · stay Astro (no Next.js) · keep all future integrations mock/placeholder until truly needed · don't over-engineer (§11).

**Next steps (incremental adoption, low→higher touch)**
1. ✅ **Footer nav** now reads `data/navigation.ts` `FOOTER_NAV` (done 2026-06-06 — `Footer.astro` maps the link columns; build output verified byte-identical, so no `public/` re-render). 2. ✅ **Header nav → data-driven** (done 2026-06-07 — `data/header-navigation.ts` `HEADER_NAV` + `components/navigation/*`; top-level + every mega-menu panel; output byte-structure-identical across en/de/ja, `public/` re-rendered 81 pages, `MAIN_NAV` now derived). 3. ✅ **`Layout.astro` renders `<SeoHead/>`** (done 2026-06-06 — adds `robots`, `og:image`, Twitter Card, Organization JSON-LD via `config/seo.ts` + `utils/seo.ts`; existing tags preserved, `<body>` byte-identical, `public/` rebuilt 81 pages. `MetaRedirect.astro` stays a minimal noindex redirect stub (no og/twitter/JSON-LD) — its canonical now comes from `config/site` (`SITE_URL`) via `utils/seo` `canonicalUrl`, no hardcoded domain (output byte-identical). per-page JSON-LD added 2026-06-06 — see below). 4. i18n residual cleanup. 5. Data-drive content gradually — Products (already data) · Support/FAQ (`data/faq.ts`) · Solutions. ✅ **sitemap** now generated by `src/pages/sitemap.xml.ts` (build-time endpoint, NO `@astrojs/sitemap` dep; en/de/ja + reciprocal hreflang + x-default, www origin, excludes shop + redirect stubs; 81 URLs) and `robots.txt` Sitemap line unified to www. ✅ **structured data**: `utils/structured-data.ts` builds Organization (site-wide) + `BreadcrumbList` (product/solution/support/legal/contact) + `CollectionPage`+`ItemList`/`Product` on category pages — passed via `Layout structuredData` → `SeoHead` (which now accepts an array → one `<script>` per node). **No commerce fields** (no Offer/price/availability/rating/review). Home keeps Organization-only (unchanged).

## 6. HERO — `HeroSlider.astro` + `src/data/heroSlides.ts` + `public/hero-slider.css`
The most-iterated piece. **3 DISTINCT layouts** (field `layout` in `heroSlides.ts`), not one template. **No colored bars** (removed — old AGENTS.md line 14 is stale).
- **① `solutions`** — brand CAPABILITY overview (user: slide 1 must overview *overall capability coverage*, not one narrow solution). Left copy (kicker `main.265`, title `main.350` "Hardware that sees, senses, scans, measures, and acts.", sub `main.351`, CTAs `main.347` + `home.tc.cta`) + right **2×2 industry photo collage** (`/nav-industry-{automotive-ev,electronics-smt,semiconductor,logistics-rfid}.png`, captions `home.tc.{auto,elec,logistics}.label` + `hero.s1.semi`).
- **② `grid`** — FARSET-style product family grid. Left copy (kicker `main.004`, title `hero.s2.title`, sub `main.363`, CTA `main.347`) + right **4×3 grid of 12 transparent SKU images** from `/product-library/transparent/`, ≥1 per major product line.
- **③ `product`** — single-product spotlight (currently `GY-VM900`). Big transparent product image from `/product-library/transparent/` on dark + purple radial glow (`.hsl-prod-visual::before`); eyebrow/title/summary/specs/tags pulled LIVE from `products.{locale}.js`; CTA `main.338`. **Animation: product enters FIRST (~250ms), text staggers after (`PSEQ` in HeroSlider.astro)** — user requirement "先产品后文字".
- **2026-06-04 hero image refresh:** slide 2 and slide 3 must use the new SKU image library under `/product-library/transparent/`, not the older `/product-cutouts/generated/` assets. Slide 2 currently uses 12 maintained SKU PNGs from mobile data capture, vision, sensing, safety/I/O, and metrology; slide 3 spotlights `GY-VM900` from `dimensional-gauges`. Do not revert these to older cutouts because their physical purple accents drifted from the logo purple.
- **2026-06-04 Products mega-menu image refresh:** the Products menu category images for `Rugged PDA Terminals`, `Sensing & I/O`, and `Quality & Test Instruments` were regenerated and deployed as `public/product-intelligent-hardware.png`, `public/product-hero-industrial-sensors-matrix.png`, and `public/product-hero-inspection-instruments-matrix.png`. `Machine Vision Systems` intentionally remains `product-smart-camera-detail.png` because it already combines relevant product + application context. Future category menu images must be directly category-relevant, application-aware where possible, and must not contain baked-in black left-side obstruction/fade panels.
- **2026-06-04 More Products menu panels:** `Robot Workcells`, `Edge Controllers`, and `Accessories` are secondary/non-core product areas, so their Products mega-menu entries use a lightweight `submenu--intro` panel: blank image placeholder + the existing short description only, with no tertiary category list. Fill the placeholder image later only after those product lines are properly developed.
- **2026-06-05 More Products menu image refresh:** `robot-workcells`, `edge-controllers`, and `accessories` are real Astro product categories in `products.{en,de,ja}.js` with 4 SKUs each and nav group `more`; English/German/Japanese pages are generated at `/robot-workcells.html`, `/edge-controllers.html`, `/accessories.html` (+ `/de/`, `/ja/`). SKU assets remain dedicated transparent PNGs under `/product-library/secondary/`; product-page hero images remain `product-hero-robot-workcells-stage.png`, `product-hero-edge-controllers-stage.png`, `product-hero-accessories-stage.png`. Products menu images are still named `product-menu-robot-workcells-stage.png`, `product-menu-edge-controllers-stage.png`, `product-menu-accessories-stage.png`, but were regenerated as bright factory operation/application scenes to match the other product menu panels. These three layers must stay separate. Do not replace More Products menu panels with dark studio/product-display imagery; they should look like bright industrial work under factory lighting, with category-relevant equipment in use.
- **2026-06-05 Robot Workcells SKU material correction:** the four Robot Workcells SKU images (`GY-RC6 Inspect`, `GY-RC12 Tend`, `GY-RC4 Pick`, `GY-RC14 Pack`) were corrected from black/dark graphite robot arms, gantries, platforms, and extrusion structures to white/silver collaborative robot arms, natural silver aluminum profiles, light gray metal platforms/fixtures, and restrained `#4b2e83` accents. The rejected black versions are archived under `asset-workbench/product-images/rejected/robot-workcells-black-2026-06-05/`; corrected candidates live under `asset-workbench/product-images/candidates/robot-workcells-white-metal-2026-06-05-v2/`; live files are `astro/public/product-library/secondary/` + `public/product-library/secondary/`. Future Robot Workcells renders must match the homepage/menu white-silver robot workcell visual language. Do not generate black robot arms, black gantries, or black aluminum extrusion platforms for this family.
- **2026-06-05 Robot Workcells regenerated SKU correction:** the first white/silver correction was rejected because it effectively whitewashed black cameras, LED lights, controllers, I/O boxes, and electronics. The live Robot Workcells SKU files were regenerated from new chroma-key sources, then converted to transparent PNGs. Material rule is now layered: robot arms, aluminum extrusion, platforms, fixtures = white/silver/light gray; machine-vision cameras, lenses, barcode/vision sensors, LED lights, controller modules, I/O boxes, cables, electronics = black/dark graphite; `#4b2e83` only as restrained physical accent trim. Chroma sources live under `asset-workbench/product-images/chroma/robot-workcells-regenerated-2026-06-05/`; final candidates under `asset-workbench/product-images/candidates/robot-workcells-regenerated-2026-06-05/`; rejected whitewashed files under `asset-workbench/product-images/rejected/robot-workcells-whitewashed-2026-06-05/`.
- **2026-06-04 Products menu intro-panel visual fix:** `submenu--intro` image panels are styled only in shared `nav-chrome.css`. Do not apply strong white/gray overlay gradients to these image panels; it washes out the industrial scene and makes the asset look broken. Current rule uses only low-opacity dark/transparent overlays plus mild contrast/saturation. Menu/link clicks now add `body.nav-is-navigating` and immediately clear `.mega-link-group.is-open` to prevent the full Products menu from lingering during page navigation; keep this close-on-click behavior for all desktop mega-menu links.
- Only **2** hero-specific i18n keys exist: `hero.s1.semi`, `hero.s2.title` (each en/de/ja). Everything else reuses existing translated keys + per-locale product data.
- **Mechanism (do NOT regress to WAAPI — it rendered all-black):** slides crossfade via `.hsl-slide.is-active` + CSS opacity/visibility; layers enter via `@keyframes hslIn` (per-layer inline `--fx/--fy/--fs/--delay/--dur`). Inline `<script is:inline>` toggles `.is-active` and autoplays (`cycle = entrance + HOLD 3300ms`); dot click navigates; **focus-pause only — hover does NOT pause** (`CONFIG.pauseOnHover:false`, user requested); `prefers-reduced-motion` respected. Accent purple; 3 square dots.
- **📱 Mobile (≤860px) = FLOW layout, not absolute.** On mobile, slides become `position:relative` + only `.is-active` shown (`display:none` for others) so `.hsl{height:auto}` sizes to the active slide's content → **zero clipping at any phone height**; dots flow below. (A fixed-height absolute-layer hero clipped tall mobile content — that was the bug, fixed in the `hero-slider.css` ≤860 media query.)

## 7. Product image cutouts — and the user's preference
- Tool: **`D:\Codex Data\_cutout.py`** (Python + Pillow + numpy). Source `gy-*.png` are white-background catalog renders. It removes the background by **unmatte-from-white**: connected-background flood-fill from the borders (thresh ~235) → alpha = 1−min(rgb) in that region → un-blend the white `F = (observed − (1−α)) / α`. Result: clean anti-aliased edges, **no white halo**, colors faithful (looks identical when placed back on white, so it stays consistent with the product pages). Run `python _cutout.py --batch` → writes to `public/product-cutouts/` + `astro/public/product-cutouts/`. Verify by compositing on DARK and viewing (transparency can't be judged on a white preview).
- ⚠️ **The user is NOT satisfied with auto-generated cutouts and prefers to own the product imagery** (or use a dedicated image tool). Do not ship questionable cutouts. Prefer asking the user for transparent / dark-background product renders, and keep imagery CONSISTENT across each product line by locking the approved product/camera XYZ direction angles. Canvas ratio, subject scale, side thickness, baseline, and local feature geometry may vary when the model design requires it — see AGENTS.md product-catalog rules except where superseded by the 2026-06-03 direction rule below.
- **2026-06-02 image rule:** for homepage product matrices and any product that will be listed in a catalog category, treat each product as its own maintainable asset. Prefer final transparent PNGs from the start. Do **not** create white-background product renders for production; if a chroma-key background is used as an intermediate, remove it locally and deploy only the final alpha PNG. Avoid one baked 12-product matrix image because the user may swap a single product later.
- **2026-06-04 single-use image rule:** one image file has exactly one visual purpose. Do **not** reuse the same file for a SKU, menu panel, product-page hero, homepage slide, card background, or another slot. If a category needs a menu image and a product-page hero, generate two distinct images. Do **not** generate one broad scene and crop it into multiple SKU files. If reuse/cropping is discovered, mark the assets rejected in `docs/product-image-status.json`, archive the sources, and replace them before deploy.
- **2026-06-03 product accent color rule:** generated product renders must use the official GYUTRON logo purple for physical device accents: `#4b2e83` (same as `--brand-purple` / `gyutron-logo-purple.png`). Do not let image generation drift into blue-purple, pink-purple, neon purple, or the lighter UI accent `#8a63d2`. `#8a63d2` is only for readable UI highlights/glows on dark backgrounds; product buttons, trims, rings, side rails, and brand accent panels should match `#4b2e83`.
- **2026-06-03 direction consistency rule:** generated product renders in the same product family must share the same 3D direction angles: lock the product/camera orientation as a consistent X/Y/Z rotation-angle template. Do **not** turn this into hard requirements about front-face ratio, visible side thickness, top scanner shape, exact baseline, or product proportions; those may vary by model. The hard gate is that the same family should not randomly rotate, flip, lean, or change camera-side angle between SKUs. Do **not** batch-generate a product family until one XYZ direction-angle template is approved. If direction angle differs, mark the asset rejected in `docs/product-image-status.json`, archive it under `asset-workbench/product-images/rejected/`, and keep it out of `astro/public/product-library/transparent/` and `public/product-library/transparent/`.
- **2026-06-05 machine-vision connector rule:** machine-vision cameras, fixed code readers, 3D vision modules, and vision lights must not show power/data/I/O/M12 connectors on the visible side face in front or front-right 3/4 product renders. Realistic catalog renders should put connectors on the rear/back face; if that rear face is not visible, the connector should be hidden. The approved fix is to use the original product image as a visual template and **regenerate a complete product render** with no visible side connector while preserving the original direction, lens/lighting layout, proportions, and material language. Do **not** crop, erase, mask, or locally cut off a connector from an existing PNG: this leaves broken product geometry and is rejected.
- **2026-06-06 machine-vision no-side-IO continuation:** `GY-V280 AI`, `GY-V380 Pro`, `GY-V3D90`, `GY-V3D150`, `GY-VL2048`, and `GY-VRG200` were regenerated through the built-in image tool (not API/`OPENAI_API_KEY`) as complete product renders with clean visible side/end heat-fin housings and no visible power/data/I/O/M12/socket/cable connector. Final transparent assets are live in `astro/public/product-library/transparent/` and `public/product-library/transparent/`; chroma/candidate/rejected archives live under `asset-workbench/product-images/{chroma,candidates,rejected}/machine-vision-*-2026-06-06/`; QA/status recorded in `docs/product-image-status.json` and library rebuilt. No-side-IO follow-up for Code Reading and Vision Lighting is also complete as of 2026-06-06. Continue with the same built-in/chroma workflow unless the user explicitly authorizes another path.
- **2026-06-03 direction QA correction:** the user flagged `GY-LD40` and `GY-SAFE90` as reversed after the sensing batch shipped; both were horizontally corrected and marked `corrected-wired` in `docs/product-image-status.json`. For every future batch, compare each new SKU against at least one same-family reference contact sheet before commit. If two products expose opposite left/right side faces, opposite bracket side, or mirrored front/side relationship, treat it as a failed direction gate even when the individual render looks good.
- **Product image library (2026-06-03):** before generating, replacing, or wiring product images, read `docs/product-image-library.json` / `.md` and `docs/product-image-generation-plan.md`. Rebuild the library with `node tools/build_product_image_library.mjs` after any product data/status change; per-model QA/status lives in `docs/product-image-status.json`. Final reusable transparent PNGs belong in `astro/public/product-library/transparent/` (and build/sync to `public/product-library/transparent/`). Chroma-key intermediates and source archives belong under `asset-workbench/product-images/`, not as live site assets. The library maps all 93 current product models to category, current image, target transparent image, visual family, direction, prompt seed, and status for Codex/Claude lookup. Run `python tools/harmonize_product_purple.py --input <final.png> --out <final.png>` when generated product accents drift from logo purple `#4b2e83`.
- **2026-06-03 GY-A50 live image:** `asset-workbench/product-images/candidates/gy-a50-touch-direction-template-transparent.png` was generated from the user's green-background PDA reference, harmonized to `#4b2e83`, copied to `astro/public/product-library/transparent/gy-a50.png`, and wired to GY-A50 in `products.en/de/ja.js`. It is the first live test of the XYZ direction-angle rule; previous rejected direction renders remain archived under `asset-workbench/product-images/rejected/`.
- **2026-06-03 mobile data capture image batch:** all products in these four tertiary categories are generated, converted to transparent PNGs, harmonized to `#4b2e83`, and wired in `products.en/de/ja.js`: `android-pda` (8), `rfid-handhelds` (5), `barcode-scanners` (8), `request-specification` (3). Final assets live in `astro/public/product-library/transparent/` and `public/product-library/transparent/`; chroma/source archives live in `asset-workbench/product-images/chroma/` and `asset-workbench/product-images/source/`; preview contact sheets live in `asset-workbench/product-images/candidates/*-contact-sheet.png`.
- **2026-06-05 Android PDA / Edge Controller pruning:** `GY-A55 Pro` and `GY-A92K KeyTouch` were removed from `android-pda` because they were too close to adjacent PDA models in both parameter coverage and visual form. The live Android PDA line is now 6 SKUs: `GY-A50`, `GY-A60 Max`, `GY-A62K`, `GY-A70 Cold`, `GY-A80 Ultra`, `GY-A90 Touch`. `GY-EC500 Vision` was removed from `edge-controllers`; the live Edge Controller line is now `GY-EC200 DIN`, `GY-EC800 Motion`, `GY-EC900 Gateway`. Current PDA images remain usable but visually same-family; when image generation capacity is available, prioritize distinct replacement renders for `GY-A60 Max`, `GY-A70 Cold`, and `GY-A90 Touch` rather than restoring the deleted near-duplicate SKUs.
- **2026-06-03 sensing image batch:** all products in these three tertiary categories are generated, converted to transparent PNGs, harmonized to `#4b2e83`, and wired in `products.en/de/ja.js`: `proximity-sensors` (6), `laser-measurement` (3), `environmental-sensing` (4). Final assets live in `astro/public/product-library/transparent/` and `public/product-library/transparent/`; chroma/source archives live in `asset-workbench/product-images/chroma/` and `asset-workbench/product-images/source/`; preview contact sheets live in `asset-workbench/product-images/candidates/{proximity-sensors,laser-measurement,environmental-sensing}-contact-sheet.png`.
- **2026-06-03 machine vision image batch:** all products in these four tertiary categories are generated, converted to transparent PNGs, harmonized to `#4b2e83`, direction-checked by contact sheet, and wired in `products.en/de/ja.js`: `area-scan-cameras` (10), `smart-vision-sensors` (10), `code-reading-cameras` (9), `vision-lighting` (5). Final assets live in `astro/public/product-library/transparent/` and `public/product-library/transparent/`; chroma/source archives live in `asset-workbench/product-images/chroma/` and `asset-workbench/product-images/source/`; preview contact sheets live in `asset-workbench/product-images/candidates/{area-scan-cameras,smart-vision-sensors,code-reading-cameras,vision-lighting}-contact-sheet.png`.
- **2026-06-06 Code Reading & Verification regeneration:** all 9 code-reading products (`GY-CR120`, `GY-CR390`, `GY-CR520 DPM`, `GY-CR720 Conveyor`, `GY-S300 DPM`, `GY-CV100`, `GY-CV220 Inline`, `GY-RT800`, `GY-CR900 Matrix`) were regenerated through the built-in image tool (not API/`OPENAI_API_KEY`) as complete product renders with no visible side/rear cable, M12, Ethernet, power, or I/O connector. The approved family direction is left-facing: optical face/lens on the left/front side, body depth receding right/back; do not batch this family with prompts that can flip the optical face to the right. A first wrong-direction attempt is archived under `asset-workbench/product-images/rejected/code-reading-wrong-direction-2026-06-06/`; final chroma/candidates are under `asset-workbench/product-images/{chroma,candidates}/code-reading-left-facing-2026-06-06/`, final transparent assets are live in both `astro/public/product-library/transparent/` and `public/product-library/transparent/`, and the QA contact sheet is `asset-workbench/product-images/candidates/code-reading-left-facing-2026-06-06-transparent-contact-sheet.png`. Future code-reading/verifier renders must be plausible real industrial products, not fantasy gantries or white-box chambers; check direction + no-side-IO on a contact sheet before commit.
- **2026-06-06 Vision Lighting regeneration:** all 5 vision-lighting products (`GY-LR70`, `GY-LB220`, `GY-LDome120`, `GY-LBL150`, `GY-LL300`) were regenerated through the built-in image tool (not API/`OPENAI_API_KEY`) as complete product renders with sealed housings/end caps and no visible side/rear cable, M12, Ethernet, power, or I/O connector. Final chroma/candidates are under `asset-workbench/product-images/{chroma,candidates}/vision-lighting-no-side-io-2026-06-06/`, old side-connector assets are archived under `asset-workbench/product-images/rejected/vision-lighting-side-io-2026-06-06/`, final transparent assets are live in both `astro/public/product-library/transparent/` and `public/product-library/transparent/`, and the QA contact sheet is `asset-workbench/product-images/candidates/vision-lighting-no-side-io-2026-06-06-transparent-contact-sheet.png`. Future vision-lighting renders should keep the light type distinct (ring / bar / dome / backlight / line light), avoid visible connectors, and verify on a contact sheet before commit.
- **2026-06-04 quality/test instruments image batch:** the final four tertiary categories are generated, converted to transparent PNGs, harmonized to `#4b2e83`, direction-checked by contact sheet, and wired in `products.en/de/ja.js`: `dimensional-gauges` (4), `surface-inspection` (3), `portable-testers` (3), `calibration-tools` (3). Final assets live in `astro/public/product-library/transparent/` and `public/product-library/transparent/`; chroma/source archives live in `asset-workbench/product-images/chroma/` and `asset-workbench/product-images/source/`; preview contact sheets live in `asset-workbench/product-images/candidates/{dimensional-gauges,surface-inspection,portable-testers,calibration-tools}-contact-sheet.png`. First-pass renders that put readable text on instrument screens/dials were not wired; future product images should keep screens abstract/non-readable to preserve i18n readiness.
- **Image brief / prompt the user can hand to an image tool or designer** (also given to them directly):
  > Produce a clean **transparent-PNG cutout** of this GYUTRON industrial product render (rugged PDA / scan gun / machine-vision camera / sensor / instrument), to float on a near-black hero.
  > 1. Remove the white/light background AND the contact shadow → full alpha transparency.
  > 2. **Edges must be clean, anti-aliased, with NO white/light halo or fringe** — the white must be *decontaminated* from semi-transparent edge pixels, not merely made transparent. (This is the #1 failure to avoid.)
  > 3. **Preserve the product EXACTLY** — identical colors, materials, screen, buttons, proportions, angle and markings as the original; when placed back on white it must look identical to the catalog render. Do NOT re-render, stylize, beautify, or AI-imagine the device.
  > 4. Device accent color must match the GYUTRON logo purple `#4b2e83` exactly; do not use blue-purple, pink-purple, neon purple, or the lighter UI accent `#8a63d2`.
  > 5. Keep original (or higher) resolution; output PNG-24 with alpha, trimmed to the product's bounding box.
  > 6. Don't bake in rim lighting — that's added in CSS.
  > Within one product line, keep the approved product/camera XYZ direction angles consistent. Canvas ratio, subject scale, local feature geometry, side thickness, handle/antenna form, and baseline may vary when the model design requires it, but do not randomly rotate, flip, or change the 3D camera angle between SKUs.

## 8. Gotchas
- **Verify animated UI by its NATURAL settled state, not force-settled** — force-settling once masked an all-black hero. Always visually verify desktop + mobile before shipping.
- **Headless preview recipe** (no connected Chrome): build first → write `D:\Codex Data\.claude\launch.json` = `{version:"0.0.1",configurations:[{name:"gyutron-astro-preview",runtimeExecutable:"cmd",runtimeArgs:["/c","cd /d D:\\Codex\\workspaces\\2026-05-17\\files-mentioned-by-the-user-gyutron\\gyutron-website-repo\\astro && npx astro preview --port 4321"],port:4321,autoPort:false}]}` → `preview_start` → `preview_resize` 1440×900 / 390×844 → screenshot / inspect / console(level=error) → navigate via eval `location.assign('/de/index.html')` → `preview_stop` + delete launch.json. Free port 4321 first. To screenshot a *settled* slide, set the slide's OWN `opacity/visibility/transition` (not just the layers), else the 750ms crossfade leaves the shot on the previous slide. If `preview_screenshot` keeps timing out (infra) but `eval` works, verify via `getBoundingClientRect`/computed styles + offline composites instead.
- `PYTHONUTF8=1 PYTHONIOENCODING=utf-8` for any Python touching de/ja text (console is GBK). For precise JSON key edits, text-replace anchored on `"key": "value"` (assert count==1) to avoid reformatting whole dicts.
- The shell/bash tool resets cwd each call — use absolute paths or `git -C <repo>`.
- **Mega-menu submenu is JS-driven (2026-06-03→06, HEAD `89d3f8c`).** `Header.astro`'s inline `<script>` toggles `.is-open` on the active `.mega-link-group` (default = first group on the nav-item's `pointerenter`, switch on group hover, **sticky** while the pointer is inside that group's submenu; adapts to any group count via `querySelectorAll('.mega-link-group')`). It is **NOT cleared on leave** — the submenu stays put while the menu closes so the overview montage never flashes through; re-opening resets to the first group. The 3 per-page CSS files (`global`/`product-page`/`contact-page`) reveal `.submenu` **only** on `.is-open` via an appended `!important` block; `nav-chrome.css` forces `.submenu{transition:none}` AND hides `.mega-menu::after{display:none}` (the menu-level montage is vestigial now that a submenu is always shown). **Do NOT** (a) add `:hover`/`:has()` rules that show a submenu, (b) re-add a clear-on-leave, or (c) un-hide `.mega-menu::after` — each one regresses a fixed bug: blank panel on tab-hover / revert-to-first when entering the submenu / overview-montage flash on close.
- **Nav hover zones are seamless (2026-06-06, `nav-chrome.css`).** `.nav` flex `gap` is `0 !important` and the inter-title spacing is moved into transparent `.nav-item` padding (4px/side base; 1px/side in the `1181–1380px` tier) so adjacent nav-item hover boxes touch edge-to-edge — moving the pointer between titles never crosses a dead strip that would close+reopen the mega-menu (flicker). **Do NOT re-introduce a `.nav { gap }` or drop the `.nav-item` padding** unless the hover boxes stay contiguous. (`.nav-item` is `position:static`, so its padding never shifts the centered mega-menu.)
- **Home mega-menu closes with ZERO delay (2026-06-06, `Home.astro`).** The HOME page has its OWN desktop-nav script (`openItem`/`closeItem`/`setActiveGroup`, separate from `Header.astro`'s IIFEs) that opens via `.nav-item.is-open`. `closeItem` is now **synchronous** (it had a 520ms `closeDelay` that made the menu linger ~½s after the pointer left) and the redundant `menu.pointerleave→closeItem` was removed (so menu↔trigger moves don't blank/close — `item.pointerleave` already covers a true leave, since the nav-item's hover area includes the mega-menu child). **Do NOT re-add a `closeDelay` or a `menu.pointerleave→closeItem`.** Other pages already close instantly via pure CSS `:hover`.
- **A submenu is a pointer target ONLY while its menu is open (2026-06-06, `nav-chrome.css`).** The leave-flash fix keeps `.mega-link-group.is-open` after the menu closes, and all mega-menus are centered/overlapping, so giving an active `.submenu` an unconditional `pointer-events:auto` left an INVISIBLE clickable box (~628×464) at the page centre with the menu shut — the pointer crossing it re-opened the menu (popped with no nav hover) or jumped to another tab. pointer-events is therefore gated: `.mega-menu .mega-link-group.is-open .submenu{pointer-events:none!important}` by default, `auto` only under `.nav-item:hover/:focus-within/.is-open`. **Never give a hidden/overlapping `.submenu` an unconditional `pointer-events:auto`.**

## 9. Residual / TODO
- Residual English: `verify:i18n` reports **0 suspects** on rendered de/ja pages. Phase 6 (2026-06-07) corrected the earlier "= 0" claim by fixing product-DATA residuals that bypass the i18n dicts in `products.{de,ja}.js`: the rendered `calibration-tools` `panelText` (ja) + non-rendered `panelMetric`/`sectionIntro` (ja+de) — see docs/I18N.md "Residual-English status". **Still TODO: native language QA of those translations** + **DEFERRED: product SPEC translation** (~85 labels + values, de/ja still English in product cards) — user will supply a glossary or approve MT; final content pass.
- **➡️ Current TODO list lives in the "🤝 CODEX HANDOFF" block at the top of this file.** Done since: sitemap.xml (build-time endpoint) ✅, per-page Twitter tags ✅ (SeoHead), the dead `[data-hero-carousel]` inline script in `Home.astro` ✅ removed in the 2026-06-07 homepage rebuild. Still open: CSS dedup (chrome duplicated across the per-page CSS); retire legacy root-level pages + dead `product-data.js`/`product-catalog.js`.

## 10. Active rules vs. history

`AGENTS.md` was rewritten on 2026-08-07 as the concise, current cross-agent rule set. It no longer
contains the legacy-generator, colored-bar hero, homepage-only German, or root-HTML navigation rules.
Follow `AGENTS.md` directly; use this file's dated material only as task-relevant decision history. If a
historical entry conflicts with the fast snapshot or current user request, it is not active guidance.

---

## 11. Long-term architecture principles & constraints (apply on EVERY change)
> User directive 2026-06-03. The site is early but must grow into a long-extensible **industrial-tech brand site**: brand site → multilingual → product/solution library → industry-content hub → inquiry-conversion funnel → eventually backend/CRM/product-DB/CMS. **Priority right now = a clean, stable, maintainable, i18n-ready, SEO-friendly, low-maintenance Astro architecture — NOT piling on features.** These are DIRECTIONAL: apply on every change, migrate toward them **INCREMENTALLY** (never a big-bang refactor); if you find the structure messy, **tell the user first + propose SMALL steps.**

**Brand:** GYUTRON / 具创智能 — B2B industrial tech (工业自动化, 机器视觉, 智能机器人, AGV/AMR, 工业相机, 传感器, 自动化零部件); China supply chain → global; overseas B2B. NOT a plain display page, NOT pure e-commerce.

**9 hard principles**
1. **Componentize, never copy-paste.** Product card / industry case / CTA / header / footer / nav recur across home + product + industry + solution pages and all locales → build reusable components from the start.
2. **Data-drive content** → `src/data/*`, not hardcoded deep in components (so text/image/link edits stay easy).
3. **Astro file layout (gradual target):** pages→`src/pages`, components→`src/components` (group `common/ home/ product/ solution/`), layouts→`src/layouts`, data→`src/data`, styles→`src/styles`, static images→`public/images`. No mega-HTML files; no heavy lib/framework for a simple feature.
4. **Static-first.** Prefer Astro static generation; don't turn statically-renderable content into pure client-side JS render. JS only for necessary interactions.
5. **i18n-ready — don't block it.** Don't scatter text deep in components; keep content data-driven; URL structure must allow future locales; img `alt` + meta title/description translatable; Header/Footer/CTA/category names language-switchable. (Don't add a heavy i18n lib unless truly needed.) Future locales contemplated: en/zh/ja/de/es.
6. **SEO.** Exactly one `<h1>` per page; sane h1/h2/h3 hierarchy; unique `<title>` + meta description per page; img `alt`; clean readable URLs; important content output in HTML (not JS-only); home/product/solution/industry pages all indexable.
7. **Performance (global audience: CN mainland, SEA, EU, US).** Compress images; optimize above-the-fold first; no gratuitous big JS libs; CSS animation over heavy animation libs; avoid CLS; smooth mobile; keep the homepage light.
8. **Industrial-tech visual** (工业 / 专业 / 克制 / 硬核 / 国际化 / B2B / 科技但不花哨). Reference QUALITY (never copy assets/copy/logo): Keyence, Cognex, Basler, LUCID Vision Labs, ABB Robotics, OMRON, SICK, ifm. AVOID: 电商大促风 / 小红书风 / 过度霓虹·粒子科技风 / 普通 SaaS 模板风 / 国内低端工业站风. (= existing §2 thinklucid rule + brand purple.)
9. **Don't over-engineer.** User is NOT a programmer; keep the project understandable + AI-maintainable. Avoid needless abstraction, heavy toolchains, unnecessary state management, premature backend/microservices, over-complex TS types, refactor-for-show. **Test: genuinely improves future maintenance → do it; just looks advanced + adds complexity → don't.**

**Future content columns (anticipate, don't build one-off-for-today):** Home · Products · Solutions · Industries · Resources · About · Contact.
- **Products:** Machine Vision · Industrial Cameras · Lenses · Lighting · 3D Vision · Robotics · AGV/AMR · Sensors · Automation Components.
- **Solutions:** Vision Inspection · Vision-Guided Robotics · Warehouse Automation · Factory Automation · Industrial AI · Cross-border Sourcing.
- **Industries:** Automotive · Electronics · Battery · Food & Packaging · Logistics · Metal Processing · Medical Devices · Agriculture.
- **Resources:** Blog · Application Notes · Case Studies · Technical Guides · Downloads · FAQ.

**Backend / forms:** stay an Astro static site for now; **no backend unless explicitly needed** (user system, auth, complex product filtering, CMS, payments, customer-data, CRM, form automation, product DB). Future options when needed: Supabase / PostgreSQL / Airtable / Sanity / Strapi / Directus / HubSpot / custom API — never added "to look advanced." **Inquiry forms** (Contact / Inquiry / Request Quote / Download Datasheet): clear fields, NOT fake front-end-only, ONE reusable component, leave hooks for email/CRM/DB/webhook, carry per-product source + trackable lead-source. Future fields: Name, Company, Email, Phone/WhatsApp, Country/Region, Industry, Interested Product, Project Description, Expected Quantity, Application Scenario. (Contact form already posts `/api/contact` → `contact-handler.mjs`.)

**✅ Pre-change checklist (run before EVERY edit):** 1) which component does this belong in? 2) should this content live in `src/data`? 3) reused later? 4) multilingual impact? 5) SEO impact? 6) mobile impact? 7) slows the homepage? 8) fits the industrial-brand visual? 9) harder to maintain? — **If existing structure is messy: tell the user first + propose SMALL incremental refactors, never a big uncontrolled rewrite.**

**📤 Report after EVERY change:** 1) files changed; 2) components added; 3) where data is maintained; 4) where image assets live; 5) mobile impact; 6) SEO impact; 7) `npm run build` passes?; 8) how to extend it next.

**Ideal vs CURRENT state (gradual; several deliberate — prefer ideal for NEW code, migrate existing only in small ANNOUNCED steps):**
- **Layouts:** `Layout.astro` already in `src/layouts/` ✓.
- **Components:** currently FLAT in `src/components/`; target = group into `common/ home/ product/ solution/`.
- **Styles:** CSS currently in `astro/public/*.css` (loaded via `pageCss`), not `src/styles/` — legacy-extracted; low-priority gradual target.
- **Data:** products in per-locale `products.{en,de,ja}.js` (DELIBERATE — drives build-time per-locale pages + `i18n-audit.py`; keep). `heroSlides.ts` exists; `navigation/solutions/industries/site` not yet extracted to `src/data` — extract when next touched.
- **URLs/i18n:** `/` (en) + `/de/` + `/ja/`, `build.format:'preserve'` byte-matching legacy. **Do NOT blindly switch to `/en/…`** — breaks indexed URLs / needs redirects.
- **Images:** product imagery at `public/product-images/` + cutouts `public/product-cutouts/` (user owns product imagery himself).
