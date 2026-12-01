/** GYUTRON workspace design system. Deliberately unlayered above legacy functional CSS. */
export const SAAS_STYLES = String.raw`
@font-face{font-family:Inter;src:url('/workspace-assets/fonts/inter-latin.woff2') format('woff2');font-style:normal;font-weight:100 900;font-display:swap}
/* Workspace foundation: canvas/surface → two levels; rule/shadow → edges and depth; radius-xs/sm/md/lg/full → tracks, controls, panels, dialogs, pills; space-1–7 and module/card/chart/group aliases → layout rhythm; type/leading/font-floor → typography; motion/ease → feedback; hue pairs → status and data; control tokens → topbar and selection. */
:root{
 --font-ui:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei UI","Microsoft YaHei",sans-serif;
 --font-mono:"SFMono-Regular",Consolas,"Liberation Mono",monospace;
 --ink:#252525;--muted:#697180;--subtle:#697180;--line:#eaeaea;--line-strong:#dddddd;
 --surface:#FFFFFF;--canvas:#F5F6F8;--rule:#E4E6EA;--rule-strong:#C9CDD4;
 --surface-hover:#f9f9f9;--sidebar:#f9f9f9;--sidebar-line:#e8e8e8;
 --shadow-1:0 1px 2px rgba(16,24,40,.06);--shadow-2:0 8px 24px rgb(36 36 36 / .10);
 --type-micro:11px;--type-micro-zh:12px;--type-body:13px;--type-panel:15px;--type-section:20px;--type-metric:32px;
 --admin-font-floor:var(--type-micro);
 --leading-micro:16px;--leading-body:20px;--leading-panel:22px;--leading-section:28px;--leading-metric:38px;
 --micro-ink:#626A77;--control-hover:#F3F4F6;--row-hover:#FAFAFB;
 --switch-off:#D5D8DE;--notice-alert:#D92D20;--focus-ring:0 0 0 3px rgba(124,58,237,.14);
 --violet-surface:var(--button-purple-light);--violet-ink:var(--button-purple-deep);
 --red-surface:#FFF0F2;--red-ink:#9F231B;
 --amber-surface:#FFF4DF;--amber-ink:#80530A;
 --teal-surface:#E9F7F3;--teal-ink:#12695D;
 --blue-surface:#EAF3FF;--blue-ink:#24518A;
 --success:#21734e;--danger:#ad3440;--warning:#8b661c;--side-width:232px;
 --radius-xs:2px;--radius-sm:4px;--radius-md:6px;--radius-lg:8px;--radius-full:999px;
 --space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-5:20px;--space-6:24px;--space-7:32px;
 --module-gap:var(--space-5);--card-gap:var(--space-4);--module-inset:var(--space-5);--module-body-gap:var(--space-4);
 --chart-legend-gap:var(--space-3);--group-heading-before:var(--space-5);--group-heading-after:var(--space-4);--group-row-gap:var(--space-3);
 --motion-fast:120ms;--motion-base:180ms;--nav-disclosure-motion:160ms;--ease:cubic-bezier(.2,.7,.2,1);
 --row-rule:#f0f0f2;--field-edge:#c8c9cf;--overlay-edge:#dedee3;--surface-inset:#f5f5f7;
 --shadow-xs:none;--shadow-popover:0 8px 28px rgb(36 36 36 / .12),0 1px 4px rgb(36 36 36 / .05);
 --shadow-dialog:0 24px 80px rgb(36 36 36 / .18),0 4px 16px rgb(36 36 36 / .06)
}
html:lang(zh){--admin-font-floor:var(--type-micro-zh)}
@media(max-width:759px){
 :root{--module-gap:var(--space-3);--card-gap:var(--space-3);--module-inset:var(--space-4);--module-body-gap:var(--space-3);--chart-legend-gap:var(--space-2);--group-heading-before:var(--space-3);--group-heading-after:var(--space-3);--group-row-gap:var(--space-2)}
}
html,body{font-family:var(--font-ui);font-size:14px;line-height:1.5;letter-spacing:-.01em;color:var(--ink);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
body{background:var(--canvas)}
.workspace-body{
 --font-ui:Arial,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei UI","Microsoft YaHei",sans-serif;
 --ink:#242424;--muted:#656b75;--subtle:#656b75;--line:#e5e6e9;--line-strong:#dbdbdb;
 --surface-hover:#f9f9f9;
 --workspace-action:#6016e8;--workspace-action-hover:#4e14bd;--workspace-action-soft:#f1eaff;
 --button-purple-deep:var(--workspace-action);--button-purple-light:var(--workspace-action-soft);
 --info-ink:#24518a;--info-surface:#eaf3ff;--data-blue:#2475d8;--data-cyan:#087d91;
 --success-ink:#21734e;--success-surface:#edf8f1;--warning-ink:#82560e;--warning-surface:#fff4df;
 --danger-ink:#a33240;--danger-surface:#fff0f2;--quiet-ink:#525963;--quiet-surface:#f3f4f5;
 color:var(--ink);letter-spacing:normal
}
button,input,select,textarea{font:inherit;letter-spacing:inherit;border-radius:0}
button,a,input,select,textarea,summary{transition:background-color var(--motion-fast) var(--ease),border-color var(--motion-fast) var(--ease),color var(--motion-fast) var(--ease),box-shadow var(--motion-fast) var(--ease)}
button:disabled{opacity:.5;cursor:not-allowed}
a{color:inherit}
h1,h2,h3{color:var(--ink);letter-spacing:-.025em;font-weight:600}
h1{font-size:28px;line-height:36px}h2{font-size:16px;line-height:24px}h3{font-size:14px;line-height:22px}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:3px}
.sidebar :focus-visible{outline-color:var(--button-purple-deep)}
input,select,textarea{min-height:38px;padding:8px 11px;border:1px solid var(--field-edge);background:var(--surface);color:var(--ink);font-size:14px;line-height:20px;box-shadow:none}
input:hover,select:hover,textarea:hover{border-color:#c6c6c6}
input:focus,select:focus,textarea:focus{border-color:var(--button-purple-deep);box-shadow:none}
input:focus-visible,select:focus-visible,textarea:focus-visible{outline-offset:-1px}
input::placeholder,textarea::placeholder{color:var(--subtle)}
input:disabled,select:disabled,textarea:disabled{background:#f7f7f7;color:#7b8391;box-shadow:none}
input[type=checkbox]{width:16px;min-height:16px;height:16px;padding:0;box-shadow:none;accent-color:var(--button-purple-deep)}
textarea{min-height:104px;line-height:22px;resize:vertical}
select{padding-right:30px}
:is(input,select,textarea)[aria-invalid=true]{border-color:var(--danger);background:#fffafb}
.field-error{font-size:12px;line-height:18px;color:var(--danger)}
.readonly-field{background:#f9f9f9}
svg{width:18px;height:18px}
.skip-link{border-radius:0;box-shadow:var(--shadow-popover);color:var(--button-purple-deep);font-weight:500}

/* Workspace frame and navigation */
.app-layout{display:grid;grid-template-columns:var(--side-width) minmax(0,1fr);min-height:100dvh}
.sidebar{position:fixed;inset:0 auto 0 0;width:var(--side-width);height:100dvh;display:flex;flex-direction:column;overflow:hidden;background:var(--sidebar);color:#696969;border:0;z-index:40;scrollbar-width:thin}
.sidebar-brand{display:none}
.sidebar-brand img{display:block;width:158px;height:auto;max-height:30px;object-fit:contain;object-position:left center}
.brand-caption{font-size:var(--admin-font-floor);line-height:14px;letter-spacing:.07em;color:var(--subtle);margin-top:3px}
/* Same opaque white as the official .site-header; preserve the original full logo. */
.workspace-brand{display:flex;align-items:center;justify-content:center;flex-shrink:0;width:calc(100% - 24px);min-height:56px;margin:12px 12px 14px;padding:12px;border:0;border-radius:0;background:#fff;text-decoration:none}
.workspace-brand img{display:block;width:100%;max-width:184px;height:auto;object-fit:contain}
.identity-avatar img{width:20px;height:20px;object-fit:contain}
.workspace-nav{display:flex;flex-direction:column;gap:2px;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:0 10px 12px}
.nav-section-label{font-size:var(--admin-font-floor);line-height:16px;letter-spacing:.06em;font-weight:600;color:var(--subtle);padding:0 10px;margin:6px 0 3px}
.nav-section-secondary{margin-top:10px;padding-left:10px}
.workspace-nav>a,.nav-group-items>a{display:flex;align-items:center;gap:10px;min-height:32px;padding:6px 10px;font-size:13px;line-height:20px;font-weight:450;color:#676767;border:0;border-radius:0;text-decoration:none}
.workspace-nav>a:hover,.nav-group-items>a:hover{background:#f0f0f0;color:var(--ink)}
.workspace-nav>a[aria-current=page],.nav-group-items>a[aria-current=page]{background:var(--button-purple-light);color:var(--button-purple-deep);font-weight:600;border:0}
.workspace-nav>a[aria-current=page] svg,.nav-group-items>a[aria-current=page] svg{color:var(--button-purple-deep)}
.workspace-nav svg,.nav-group-items svg{width:16px;height:16px;color:#7d8593;stroke-width:1.65}
.nav-count{font-size:var(--admin-font-floor);line-height:18px;padding:0 5px;min-width:19px;border-radius:0;background:#ececec;color:#6e6e6e;font-variant-numeric:tabular-nums}
[aria-current=page] .nav-count{background:hsl(261 100% 92.9411764706%);color:var(--button-purple-deep)}
.nav-group{margin-top:3px}
.nav-group-title{display:flex;align-items:center;gap:8px;min-height:32px;padding:6px 10px;list-style:none;border-radius:0;font-size:12px;line-height:20px;font-weight:500;color:var(--muted);cursor:pointer;user-select:none}
.nav-group-title::-webkit-details-marker{display:none}
.nav-group-title:hover{background:#f0f0f0;color:var(--ink)}
.nav-group-title svg{width:14px;height:14px;margin-left:auto;transition:transform var(--motion-fast) var(--ease)}
.nav-group[open]>.nav-group-title .nav-group-arrow svg{transform:rotate(90deg)}
.nav-group-items{display:flex;flex-direction:column;gap:2px;margin-top:4px}
.sidebar-footer{margin-top:auto;padding:9px 14px 0;border-top:1px solid var(--sidebar-line);flex-shrink:0}
.sidebar-footer>a{padding:8px 6px;font-size:12px;line-height:18px;color:var(--muted);border:0}
.sidebar-footer>a:hover{color:var(--ink)}
.sidebar-identity{padding:10px 0 12px;gap:8px}
.identity-avatar{width:28px;height:28px;border-radius:0;background:#ededed;color:#666666;font-size:var(--admin-font-floor);font-weight:600}
.sidebar-identity strong{font-size:12px;line-height:18px;font-weight:500;color:var(--ink)}
.sidebar-identity #sidebar-role{font-size:var(--admin-font-floor);line-height:15px;color:var(--muted)}
.signout-button{width:28px;height:28px;padding:4px;font-size:17px;color:var(--muted);border-radius:0}
.signout-button:hover{background:#ededed;color:var(--ink)}
.workspace-content{grid-column:2;min-width:0;margin:8px 8px 8px 0;min-height:calc(100dvh - 16px);background:var(--surface);border:1px solid var(--line);border-radius:0;overflow:clip}
.topbar{height:56px;min-height:56px;padding:0 28px;gap:16px;border-bottom:1px solid var(--rule);background:var(--surface);border-radius:0;box-shadow:none}
.breadcrumbs{gap:10px;font-size:13px;line-height:20px;min-width:0;color:var(--muted)}
.breadcrumbs strong{font-weight:500;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.breadcrumbs>span:first-child{color:var(--muted)}
kbd{font-family:var(--font-mono);font-size:var(--admin-font-floor);line-height:15px;padding:1px 4px;border:1px solid var(--line);border-radius:0;background:#fbfbfb;color:#697180;box-shadow:0 1px 0 var(--line)}
.icon-button{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:5px;border:1px solid transparent;border-radius:0;background:transparent;color:var(--muted);font-size:19px}
.icon-button:hover{background:var(--surface-hover);color:var(--ink);border-color:var(--line)}
.mobile-nav-toggle{display:none}
#workspace-main{padding:24px 28px 28px;min-width:0;flex:1}
#workspace-page{min-height:400px}
.page-heading{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:22px}
.page-heading .eyebrow{display:none}
.page-description{font-size:14px;line-height:22px;color:var(--muted);margin-top:5px;max-width:720px}
.heading-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.eyebrow{font-size:var(--admin-font-floor);line-height:16px;letter-spacing:.05em;font-weight:500;color:var(--muted)}
.workspace-footer{min-height:38px;margin-top:auto;padding:10px 28px;font-size:var(--admin-font-floor);line-height:18px;color:var(--subtle);border-top:1px solid var(--line);background:var(--surface)}


/* Actions, forms and shared states */
.button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:36px;padding:7px 12px;border:1px solid var(--line-strong);border-radius:0;background:var(--surface);color:#444444;font-size:13px;line-height:20px;font-weight:500;box-shadow:var(--shadow-xs);white-space:nowrap}
.button:hover{background:#f9f9f9;border-color:#cbcbcb;color:var(--ink)}
.button:active{background:#f1f1f1;box-shadow:none}
.button-primary{background:var(--button-purple-deep);border-color:var(--button-purple-deep);color:#fff;box-shadow:0 1px 2px rgb(38 24 66 / .12)}
.button-primary:hover{background:var(--button-purple-deep);border-color:var(--button-purple-deep);color:#fff;box-shadow:0 0 0 3px var(--button-purple-light)}
.button-primary:active{box-shadow:none}
.button-subtle{border-color:transparent;background:transparent;box-shadow:none;color:var(--muted)}
.button-subtle:hover{background:var(--surface-hover);border-color:var(--line);color:var(--ink)}
.button-danger{color:var(--danger);border-color:#e7cbd0;background:#fff;box-shadow:none}
.button-danger:hover{color:var(--danger);border-color:#d7a9b1;background:#fff7f8}
.button-small{min-height:30px;padding:4px 9px;font-size:12px;line-height:20px}
.button .plus{font-size:17px;font-weight:400;line-height:16px}
.text-link,.record-link{font-size:14px;line-height:20px;font-weight:500;color:var(--ink);border-radius:0}
.text-link{color:var(--button-purple-deep);font-size:13px}
.record-link:hover,.text-link:hover{color:var(--button-purple-deep);text-decoration:none}
.form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 20px}
.form-field{min-width:0;font-size:12px;line-height:18px;font-weight:500;color:#5c5c5c}
.form-field label,.form-field>label{display:block;margin-bottom:6px;font-size:12px;line-height:18px;font-weight:500}
.form-field input,.form-field select,.form-field textarea{font-size:14px;font-weight:400}
.form-field-wide{grid-column:1/-1}
.form-help,.section-note,.permission-note,.quote-editor-note>span:last-child{font-size:12px;line-height:19px;color:var(--muted);font-weight:400}
.form-help{display:block;margin-top:6px}
.required{color:var(--muted)}
.inline-boolean{font-size:13px;line-height:20px;gap:8px;align-items:center}
.inline-boolean input{flex:none}
.badge{display:inline-flex;align-items:center;justify-content:center;min-height:23px;padding:2px 7px;border:0;border-radius:0;background:#f7f7f7;color:#747474;font-size:var(--admin-font-floor);line-height:16px;font-weight:500;letter-spacing:0;white-space:nowrap}
.badge-active,.badge-won,.badge-done,.badge-completed,.badge-replied,.badge-approved,.badge-fulfilled,.badge-accepted,.badge-verified,.badge-ok{color:#297653;background:#eff8f3;border-color:#d9eade}
.badge-prospect,.badge-qualification,.badge-new,.badge-in_progress,.badge-reviewing,.badge-queued,.badge-processing,.badge-running,.badge-issued{color:#767676;background:hsl(261 66.6666666667% 96.4705882353%);border-color:hsl(261 56.0975609756% 91.9607843137%)}
.badge-proposal,.badge-negotiation,.badge-draft{color:var(--button-purple-deep);background:var(--button-purple-light);border-color:hsl(261 84.2105263158% 92.5490196078%)}
.badge-urgent,.badge-high,.badge-overdue,.badge-failed{color:#ac4b4b;background:#fcf1f1;border-color:#f0dddd}
.badge-inactive,.badge-lost,.badge-closed,.badge-spam,.badge-archived,.badge-low{color:#6e6e6e;background:#f5f5f5;border-color:#e8e8e8}
.error-banner,.info-banner{padding:12px 14px;border:1px solid #ecd5da;border-radius:0;background:#fff7f8;color:#963741;font-size:13px;line-height:21px;margin-bottom:16px}
.info-banner{border-color:hsl(261 68% 90.1960784314%);background:hsl(261 73.3333333333% 97.0588235294%);color:hsl(261 44.385026738% 36.6666666667%)}
.toast{max-width:460px;padding:12px 16px;border:1px solid #d9e5df;border-radius:0;background:#fff;color:#305f48;box-shadow:var(--shadow-popover);font-size:13px;line-height:21px}
.toast-error{border-color:#e8cfd5;color:var(--danger);background:#fffafb}
.loading-state{min-height:230px;border-radius:0}
.loading-bar{position:relative;display:block;width:120px;max-width:100%;height:3px;border-radius:0;background:var(--line);overflow:hidden;animation:none}
.loading-bar::after{content:"";position:absolute;inset:0 auto 0 0;width:40%;height:100%;background:var(--button-purple-deep);transform:translateX(75%)}
@keyframes workspace-loading-progress{from{transform:translateX(-100%)}to{transform:translateX(350%)}}
@media(prefers-reduced-motion:no-preference){.loading-bar::after{animation:workspace-loading-progress 1.1s linear infinite}}
.empty-state,.wb-empty{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-height:260px;padding:38px 40px;text-align:left;gap:0;background:var(--surface)}
.empty-state h2{font-size:18px;line-height:26px;font-weight:600;letter-spacing:-.02em;margin-bottom:7px}
.empty-state p{font-size:14px;line-height:22px;color:var(--muted);max-width:470px;margin:0}
.empty-state .button{margin-top:18px}
.empty-symbol,.empty-mark{display:none}
.empty-state.empty-state-compact{min-height:150px;padding:24px}
.empty-state.empty-state-command{min-height:160px;padding:24px}
.empty-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:18px}
.empty-actions .button{margin-top:0}

/* Lists and records */
.panel,.data-panel,.wb-panel,.quote-section{background:var(--surface);border:0;border-radius:0;box-shadow:none;overflow:hidden}
.panel-heading{min-height:55px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 20px;border-bottom:0;background:#fff}
.panel-heading h2,.wb-panel .panel-heading h2{font-size:15px;line-height:22px;font-weight:600}
.panel-heading p{font-size:12px;line-height:18px;color:var(--muted);margin-top:3px}
.panel-body,.wb-body{padding:20px}
.table-wrap{max-width:100%;overflow:auto;scrollbar-width:thin;background:#fff}
table{width:100%;border-collapse:separate;border-spacing:0;font-size:14px;line-height:20px}
th{height:40px;padding:10px 16px;background:#fbfbfb;color:#757575;border-bottom:1px solid var(--line);font-size:12px;line-height:18px;letter-spacing:0;text-transform:none;font-weight:500;text-align:left;white-space:nowrap}
td{height:48px;padding:12px 16px;border-bottom:1px solid #f1f1f1;font-size:14px;line-height:20px;vertical-align:middle;color:#4d4d4d}
tbody tr:last-child td{border-bottom:0}
tbody tr:hover td{background:hsl(261 66.6666666667% 98.8235294118%)}
.cell-primary{max-width:380px;min-width:200px;color:var(--ink)}
.cell-primary .record-link{font-weight:500;overflow-wrap:anywhere}
.cell-sub{font-size:12px;line-height:18px;color:var(--muted);margin-top:3px;overflow-wrap:anywhere}
.cell-mono,.code-label{font-family:var(--font-mono);font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);letter-spacing:0}
.cell-amount{font-size:14px;font-weight:500;color:#3d3d3d;font-variant-numeric:tabular-nums;white-space:nowrap}
td>.button+.button{margin-left:6px}
.cell-actions{padding-left:8px;padding-right:12px;width:45px}
.cell-actions .icon-button{width:28px;height:28px}
.owner-chip{display:inline-flex;align-items:center;gap:7px;font-size:12px;white-space:nowrap;color:#747474}
.owner-chip>span:first-child{width:23px;height:23px;display:grid;place-items:center;border-radius:0;background:#f3f3f3;color:#686868;font-size:var(--admin-font-floor);line-height:1;flex:none}
.table-footer{padding:12px 16px;border-top:0;font-size:12px;line-height:20px;background:#fff;color:var(--muted)}
.pagination{display:flex;align-items:center;gap:9px;font-size:12px}
.pagination .button{min-height:30px;padding:4px 9px;font-size:12px}
.filter-toolbar{gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 14px;padding:0}
.filter-group{gap:8px;align-items:center}
.search-field{min-width:220px;max-width:340px;flex:1}
.search-field input{height:36px;min-height:36px;padding-left:34px;padding-top:7px;padding-bottom:7px;font-size:13px}
.search-field svg{width:16px;height:16px;color:var(--subtle)}
.filter-select{height:36px;min-height:36px;padding-top:7px;padding-bottom:7px;font-size:13px;min-width:130px;max-width:220px}
.view-toggle{gap:4px;padding:0;border:0;border-radius:0;background:transparent;align-self:center}
.view-toggle button{min-height:36px;padding:6px 10px;font-size:12px;border-radius:0;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--muted)}
.view-toggle button[aria-pressed=true]{background:transparent;color:var(--button-purple-deep);border-bottom-color:var(--button-purple-deep);box-shadow:none}
.intake-tabs{display:flex;gap:4px;flex-wrap:wrap;border-bottom:1px solid var(--line);margin-bottom:16px;padding-bottom:10px}
.intake-tabs button{min-height:34px;padding:6px 12px;border:1px solid transparent;border-radius:0;font-size:13px;color:var(--muted);background:transparent}
.intake-tabs button[aria-pressed=true]{border-color:hsl(261 100% 92.5490196078%);background:var(--button-purple-light);color:var(--button-purple-deep);font-weight:500}
.intake-tabs button:hover{background:#f3f3f3}
.intake-export{display:inline-flex}
.intake-workspace .intake-tabs{margin:0 0 12px;padding:0 0 8px}
.intake-controls{display:flex;align-items:center;justify-content:space-between;gap:8px 16px;flex-wrap:wrap;padding:10px 16px;background:#fff}
.intake-queues{display:flex;align-items:center;flex-wrap:wrap;gap:2px 12px}
.intake-queues button{border:0;border-bottom:2px solid transparent;border-radius:0;background:transparent;color:var(--muted);min-height:36px;padding:6px 5px;font-size:13px;font-weight:500}
.intake-queues button:hover{color:var(--button-purple-deep);background:hsl(261 71.4285714286% 97.2549019608%)}
.intake-queues button[aria-pressed=true]{border-bottom-color:var(--button-purple-deep);color:var(--button-purple-deep);font-weight:650}
.intake-controls .filter-toolbar{margin:0;padding:0;min-width:0}
.intake-controls .filter-group{flex-wrap:wrap}
.intake-controls .filter-select{min-width:122px;max-width:190px}
.intake-results{transition:opacity 140ms ease}
.intake-results[aria-busy=true]{opacity:.52}
.intake-results .loading-state{min-height:180px}
@media(max-width:767px){.intake-controls{padding:10px 12px}.intake-controls .filter-toolbar{flex:1 1 100%}.intake-controls .filter-select{min-width:105px;max-width:100%}.intake-controls .filter-group>label:not(.search-field){min-width:0}.intake-queues button,.intake-controls .filter-select{min-height:44px}}
@media(prefers-reduced-motion:reduce){.intake-results{transition:none}}
.table-task-title{font-size:14px;line-height:20px;font-weight:500}
.task-check{width:17px;height:17px;border:1px solid var(--line-strong);border-radius:0}
.task-check.is-done{background:var(--button-purple-deep);border-color:var(--button-purple-deep);color:#fff}

/* Overview, pipeline and structured summaries */
.metric-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-bottom:22px;padding:0;border:0;background:transparent;box-shadow:none}
.metric-card{padding:18px;border:1px solid var(--line);border-radius:0;background:#fff;min-width:0}
.metric-label{font-size:12px;line-height:18px;font-weight:500;color:var(--muted)}
.metric-value{font-size:28px;line-height:36px;font-weight:600;letter-spacing:-.04em;margin:9px 0 3px;color:var(--ink);font-variant-numeric:tabular-nums}
.metric-detail{font-size:12px;line-height:18px;color:var(--subtle)}
.metric-alert .metric-value{color:var(--danger)}
.section-grid,.wb-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-bottom:20px}
.wb-grid>*{min-width:0}.wb-three{grid-template-columns:repeat(3,minmax(0,1fr))}
.stage-summary{gap:12px;padding:24px 20px 20px}
.stage-bar{border-radius:0;background:transparent}.stage-bar-chart{display:block;width:100%;height:4px}.stage-track{fill:var(--line)}.stage-fill{fill:var(--button-purple-deep)}
.stage-count{font-size:13px;line-height:20px;color:var(--micro-ink);font-variant-numeric:tabular-nums}
.stage-label{font-size:var(--admin-font-floor);line-height:16px;color:var(--muted);margin-top:9px}
.pipeline-totals{padding:14px 20px;font-size:12px;border-top:1px solid var(--line);background:#fcfcfc;gap:18px}
.pipeline-totals strong{font-size:15px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}
.list-stack{padding:0 20px}
.stack-item{min-height:68px;padding:15px 0;border-bottom:1px solid var(--line);gap:12px}
.stack-item:last-child{border-bottom:0}
.stack-title,.stack-main .record-link{font-size:14px;line-height:21px;font-weight:500}
.stack-meta,.stack-end{font-size:12px;line-height:18px;color:var(--muted)}
.stack-meta{margin-top:4px}.stack-end{gap:7px}
.activity-mark{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;background:hsl(261 100% 96.6666666667%);color:var(--button-purple-deep);border:0;border-radius:0;font-size:var(--admin-font-floor);flex:none}.activity-mark svg{width:16px;height:16px;stroke-width:1.65}.activity-mark::before,.activity-mark::after{content:none}
.notice-strip{padding:18px 20px;border:1px solid var(--line);border-radius:0;background:#fcfcfc;gap:20px;margin-top:20px}
.notice-strip h3{font-size:14px;line-height:22px}
.notice-strip p{font-size:13px;line-height:21px;color:var(--muted)}
.kanban{display:grid;grid-template-columns:repeat(6,minmax(240px,1fr));gap:14px;align-items:start;overflow-x:auto;max-width:100%;padding-bottom:14px;scrollbar-width:thin}
.kanban-column{background:transparent;border:0;border-radius:0;min-width:0;padding:0}
.kanban-heading{padding:6px 5px 13px;font-size:13px;line-height:20px;font-weight:500;gap:8px}
.kanban-count{font-size:var(--admin-font-floor);color:var(--muted);border-radius:0;background:#eeeeee;padding:1px 5px}
.kanban-cards{gap:9px}
.deal-card{padding:16px;border:0;border-radius:0;background:#fff;box-shadow:none}
.deal-card:hover{background:hsl(261 100% 98.6274509804%);box-shadow:none}
.deal-card .record-link{font-size:13px;line-height:20px}
.deal-customer,.deal-meta{font-size:12px;line-height:18px;color:var(--muted)}
.deal-amount{font-size:14px;line-height:20px;font-weight:600;margin-top:14px;font-variant-numeric:tabular-nums}
.kanban-empty{padding:18px 10px;border:1px dashed #e2e2e2;border-radius:0;font-size:12px;line-height:20px;color:var(--subtle)}

/* Record and command dialogs */
html{scrollbar-gutter:stable}
html:has(.record-dialog[open],.crm-tool-dialog[open],.confirmation-dialog[open],.workspace-notification-dialog[open]){overflow:hidden}
dialog{color:var(--ink);background:#fff;border:1px solid var(--overlay-edge);border-radius:0;box-shadow:var(--shadow-dialog)}
dialog::backdrop{background:hsl(261 31.3432835821% 13.137254902% / .32);backdrop-filter:blur(2px)}
dialog[open]{animation:workspace-dialog-enter var(--motion-fast) var(--ease)}
.record-dialog{width:660px;max-width:calc(100vw - 40px);max-height:calc(100dvh - 64px);padding:0}
.record-dialog:not(.record-workspace-dialog){overflow:hidden}
.record-dialog:not(.record-workspace-dialog) #dialog-content{display:flex;flex-direction:column;min-height:0;max-height:inherit;overflow:hidden}
.record-dialog:not(.record-workspace-dialog) #dialog-content>form{display:flex;flex:1 1 auto;flex-direction:column;min-height:0;max-height:inherit;overflow:hidden}
.record-dialog:not(.record-workspace-dialog) .dialog-heading,.record-dialog:not(.record-workspace-dialog) .dialog-footer{flex:none;position:static}
.record-dialog:not(.record-workspace-dialog) .dialog-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
.record-workspace-dialog{width:min(1040px,calc(100vw - 48px));max-width:calc(100vw - 48px)}
.dialog-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;padding:22px 24px 18px;border:0;background:#fff}
.dialog-heading h2{font-size:20px;line-height:28px;font-weight:600;letter-spacing:-.025em;overflow-wrap:anywhere}
.dialog-heading .eyebrow{font-size:var(--admin-font-floor);line-height:15px;letter-spacing:.06em;margin-bottom:5px;color:var(--subtle)}
.detail-subtitle{font-size:12px;line-height:18px;color:var(--muted);margin-top:4px;overflow-wrap:anywhere}
.dialog-body{padding:22px 24px}
.dialog-footer{display:flex;align-items:center;gap:8px;padding:14px 24px;border:0;background:#fcfcfc}
.footer-right{margin-left:auto;gap:8px}
.detail-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin:0}
.record-workspace-dialog .detail-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:18px 22px}
.detail-grid dt{font-size:12px;line-height:18px;color:var(--muted);font-weight:400;margin-bottom:5px}
.detail-grid dd{font-size:14px;line-height:21px;font-weight:500;color:#464646;margin:0;overflow-wrap:anywhere}
.detail-grid .property-wide{grid-column:1/-1}
.record-actionbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:22px;flex-wrap:wrap}
.record-actionbar .heading-actions{gap:8px}
.record-actionbar .button{min-height:32px;font-size:12px;padding:5px 10px}
.detail-notes,.detail-activities{border-top:1px solid var(--line);padding-top:20px;margin-top:22px}
.detail-notes h3,.detail-activities h3{font-size:14px;line-height:22px;margin-bottom:12px}
.detail-notes p,.note-copy{font-size:14px;line-height:23px;white-space:pre-wrap;color:#676767}
#support-reply-preview:not([hidden]){display:grid;gap:10px;margin:12px 0 20px;padding-top:14px}
#support-reply-preview h3,#support-reply-preview dl,#support-reply-preview p{margin:0}
#support-reply-preview .button{justify-self:start}
#support-reply-preview textarea{width:100%;min-width:0}
@media(max-width:540px){#support-reply-preview .detail-grid{grid-template-columns:minmax(0,1fr);gap:8px}#support-reply-preview .property{min-width:0}#support-reply-preview .property dd{overflow-wrap:anywhere}}
.detail-tabs,.record-tabs{display:flex;align-items:center;gap:18px;min-height:44px;border-bottom:1px solid var(--line);margin-bottom:20px}
.detail-tabs button,.record-tab{padding:12px 0 10px;border:0;border-bottom:2px solid transparent;border-radius:0;background:transparent;font-size:13px;color:var(--muted)}
.detail-tabs button[aria-selected=true],.record-tab[data-active=true]{border-bottom-color:var(--button-purple-deep);color:var(--button-purple-deep);font-weight:500}
.confirmation-dialog{width:430px;max-width:calc(100vw - 32px);padding:0;margin:18vh auto;border-radius:0}
.confirmation-dialog .dialog-heading h2{font-size:18px;line-height:26px}
.confirmation-dialog .dialog-body{font-size:14px;line-height:23px}
.command-dialog{--command-max-height:min(520px,calc(100dvh - 96px));position:fixed;z-index:100;inset:64px 24px auto auto;width:min(480px,calc(100vw - 32px));max-width:calc(100vw - 32px);height:auto;max-height:var(--command-max-height);min-height:0;padding:0;margin:0;border:1px solid var(--line);border-radius:0;overflow:hidden;box-shadow:0 8px 24px rgb(36 36 36 / .18)}
.command-dialog[open]{display:flex;flex-direction:column;animation:workspace-search-enter var(--motion-fast) var(--ease)}
.command-dialog::backdrop{background:rgb(31 23 44 / .08);backdrop-filter:none}
.command-header{position:static;display:flex;align-items:center;flex:0 0 auto;min-height:60px;padding:12px 16px;border:0;background:var(--surface-inset);gap:12px}
.command-header input{min-height:36px;font-size:15px;box-shadow:none;background:transparent;border:0;padding:6px 0}
.command-header input:focus{box-shadow:none}
.command-header input{flex:1;min-width:0}
.command-header .icon-button{flex:none}
.command-results{position:static;flex:1 1 auto;min-height:0;max-height:calc(var(--command-max-height) - 108px);padding:7px;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin;background:#fff}
.command-group-label{padding:10px 10px 6px;color:var(--subtle);font-size:var(--admin-font-floor);line-height:18px;font-weight:500}
.command-result{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:42px;width:100%;padding:9px 11px;border:0;border-radius:0;background:#fff;font-size:14px;line-height:21px;color:#4d4d4d;text-align:left}
.command-result>span{min-width:0;overflow-wrap:anywhere}
.command-result:hover,.command-result:focus-visible{background:var(--button-purple-light);color:var(--button-purple-deep)}
.command-result small{max-width:42%;min-width:0;font-size:12px;line-height:18px;color:var(--muted);overflow-wrap:anywhere;text-align:right}
.command-footer{position:static;inset:auto;display:flex;align-items:center;justify-content:space-between;gap:12px;flex:0 0 auto;min-height:42px;width:auto;padding:10px 16px;font-size:var(--admin-font-floor);line-height:18px;color:var(--subtle);border-top:1px solid var(--line);background:#fcfcfc}

/* Saved views, contacts and bulk tools */
.crm-viewbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:0 0 12px;margin:0 0 12px;border-bottom:1px solid var(--line)}
.crm-viewtabs,.crm-list-actions{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.crm-viewtabs button{min-height:34px;padding:6px 10px;border:1px solid transparent;border-radius:0;background:transparent;color:var(--muted);font-size:13px;line-height:20px;font-weight:500}
.crm-viewtabs button:hover{background:var(--surface-hover);color:var(--ink)}
.crm-viewtabs button[aria-pressed=true]{background:var(--button-purple-light);color:var(--button-purple-deep);border-color:hsl(261 82.8571428571% 93.137254902%)}
.crm-viewbar .button{min-height:32px;padding:5px 10px;font-size:12px;line-height:20px}
.crm-bulkbar,.wb-bulkbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:10px 14px;margin-bottom:12px;border:1px solid hsl(261 85% 92.1568627451%);border-radius:0;background:hsl(261 100% 97.6470588235%);color:hsl(261 42.2459893048% 36.6666666667%);font-size:13px}
.crm-bulkbar strong,.wb-bulkbar strong{font-size:13px;font-weight:500}
.crm-selection-cell input,.wb-select{width:16px;height:16px;accent-color:var(--button-purple-deep)}
.crm-tool-dialog{width:min(620px,calc(100vw - 40px));max-height:calc(100dvh - 64px);padding:0;border:1px solid var(--line);border-radius:0;box-shadow:var(--shadow-dialog);background:#fff;overflow:auto}
.crm-tool-dialog .form-field input,.crm-tool-dialog .form-field select,.crm-tool-dialog .form-field textarea{min-height:38px;padding:8px 11px;border:1px solid var(--line-strong);border-radius:0;font-size:14px;line-height:20px}
.crm-tool-dialog .form-field textarea{min-height:104px}
.crm-tool-dialog input[type=checkbox]{width:16px;min-height:16px;height:16px;padding:0}
.crm-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.crm-columns label{font-size:14px;line-height:22px}
.crm-record-workspace{border-top:1px solid var(--line);margin-top:24px;padding-top:20px}
.crm-related-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}
.crm-related-heading h3{font-size:14px;line-height:22px;font-weight:600}
.crm-related-heading h3 small{font-size:12px;color:var(--muted);font-weight:400;margin-left:4px}
.crm-related-heading .button,.crm-contact-row .button{min-height:30px;padding:4px 8px;font-size:12px;line-height:20px}
.crm-contact-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:13px 0;border-bottom:1px solid #f1f1f1}
.crm-contact-row strong{font-size:14px;line-height:21px;font-weight:500}
.crm-contact-row small{font-size:12px;line-height:18px;color:var(--muted);margin-top:3px}
.crm-contact-row a{color:#747474}
.crm-contact-row a:hover{color:var(--button-purple-deep)}
.crm-primary-label{font-size:var(--admin-font-floor);line-height:17px;font-weight:500;letter-spacing:0;padding:1px 5px;border:1px solid hsl(261 84.6153846154% 92.3529411765%);border-radius:0;background:hsl(261 100% 97.8431372549%);color:var(--button-purple-deep);margin-left:7px}
.crm-related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;margin-top:24px}
.crm-related-row{padding:11px 0;border:0;border-bottom:1px solid #f1f1f1;border-radius:0;background:#fff}
.crm-related-row:hover{background:hsl(261 100% 98.6274509804%);color:var(--button-purple-deep)}
.crm-related-row span{font-size:14px;line-height:21px;font-weight:500}
.crm-related-row small{font-size:12px;line-height:18px;color:var(--muted);margin-top:4px}
.crm-related-empty,.crm-related-loading{font-size:13px;line-height:21px;color:var(--muted);padding:12px 0}
.crm-view-error{font-size:12px;line-height:19px;color:var(--danger)}
.crm-result-list{max-height:350px;font-size:13px;line-height:22px;padding-left:20px}

/* Analytics, imports, reports and business assistant */
.wb-toolbar{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;margin-bottom:18px}
.wb-toolbar .form-field{min-width:140px;flex:1}
.wb-toolbar .form-field input,.wb-toolbar .form-field select{min-height:36px;padding:7px 10px;font-size:13px;border:1px solid var(--line-strong);border-radius:0;background:#fff}
.wb-toolbar .button{min-height:36px}
.wb-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid var(--line);border-radius:0;background:#fff;margin-bottom:20px;overflow:hidden}
.wb-kpi{min-width:0;padding:19px 20px;border-right:1px solid var(--line)}
.wb-kpi:last-child{border-right:0}
.wb-kpi small{font-size:12px;line-height:19px;color:var(--muted);font-weight:500}
.wb-kpi strong{display:block;font-size:28px;line-height:36px;font-weight:600;letter-spacing:-.035em;margin:10px 0 5px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.wb-kpi span{font-size:var(--admin-font-floor);line-height:18px;color:var(--subtle)}
.wb-properties{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 24px;margin:0;padding:20px}
.wb-properties dt{font-size:12px;line-height:18px;font-weight:400;color:var(--muted);margin-bottom:5px}
.wb-properties dd{font-size:14px;line-height:22px;font-weight:500;color:#464646;margin:0;overflow-wrap:anywhere}
.wb-report{max-width:1000px;margin:0 auto;padding:32px 36px;border:1px solid var(--line);border-radius:0;background:#fff;font-size:14px;line-height:1.8}
.wb-report h1{font-size:26px;line-height:34px;margin-bottom:20px}
.wb-report h2{font-size:18px;line-height:26px;padding-top:22px;margin:26px 0 12px;border-top:1px solid var(--line)}
.wb-report h3{font-size:15px;line-height:24px;margin:18px 0 8px}
.wb-report p{font-size:14px;line-height:25px;color:#606060;white-space:pre-wrap;margin:9px 0;overflow-wrap:anywhere}
.wb-report-bullet{padding-left:16px}
.wb-code{font-family:var(--font-mono);font-size:12px;line-height:20px;white-space:pre-wrap;overflow-wrap:anywhere;color:#6e6e6e}
.wb-import-file{padding:18px;border:1px dashed #d4d4d4;border-radius:0;background:#fbfbfb}
.wb-mapping-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
.wb-mapping-grid select{padding:8px 10px;font-size:14px;min-height:38px;border:1px solid var(--line-strong);border-radius:0}
.wb-stepbar{display:flex;gap:0;margin:0 0 20px;border-bottom:1px solid var(--line)}
.wb-stepbar li{padding:12px 16px;font-size:13px;line-height:20px;color:var(--muted)}
.wb-stepbar .is-current{font-weight:500;color:var(--button-purple-deep);border-bottom:2px solid var(--button-purple-deep)}
.wb-import-actions{margin-top:18px}
.wb-trend{display:block;width:100%;height:220px}
.wb-trend-line{stroke:var(--button-purple-deep);stroke-width:2.2}
.wb-trend-dot{fill:var(--button-purple-deep)}
.wb-trend-axis{stroke:#f0f0f0;stroke-width:1}
.wb-trend-labels{padding:0 20px 16px;font-size:var(--admin-font-floor);color:var(--subtle)}
.wb-link-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 12px}
.wb-link-row .text-link{font-size:12px}
.wb-chat{display:grid;grid-template-columns:230px minmax(0,1fr);align-items:start;gap:18px}
.wb-chat>.data-panel{border-radius:0}
.wb-chat>.data-panel .wb-list{max-height:max(160px,calc(100dvh - 290px));overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
.wb-chat-main{min-width:0;background:#fff;border:0;border-radius:0;overflow:hidden}
.wb-chat-messages{padding:24px;min-height:340px;max-height:61dvh;overflow-y:auto;scrollbar-width:thin}
.wb-message{max-width:min(100%,780px);margin:0 0 25px}
.wb-message-user{margin-left:auto;max-width:min(90%,720px);padding:13px 16px;border:0;border-radius:0;background:hsl(261 100% 97.4509803922%)}
.wb-message small{font-size:var(--admin-font-floor);line-height:17px;font-weight:500;color:var(--subtle)}
.wb-message p{font-size:14px;line-height:24px;color:#5b5b5b;margin:10px 0;white-space:pre-wrap;overflow-wrap:anywhere}
.wb-answer h1,.wb-answer h2{font-size:16px;line-height:24px;margin:20px 0 8px}
.wb-answer h3{font-size:14px;line-height:23px;margin:16px 0 8px}
.wb-citations{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.wb-citation{padding:4px 7px;border:1px solid hsl(261 66.6666666667% 91.7647058824%);border-radius:0;background:hsl(261 100% 98.6274509804%);color:var(--button-purple-deep);font-size:var(--admin-font-floor);line-height:17px}
.wb-citation:hover{background:var(--button-purple-light);border-color:hsl(261 84.375% 87.4509803922%)}
.wb-chat-form{padding:18px 20px;border-top:0;background:#fcfcfc}
.wb-chat-form textarea{min-height:82px;padding:11px 13px;border:1px solid var(--line-strong);border-radius:0;font-size:14px;line-height:22px;background:#fff}
.wb-chat-controls{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:12px}
.wb-chat-controls>div{display:flex;flex-wrap:wrap;gap:8px 16px}
.wb-chat-controls .inline-boolean{font-size:12px}
.wb-muted{font-size:12px;line-height:20px;color:var(--muted)}
.wb-chat-form details{margin-top:12px}
.wb-chat-form details summary{font-size:12px;line-height:20px;color:var(--muted);cursor:pointer}
.wb-list-item{padding:14px 16px;border:0;background:#fff}
.wb-list-item:hover,.wb-list-item[aria-current=true]{background:hsl(261 100% 97.4509803922%)}
.wb-list-item strong{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;max-width:100%;font-size:13px;line-height:20px;font-weight:500}
.wb-list-item small{font-size:var(--admin-font-floor);line-height:17px;color:var(--subtle);margin-top:5px}
.wb-running{padding:12px 15px;border:1px solid hsl(261 84.2105263158% 92.5490196078%);border-radius:0;background:hsl(261 100% 97.6470588235%);font-size:13px;line-height:22px;color:hsl(261 42.2459893048% 36.6666666667%)}
.wb-data-note{padding:13px 18px;border-top:1px solid var(--line);background:#fbfbfb;font-size:12px;line-height:20px;color:var(--muted)}
.wb-viewbar{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:16px}
.wb-viewbar select{min-height:34px;padding:6px 10px;font-size:13px;border:1px solid var(--line-strong);border-radius:0}
.wb-column-menu{gap:14px;padding:16px;border:1px solid var(--line);border-radius:0}
.wb-column-menu label{font-size:13px;line-height:20px}

/* Quotation workspace */
.quote-back{display:inline-flex;align-items:center;gap:7px;font-size:12px;line-height:20px;color:var(--muted);margin-bottom:16px}
.quote-back:hover{color:var(--button-purple-deep)}
.quote-editor-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.quote-editor-layout{display:grid;grid-template-columns:minmax(0,1fr) 290px;align-items:start;gap:22px}
.quote-editor-main{min-width:0}
.quote-section{margin-bottom:20px}
.quote-section .panel-heading{padding:15px 20px}
.quote-editor-layout .panel-body{padding:20px}
.quote-contact-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0}
.quote-contact-column{padding:20px}
.quote-contact-column+div{border-left:1px solid var(--line)}
.quote-editor-summary{position:sticky;top:80px;min-width:0}
.quote-total-list{margin:0;padding:20px}
.quote-total-list>div{padding:8px 0;font-size:13px;line-height:21px;gap:16px}
.quote-total-list dt{color:var(--muted)}
.quote-total-list dd{font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;color:var(--ink)}
.quote-total-final{border-top:1px solid var(--line);margin-top:12px;padding-top:17px}
.quote-total-final dt{font-size:13px;color:var(--ink);font-weight:600}
.quote-total-final dd{font-size:24px;line-height:32px;font-weight:600;letter-spacing:-.03em}
.quote-calculation-state{padding:11px 20px;border-top:1px solid var(--line);font-size:12px;line-height:20px;color:var(--muted)}
.quote-calculation-error{color:var(--danger);background:#fff8f9}
.quote-editor-note{padding:17px 4px;font-size:12px;line-height:20px;color:var(--muted)}
.quote-editor-note .badge{margin-bottom:7px}
.quote-lines th{height:39px;padding:10px 12px;font-size:12px}
.quote-lines td{padding:12px;vertical-align:top;font-size:14px}
.quote-lines input,.quote-lines textarea{min-height:38px;padding:8px 10px;font-size:14px;line-height:20px}
.quote-line-index{color:var(--subtle);font-size:12px}
.quote-line-description input{min-height:32px;padding:5px 8px;font-size:12px;border-color:var(--line);background:#fafafa;margin-bottom:6px}
.quote-line-description textarea{min-height:70px}
.quote-line-total strong{display:block;padding-top:9px;font-size:14px;line-height:21px;font-weight:500;font-variant-numeric:tabular-nums}
.quote-line-remove .icon-button{width:28px;height:34px;font-size:18px}
.quote-lines-footer{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:13px 18px;border-top:1px solid var(--line);background:#fcfcfc}
.quote-lines-footer>span{max-width:280px;font-size:12px;line-height:19px;color:var(--muted)}
.quote-adjustment-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.quote-mobile-label{font-size:12px;line-height:18px;color:var(--muted);margin-bottom:5px}
.quote-field-errors{font-size:12px;line-height:20px}
.quote-document{max-width:1100px;padding:32px 36px;margin-top:20px;border:0;border-radius:0;background:#fff}
.quote-document-header{display:flex;justify-content:space-between;align-items:flex-start;gap:28px;padding-bottom:24px;border-bottom:1px solid var(--line-strong)}
.quote-document-header h2{font-size:26px;line-height:34px;font-weight:600;margin-bottom:8px}
.quote-document-header .eyebrow{font-size:var(--admin-font-floor);line-height:18px;margin-bottom:10px}
.quote-document-status>span:nth-child(2){font-size:12px;line-height:20px;letter-spacing:0;margin-top:9px}
.quote-document-status p{font-size:12px;line-height:19px;color:var(--muted);margin-top:7px}
.quote-document-contacts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:36px;padding:26px 0}
.quote-document-contacts h3,.quote-shipping-address h3,.quote-terms h3{font-size:12px;line-height:19px;letter-spacing:0;text-transform:none;color:var(--muted);font-weight:500;margin-bottom:10px}
.quote-document-contacts strong{font-size:15px;line-height:23px;font-weight:600;margin-bottom:7px}
.quote-document-contacts p,.quote-shipping-address p{font-size:13px;line-height:22px;color:#6c6c6c}
.quote-read-lines{border:0;border-radius:0;overflow:auto}
.quote-read-lines th{font-size:12px;padding:10px 14px}
.quote-read-lines td{font-size:14px;padding:14px;line-height:22px}
.quote-read-description strong{font-weight:500}
.quote-document-bottom{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:42px;margin-top:26px}
.quote-terms p{font-size:13px;line-height:23px;color:#6c6c6c}
.quote-document-footer{display:flex;justify-content:space-between;gap:20px;border-top:1px solid var(--line);margin-top:28px;padding-top:15px;font-size:12px;line-height:20px;color:var(--muted)}
.quote-related-links{display:flex;gap:14px;flex-wrap:wrap;margin:16px 0}
.quote-related-links button{font-size:13px;line-height:21px;color:var(--button-purple-deep)}
.quote-supplement-note{margin-top:20px}
.quote-supplement-note h2{font-size:14px;line-height:22px;margin-bottom:10px}
.quote-filter-context{gap:10px;margin-bottom:14px;font-size:12px;line-height:20px}
.quote-filter-context .button{min-height:28px;padding:3px 8px;font-size:12px}
.quote-print-language{font-size:12px;line-height:20px;color:var(--muted)}

/* Settings and notifications */
.settings-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.settings-section{padding:20px;border:0;border-radius:0;background:#fff}
.settings-section h2{font-size:16px;line-height:24px}
.settings-description{font-size:13px;line-height:22px;color:var(--muted);margin-top:6px}
.settings-properties{gap:20px;margin:0;border:0;background:transparent}
.property dt{font-size:12px;line-height:18px;color:var(--muted);margin-bottom:5px}
.property dd{font-size:14px;line-height:22px;color:#4e4e4e}
.workspace-notification-dialog{position:fixed;inset:67px 20px auto auto;margin:0;width:440px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 95px);padding:0;border:1px solid var(--line);border-radius:0;background:#fff;box-shadow:var(--shadow-popover);overflow:auto}
.workspace-notification-dialog[open]{display:flex;flex-direction:column;overflow:hidden}
.workspace-notification-header,.workspace-notification-toolbar{flex:none}
.workspace-notification-scroll{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
.workspace-notification-meta button{display:inline-flex;align-items:center;gap:5px;min-height:28px}
@media(pointer:coarse),(max-width:767px){.workspace-notification-toolbar .button,.workspace-notification-meta button{min-height:44px}}
.workspace-notification-header{padding:18px 20px 12px;border:0}
.workspace-notification-header h2{font-size:16px;line-height:24px}
.workspace-notification-toolbar{padding:10px 20px;border:0;background:var(--surface-inset);font-size:12px;line-height:20px}
.workspace-notification-toolbar .button{min-height:28px;font-size:12px;padding:3px 8px}
.workspace-notification-item{padding:15px 20px;border-bottom:1px solid var(--line);background:#fff}
.workspace-notification-item.is-unread{background:#f4efff}
.workspace-notification-kind{display:flex;align-items:center;gap:7px}
.workspace-notification-item.is-unread .workspace-notification-kind::before{
 content:"";flex:none;width:6px;height:6px;border-radius:var(--radius-full);background:var(--button-purple-deep)
}
.workspace-notification-kind .ui-icon{width:14px;height:14px;vertical-align:middle}
.workspace-notification-kind{font-size:var(--admin-font-floor);line-height:17px;letter-spacing:.02em;color:hsl(261 34.0101522843% 38.6274509804%);font-weight:500}
.workspace-notification-link{font-size:13px;line-height:21px;font-weight:500;color:#4c4c4c;border-radius:0}
.workspace-notification-link:hover{color:var(--button-purple-deep)}
.workspace-notification-body{font-size:12px;line-height:20px;color:var(--muted);margin-top:5px}
.workspace-notification-meta{font-size:var(--admin-font-floor);line-height:18px;color:var(--subtle);margin-top:7px}
.workspace-notification-empty{padding:30px 20px;font-size:13px;line-height:22px;color:var(--muted)}
.workspace-notification-footer{padding:11px 20px;font-size:var(--admin-font-floor);line-height:18px;color:var(--subtle);background:#fcfcfc;border-top:1px solid var(--line)}
.workspace-notification-error{padding:14px 20px;font-size:13px;line-height:21px;color:var(--danger)}

/* Password access */
.login-body{background:#f3f3f4;color:var(--ink);font-family:var(--font-ui)}
.login-layout{display:grid;grid-template-columns:minmax(0,400px);align-items:center;justify-content:center;gap:0;width:100%;max-width:none;min-height:100dvh;margin:auto;padding:64px 24px;background:transparent}
.login-brand-panel{display:none}
.login-brand-panel::before,.login-system-lines{display:none}
.login-wordmark{display:block;width:174px;height:auto;object-fit:contain;margin:0 0 28px}.login-wordmark img{display:block;width:100%;height:auto;object-fit:contain}.login-form-container>h2{font-size:26px;line-height:34px;font-weight:600;letter-spacing:-.025em;margin:0 0 8px}.login-form-container>.eyebrow{font-size:var(--admin-font-floor);line-height:18px;color:var(--subtle);margin-bottom:8px}.login-intro{font-size:14px;line-height:23px;color:var(--muted);margin:0}.login-language{position:fixed;right:26px;top:22px;display:flex;gap:5px;align-items:center}.login-language a{padding:6px 10px;border:1px solid transparent;border-radius:0;font-size:12px;line-height:20px;color:var(--muted)}.login-language a:hover{background:#f0f0f0;color:var(--ink)}.login-language a[aria-current=page]{background:var(--button-purple-light);color:var(--button-purple-deep)}
.login-brand-copy{max-width:420px}
.login-brand-copy h1{font-size:36px;line-height:44px;font-weight:600;letter-spacing:-.035em;color:var(--ink)}
.login-brand-copy p{font-size:15px;line-height:25px;color:var(--muted);margin-top:18px;max-width:360px}
.login-brand-footer{font-size:var(--admin-font-floor);line-height:18px;color:var(--subtle);letter-spacing:.08em}
.login-form-panel{display:block;min-height:0;padding:32px;border:0;border-radius:0;background:#fff;box-shadow:none}
.login-form-container{width:100%;max-width:none;margin:0;padding:0}
.login-intro h2{font-size:26px;line-height:34px;font-weight:600;letter-spacing:-.025em}
.login-intro p{font-size:14px;line-height:23px;color:var(--muted);margin-top:8px}
.login-intro .eyebrow{font-size:var(--admin-font-floor);line-height:18px;color:var(--subtle);margin-bottom:10px}
.login-form{display:flex;flex-direction:column;gap:16px;margin-top:24px}
.login-form label{display:flex;flex-direction:column;gap:7px;margin:0;font-size:13px;line-height:20px;font-weight:500;color:#5d5d5d}
.login-form input{min-height:42px;font-size:15px;padding:10px 12px}
.login-submit{width:100%;min-height:40px;font-size:14px;border-radius:0;margin-top:4px}
.login-help,.login-back,.login-legal{font-size:12px;line-height:20px;color:var(--muted)}
.login-back{display:inline-block;margin-top:22px}
.login-back:hover{color:var(--button-purple-deep)}
.login-legal{position:static;display:flex;align-items:center;justify-content:space-between;gap:16px;margin:24px 0 0;padding-top:4px;border-top:0;font-size:var(--admin-font-floor);line-height:18px;color:var(--subtle)}

@keyframes workspace-dialog-enter{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@media(min-width:1600px){.quote-editor-layout{grid-template-columns:minmax(0,1fr) 300px;gap:24px}}
@media(max-width:1300px){.metric-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.quote-editor-layout{grid-template-columns:minmax(0,1fr)}.quote-editor-summary{position:static;display:grid;grid-template-columns:1fr 1fr;gap:20px}.quote-editor-note{padding:18px 8px}.wb-chat{grid-template-columns:205px minmax(0,1fr)}.wb-three{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:1100px){.search-trigger{min-width:170px}.wb-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.wb-kpi:nth-child(2){border-right:0}.wb-kpi:nth-child(-n+2){border-bottom:1px solid var(--line)}.wb-properties{gap:18px}.quote-lines th:nth-child(3){width:70px}.quote-lines th:nth-child(4){width:70px}.quote-lines th:nth-child(5){width:112px}.quote-lines th:nth-child(6){width:120px}}
@media(max-width:1024px){
 .app-layout{display:block;min-height:100dvh}.sidebar{width:232px;max-width:calc(100vw - 48px);transform:translateX(-100%);transition:transform var(--motion-fast) var(--ease);box-shadow:none;z-index:50}.sidebar.is-open{transform:translateX(0);box-shadow:var(--shadow-popover)}
 .sidebar-overlay{background:hsl(261 31.3432835821% 13.137254902% / .28);backdrop-filter:blur(1px)}.workspace-content{width:100%;min-height:100dvh;margin:0;border:0;border-radius:0;overflow:clip}.topbar{padding:0 22px;border-radius:0;height:56px;gap:12px}.mobile-nav-toggle{display:inline-flex;width:44px;height:44px;border-radius:0;border:1px solid var(--line);background:#fff;font-size:18px;color:var(--muted);align-items:center;justify-content:center;padding:4px}
 #workspace-main{padding:22px}.workspace-footer{padding-left:22px;padding-right:22px}.breadcrumbs{font-size:13px;gap:8px}.search-trigger{min-width:44px;width:44px;height:44px;padding:12px;justify-content:center}.search-trigger>span,.search-trigger kbd{display:none}.workspace-notification-trigger{width:44px;height:44px;padding:12px}.language-label select{min-height:44px;height:44px}.workspace-nav>a,.nav-group-items>a{min-height:44px;padding:12px 10px}.nav-group-title{min-height:44px;padding:12px 10px}.topbar-actions{gap:7px}.page-heading{margin-bottom:20px;gap:16px}.page-heading h1{font-size:26px;line-height:34px}.section-grid,.wb-grid{gap:18px}.quote-editor-summary{display:block}.quote-editor-note{padding:16px 3px}.record-workspace-dialog .detail-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.wb-chat{grid-template-columns:190px minmax(0,1fr);gap:14px}.quote-contact-grid{grid-template-columns:1fr}.quote-contact-column+div{border-left:0;border-top:1px solid var(--line)}
}
@media(max-width:1000px){
 .quote-lines,.quote-lines tbody{display:block;width:100%}.quote-lines thead{display:none}.quote-lines tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;padding:18px;border-bottom:1px solid var(--line)}.quote-lines tr:last-child{border-bottom:0}.quote-lines td{display:block;height:auto;padding:0;border:0;min-width:0;max-width:none}.quote-line-index{grid-column:1/3;font-size:12px}.quote-lines .quote-line-remove{grid-column:3;grid-row:1;text-align:right}.quote-lines .quote-line-description{grid-column:1/-1}.quote-lines .quote-line-unit{grid-column:1}.quote-lines .quote-line-quantity{grid-column:2}.quote-lines .quote-line-price{grid-column:3}.quote-lines .quote-line-total{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--line)}.quote-line-total strong{padding-top:0;font-size:15px}.quote-mobile-label{display:block}.quote-line-total .quote-mobile-label{margin-bottom:0}.quote-lines input{font-size:14px;min-height:38px}.quote-line-description input{font-size:12px;min-height:32px}.quote-line-description textarea{font-size:14px;min-height:76px}.quote-lines-wrap{overflow:visible}.quote-lines-footer{padding:14px 18px;align-items:flex-start}.quote-lines-footer>span{max-width:210px;font-size:var(--admin-font-floor)}.quote-adjustment-grid{gap:12px}.quote-read-lines table{min-width:650px}.quote-document-bottom{grid-template-columns:1fr;gap:25px}.quote-document-bottom>section:last-child{max-width:320px;width:100%;margin-left:auto}
}
@media(max-width:767px){
 #workspace-main{padding:20px 16px}.topbar{padding:0 16px;gap:10px}.breadcrumbs>span{display:none}.breadcrumbs strong{font-size:13px}.topbar-actions{gap:5px}.language-label select{width:78px;font-size:12px}.workspace-footer{padding:10px 16px}.page-heading{align-items:flex-start;flex-direction:column;gap:14px;margin-bottom:18px}.page-heading h1{font-size:25px;line-height:33px}.page-description{font-size:13px;line-height:21px;max-width:100%}.heading-actions{gap:7px}.button{min-height:36px;padding:7px 11px;font-size:13px}.metric-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.metric-card{padding:16px}.metric-value{font-size:26px;line-height:34px}.section-grid,.wb-grid,.wb-three,.settings-grid{grid-template-columns:1fr;gap:16px}.panel-heading{padding:15px 17px}.panel-body,.wb-body{padding:18px}.filter-toolbar{align-items:stretch;gap:8px}.filter-group{width:100%;flex-wrap:wrap;gap:8px}.search-field{max-width:none;min-width:0;flex:1 1 100%}.filter-select{flex:1;max-width:none;min-width:110px}.view-toggle{margin-left:auto}.crm-viewbar{gap:10px}.crm-viewtabs{max-width:100%;overflow-x:auto;flex-wrap:nowrap}.crm-viewtabs button{white-space:nowrap;min-height:34px;font-size:12px}.crm-list-actions{gap:5px}.crm-viewbar .button{min-height:32px;padding:5px 8px;font-size:12px}.table-footer{padding:12px;gap:12px;flex-wrap:wrap}.pagination{gap:7px}.empty-state,.wb-empty{padding:28px 24px;min-height:245px}.empty-state h2{font-size:18px}.empty-state p{font-size:13px;line-height:22px}.empty-state .button{margin-top:16px}.notice-strip{align-items:flex-start;flex-direction:column;padding:17px;gap:14px}.dialog-heading{padding:20px 20px 16px}.dialog-heading h2{font-size:19px;line-height:27px}.dialog-body{padding:20px}.dialog-footer{padding:13px 20px;flex-wrap:wrap}.record-dialog,.record-workspace-dialog,.crm-tool-dialog{max-width:calc(100vw - 24px);width:calc(100vw - 24px);max-height:calc(100dvh - 32px)}.form-grid{gap:15px}.record-workspace-dialog .detail-grid,.detail-grid{gap:17px}.record-actionbar{gap:10px;margin-bottom:20px}.record-actionbar .heading-actions{flex-wrap:wrap}.crm-related-grid{grid-template-columns:1fr;gap:20px}.crm-contact-row{align-items:flex-start;flex-wrap:wrap;gap:9px}.crm-primary-label{display:inline-block}.wb-chat{display:flex;flex-direction:column;gap:16px}.wb-chat>.data-panel,.wb-chat-main{width:100%}.wb-chat>.data-panel .wb-list{max-height:200px;overflow-y:auto}.wb-chat-messages{min-height:300px;max-height:60dvh;padding:20px}.wb-message,.wb-message-user{max-width:100%}.wb-chat-form{padding:16px}.wb-chat-controls{align-items:flex-start;flex-wrap:wrap;gap:12px}.wb-chat-controls>div{gap:7px 14px}.wb-chat-controls .button{margin-left:auto}.wb-mapping-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.wb-stepbar{overflow:auto}.wb-stepbar li{padding:11px 12px;font-size:12px;white-space:nowrap}.wb-toolbar .form-field{min-width:130px}.wb-properties{padding:18px;gap:18px}.wb-kpi{padding:17px}.wb-kpi strong{font-size:25px;line-height:33px}.wb-report{padding:25px 22px}.wb-report h1{font-size:24px;line-height:32px}.quote-editor-actions{justify-content:flex-start;width:100%;gap:7px}.quote-document{padding:25px 22px}.quote-document-header h2{font-size:23px;line-height:32px}.quote-document-contacts{grid-template-columns:1fr;gap:23px;padding:24px 0}.quote-document-footer{flex-direction:column;gap:7px;font-size:var(--admin-font-floor)}.quote-related-links{gap:12px}.workspace-notification-dialog{inset:64px 12px auto auto;width:calc(100vw - 24px);max-width:440px;max-height:calc(100dvh - 85px)}.login-layout{display:flex;flex-direction:column;justify-content:center;gap:24px;padding:32px 24px;min-height:100dvh;max-width:460px}.login-brand-panel{padding:0;width:100%;gap:0;min-height:0;align-items:flex-start}.login-wordmark{width:190px}.login-brand-copy,.login-brand-footer{display:none}.login-form-panel{width:100%;padding:28px}.login-intro h2{font-size:25px;line-height:33px}
}
@media(max-width:480px){
 .search-trigger{display:inline-flex}.topbar-actions{gap:5px}.topbar{gap:9px}.breadcrumbs{min-width:0;flex:1;overflow:hidden}.breadcrumbs strong{min-width:0;max-width:100%}.language-label select{width:74px}.workspace-footer{font-size:var(--admin-font-floor);gap:8px}.metric-grid{gap:10px}.metric-card{padding:14px}.metric-value{font-size:25px;line-height:32px}.metric-label,.metric-detail{font-size:var(--admin-font-floor)}.wb-kpis{grid-template-columns:1fr}.wb-kpi{padding:15px 18px;border-right:0;border-bottom:1px solid var(--line)}.wb-kpi:last-child{border-bottom:0}.wb-kpi strong{font-size:26px;line-height:34px}.form-grid,.crm-columns,.wb-mapping-grid{grid-template-columns:1fr}.form-field-wide{grid-column:auto}.detail-grid,.record-workspace-dialog .detail-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.detail-grid dt{font-size:var(--admin-font-floor)}.detail-grid dd{font-size:13px;line-height:21px}.record-actionbar .heading-actions .button{min-height:32px;font-size:12px}.dialog-heading,.dialog-body{padding-left:17px;padding-right:17px}.dialog-footer{padding-left:17px;padding-right:17px}.footer-right{gap:7px}.record-dialog .dialog-footer>.button-danger{margin-right:auto}.wb-properties{grid-template-columns:1fr;gap:16px}.wb-toolbar .form-field{min-width:calc(50% - 5px)}.wb-chat-controls .inline-boolean{font-size:12px}.wb-chat-form .wb-body{padding:15px 0}.wb-report{padding:22px 18px}.wb-report h1{font-size:22px;line-height:30px}.quote-contact-column,.quote-editor-layout .panel-body{padding:18px}.quote-document{padding:22px 18px}.quote-document-header{flex-direction:column;gap:15px}.quote-document-status{text-align:left;display:flex;align-items:center;gap:10px;flex-wrap:wrap}.quote-document-status>span:nth-child(2),.quote-document-status p{margin:0}.quote-document-bottom>section:last-child{max-width:none}.quote-adjustment-grid{grid-template-columns:1fr;gap:14px}.quote-lines tr{padding:17px;gap:12px}.quote-lines input{padding:8px;font-size:13px}.quote-lines-footer{flex-direction:column;gap:11px}.quote-lines-footer>span{max-width:none;text-align:left}.quote-total-final dd{font-size:23px}.login-layout{padding:25px 18px}.login-form-panel{padding:25px}.confirmation-dialog .dialog-footer{flex-wrap:nowrap}.command-dialog{margin-top:8vh}.command-header{padding:12px 15px}.command-results{max-height:65dvh}
}
/* Read-only record preview preserves the current list underneath it. */
.record-dialog.record-workspace-dialog{position:fixed;inset:0 0 0 auto;width:min(880px,calc(100vw - 280px));max-width:none;height:100dvh;max-height:100dvh;margin:0;padding:0;overflow:hidden;border:0;border-left:1px solid var(--line);border-radius:0;box-shadow:-12px 0 48px rgb(36 36 36 / .11)}
.record-workspace-dialog::backdrop{background:hsl(261 31.3432835821% 13.137254902% / .12);backdrop-filter:none}
.record-workspace-dialog[open]{animation:workspace-drawer-enter var(--motion-fast) var(--ease)}
.record-workspace-dialog #dialog-content{display:flex;flex-direction:column;min-height:0;height:100%;overflow:hidden}
.record-workspace-dialog .dialog-heading{flex-shrink:0;padding:22px 24px 18px}
.record-workspace-dialog .dialog-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:20px 24px 24px}
.record-workspace-dialog .dialog-footer{flex-shrink:0;padding:14px 24px;background:#fff}
.record-workspace-dialog .detail-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:17px 24px}
.record-workspace-dialog .crm-record-workspace{margin-top:20px;padding-top:18px}
.record-workspace-dialog .crm-contact-row{padding:11px 0}
.record-workspace-dialog .crm-related-grid{gap:20px;margin-top:20px}
.record-workspace-dialog .crm-related-row{padding:10px 0}
.record-workspace-dialog .detail-activities{padding-top:18px;margin-top:20px}
.record-workspace-dialog .record-tabs{position:sticky;top:0;z-index:2;min-height:44px;margin:0 0 20px;background:#fff;gap:20px}
.record-workspace-dialog .record-tab{min-height:44px;padding:12px 0 10px;font-size:13px;line-height:20px;white-space:nowrap}
.record-workspace-dialog [data-record-panel=related].crm-record-workspace,.record-workspace-dialog [data-record-panel=activity].detail-activities{margin-top:0;padding-top:0;border-top:0}
@keyframes workspace-drawer-enter{from{opacity:.7;transform:translateX(12px)}to{opacity:1;transform:translateX(0)}}
@media(max-width:1024px){.record-dialog.record-workspace-dialog{inset:0;width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;margin:0;border:0;border-radius:0}}
@media(max-width:767px){.record-workspace-dialog .dialog-heading{padding:18px 16px 15px}.record-workspace-dialog .dialog-body{padding:18px 16px 22px}.record-workspace-dialog .dialog-footer{padding:12px 16px}.record-workspace-dialog .detail-grid{gap:16px}.record-workspace-dialog .crm-related-grid{grid-template-columns:1fr}}
/* Operational workspace hierarchy: neutral surfaces, stronger glyphs and compact data bands. */
.ui-icon{display:inline-block;width:18px;height:18px;flex:none;vertical-align:middle;stroke-width:2.1}
.button>.ui-icon,.button .ui-icon{width:16px;height:16px}
.icon-button>.ui-icon{width:18px;height:18px}
.button .ui-icon+span{min-width:0}
.workspace-brand{margin-bottom:12px}
.workspace-nav{gap:0;padding:0 8px 12px}
.nav-section{display:flex;flex-direction:column;gap:2px;padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid #e6e6e6}
.nav-section-label{margin:0 0 5px;padding:0 12px;font-size:var(--admin-font-floor);line-height:18px;letter-spacing:.065em;font-weight:600;color:var(--micro-ink)}
.workspace-nav>a,.nav-section>a,.nav-group-items>a{position:relative;display:flex;align-items:center;gap:8px;min-height:36px;padding:6px 10px;font-size:13px;line-height:22px;font-weight:500;border:0;color:#595959;text-decoration:none;background:transparent}
.nav-icon{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;flex:none;color:#5b5b5b}
.nav-icon>.ui-icon{width:20px;height:20px;color:inherit;stroke-width:2.1}
.nav-link-label{min-width:0;overflow-wrap:anywhere}
.workspace-nav>a:hover,.nav-section>a:hover,.nav-group-items>a:hover{background:#f0f0f0;color:#2d2d2d}
.workspace-nav>a[aria-current=page],.nav-section>a[aria-current=page],.nav-group-items>a[aria-current=page]{background:var(--button-purple-light);color:var(--button-purple-deep);font-weight:600}
[aria-current=page]>.nav-icon{color:var(--button-purple-deep)}
.nav-group{margin-top:0}
.nav-group-title{min-height:36px;padding:7px 12px;font-size:var(--admin-font-floor);line-height:20px;letter-spacing:.045em;font-weight:600;color:var(--micro-ink)}
.nav-group-arrow{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;margin-left:auto;flex:none}
.nav-group-arrow .ui-icon{width:15px;height:15px;color:var(--micro-ink);transition:transform var(--motion-fast) var(--ease)}
.nav-group[open]>.nav-group-title .nav-group-arrow .ui-icon{transform:rotate(90deg)}
.nav-group-title>svg{margin-left:auto}
.nav-group-items{gap:2px;margin-top:3px}
.nav-count{margin-left:auto;background:#e7e7e7;color:#585858;min-width:20px;font-size:var(--admin-font-floor);line-height:18px}
.sidebar-footer{padding-top:6px}
.sidebar-footer>a{padding:8px 6px;color:#696969}
.sidebar-external-icon{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px}
.sidebar-external-icon .ui-icon{width:15px;height:15px}
.signout-button{display:inline-flex;align-items:center;justify-content:center}
.signout-button .ui-icon{width:18px;height:18px}
.breadcrumbs{color:#787878}
.breadcrumbs strong{font-weight:600;color:#444444}
#workspace-main{padding:28px 32px 32px;background:var(--canvas)}
.page-heading{align-items:center;gap:16px;margin-bottom:22px;flex-wrap:wrap}
.page-heading h1{font-size:24px;line-height:32px;font-weight:600;letter-spacing:-.025em;overflow-wrap:anywhere}
.page-title-block{display:grid;grid-template-columns:24px minmax(0,1fr);column-gap:10px;align-items:center;min-width:0}
.page-title-block>.page-title-icon{grid-column:1;grid-row:1;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border:0;background:transparent;color:#5c5c5c}
.page-title-icon>.ui-icon{width:22px;height:22px;stroke-width:1.8}
.page-title-block>h1{grid-column:2;grid-row:1;min-width:0}
.page-title-block>.page-description{grid-column:2;grid-row:2;margin-top:4px}
.page-title-block>.eyebrow{display:none}
.page-description{max-width:760px;font-size:13px;line-height:21px;color:var(--micro-ink)}
.heading-actions{gap:8px}
.heading-actions>.button{min-height:36px}
.button{border-color:#d8d8d8;font-weight:550;box-shadow:none}
.button:hover{border-color:#bbbbbb;background:#f7f7f7;color:#393939}
.button-primary{border-color:var(--button-purple-deep);background:var(--button-purple-deep);color:#fff}
.button-primary:hover{border-color:var(--workspace-action-hover,#432770);background:var(--workspace-action-hover,#432770);color:#fff;box-shadow:none}
.button-subtle{border-color:transparent;background:transparent;color:#696969}
.button-subtle:hover{border-color:#e1e1e1;background:#f3f3f3}
.button-danger{border-color:#e4c9cf;color:var(--danger)}
.button-danger:hover{border-color:#ce9ba6;background:#fff3f5;color:var(--danger)}
.metric-grid{gap:0;margin-bottom:20px;border:0;background:#fff;overflow:hidden}
.metric-card{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 24px;column-gap:12px;row-gap:4px;padding:18px 20px;border:0;background:#fff;min-width:0;text-decoration:none;transition:background-color var(--motion-fast) var(--ease)}
.metric-card:last-child{border-right:0}
a.metric-card:hover{background:hsl(261 40% 98.0392156863%);text-decoration:none}
a.metric-card:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:-3px;background:hsl(261 100% 98.0392156863%)}
.metric-label{grid-column:1;grid-row:1;font-size:12px;line-height:18px;font-weight:500;color:#767676}
.metric-value{grid-column:1;grid-row:2;min-width:0;font-size:30px;line-height:36px;font-weight:650;letter-spacing:-.035em;margin:0;color:#363636;overflow-wrap:anywhere}
.metric-card[data-kpi] .metric-detail{grid-column:1/-1;grid-row:3;display:inline-flex;align-items:center;gap:5px;font-size:var(--admin-font-floor);line-height:16px;color:#68717d}
.metric-card[data-kpi] .metric-detail .ui-icon{width:12px;height:12px}
.metric-icon{grid-column:2;grid-row:1/3;align-self:center;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;background:transparent;color:#727987;flex:none}
.metric-icon>.ui-icon{width:20px;height:20px;stroke-width:1.7}
[data-kpi=pipeline] .metric-icon{color:var(--button-purple-deep)}
.metric-alert .metric-icon{color:var(--danger)}
.metric-alert .metric-value{color:var(--danger)}
.panel,.data-panel,.wb-panel,.quote-section{border-color:#e2e2e2;background:#fff}
.panel-heading{min-height:52px;padding:14px 18px;border-bottom-color:#e8e8e8;background:#fff}
.panel-heading h2,.wb-panel .panel-heading h2{display:flex;align-items:center;gap:9px;font-size:15px;line-height:23px;font-weight:650;letter-spacing:-.015em;color:#3d3d3d}
.panel-heading p{font-size:12px;line-height:19px;margin-top:3px;color:var(--micro-ink)}
.panel-title-icon{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;flex:none;color:#676767}
.panel-title-icon>.ui-icon{width:19px;height:19px;stroke-width:2.1}
.panel-body,.wb-body{padding:20px}
.panel-heading .text-link{font-size:12px;font-weight:500}
.section-grid,.wb-grid{gap:18px;margin-bottom:18px}
.stage-summary{padding:22px 18px 18px;gap:14px}
.stage-bar-chart{height:5px}
.stage-track{fill:#eaeaea}
.stage-fill{fill:var(--button-purple-deep)}
.stage-count{font-size:18px;line-height:26px;font-weight:600;color:#464646;margin-top:7px}
.stage-label{font-size:var(--admin-font-floor);line-height:17px;margin-top:3px;color:#787878}
.pipeline-totals{gap:12px 20px;padding:12px 18px;background:#f9f9f9;color:var(--micro-ink);font-size:var(--admin-font-floor)}
.pipeline-totals>div{display:flex;align-items:baseline;gap:7px;min-width:0}
.pipeline-totals strong{font-size:14px;line-height:22px;color:#3f3f3f;overflow-wrap:anywhere}
.list-stack{padding:0 18px}
.stack-item{min-height:66px;padding:13px 0;border-bottom-color:#f1f1f1}
.activity-mark{width:28px;height:28px;border:0;background:transparent;color:#737373}
.activity-mark .ui-icon{width:18px;height:18px}
.stack-title,.stack-main .record-link{font-weight:550;color:#444444}
.stack-meta,.stack-end{font-size:12px;color:var(--micro-ink)}
.badge{gap:5px;min-height:22px;padding:2px 6px;font-size:var(--admin-font-floor);line-height:16px;border-color:#e8e8e8;font-weight:500}
.badge::before{content:"";display:inline-block;width:4px;height:4px;background:currentColor;flex:none}
table{font-size:14px;line-height:21px}
th{height:42px;padding:11px 16px;background:#f5f5f5;color:#6c6c6c;border-bottom-color:#e4e4e4;font-size:12px;line-height:19px;font-weight:600}
td{height:50px;padding:12px 16px;border-bottom-color:#eeeeee;color:#555555;font-size:14px;line-height:21px}
tbody tr:hover td{background:hsl(261 38.4615384615% 97.4509803922%)}
tbody tr:has(input[type=checkbox]:checked) td{background:hsl(261 100% 97.0588235294%)}
.cell-primary .record-link{font-weight:550;color:#3f3f3f}
.cell-sub{font-size:12px;line-height:18px;color:var(--micro-ink)}
.cell-amount{font-weight:550;color:#3f3f3f}
.cell-actions .icon-button{width:30px;height:30px;border-color:transparent;color:#767676}
.cell-actions .icon-button:hover{background:#f1f1f1;border-color:#e1e1e1;color:hsl(261 35.8778625954% 25.6862745098%)}
.table-action-group{display:flex;align-items:center;flex-wrap:wrap;gap:6px;min-width:0}
.table-action-group>.button,.table-action-group>.icon-button{margin:0}
.table-footer{padding:12px 16px;border-top-color:#e6e6e6;background:hsl(261 50% 99.2156862745%);color:var(--micro-ink)}
.filter-toolbar{padding:12px;margin:0;border:0;background:#fff;gap:8px}
.filter-toolbar .search-field{max-width:360px}
.filter-toolbar .result-count{font-size:12px;color:#7c7c7c}
.filter-toolbar:has(+.filter-context){margin-bottom:0}
.filter-context{display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-height:38px;padding:8px 12px;border:0;background:#fff;font-size:12px;line-height:20px;color:var(--micro-ink)}
.filter-context>.ui-icon{width:16px;height:16px;color:var(--micro-ink)}
.filter-context>strong{font-size:12px;font-weight:600;color:#5c5c5c}
.filter-context>.text-link{display:inline-flex;align-items:center;min-height:28px;margin-left:auto;font-size:12px;line-height:20px}
.filter-context+.data-panel{border-top:0}
.filter-context+.kanban{margin-top:16px}
.crm-viewbar{min-height:46px;margin:0;padding:0 12px;border:0;background:#fff;gap:12px}
.crm-viewbar+.filter-toolbar{min-height:60px;margin:0;padding:12px;border:0;background:#fff}
.crm-viewbar~.data-panel{border-top-color:#e8e8e8}
.crm-viewtabs{gap:4px;align-self:stretch}
.crm-viewtabs>span{display:flex;gap:4px;align-items:stretch;flex-wrap:wrap}
.crm-viewtabs button{position:relative;min-height:44px;padding:10px;border:0;border-bottom:2px solid transparent;background:transparent;color:var(--micro-ink);font-size:12px;font-weight:550;white-space:nowrap}
.crm-viewtabs button:hover{background:hsl(261 38.4615384615% 97.4509803922%);color:#4d4d4d}
.crm-viewtabs button[aria-pressed=true]{border:0;border-bottom:2px solid var(--button-purple-deep);background:transparent;color:var(--button-purple-deep)}
.crm-list-actions{gap:6px}
.crm-viewbar .button{min-height:30px;padding:4px 8px;font-size:12px}
.crm-bulkbar,.wb-bulkbar{padding:10px 12px;margin:0 0 12px;background:hsl(261 100% 97.0588235294%);border-color:hsl(261 100% 91.9607843137%)}
.crm-related-heading h3{font-size:14px;line-height:23px;font-weight:650;color:#4a4a4a}
.crm-contact-row{padding:12px 0}
.crm-contact-row strong{font-weight:550;color:#474747}
.crm-related-row span{font-weight:550;color:#494949}
.wb-toolbar{gap:10px;padding:14px;margin:0 0 18px;border:0;background:#fff}
.wb-toolbar .form-field{min-width:140px;flex:1 1 140px}
.wb-toolbar .form-field>span,.wb-toolbar .form-field>label{font-size:12px;color:var(--micro-ink)}
.wb-toolbar .button{flex-shrink:0}
.wb-kpis{border-color:#e2e2e2;margin-bottom:18px}
.wb-kpi{position:relative;min-width:0;padding:18px 20px;border-right-color:#e9e9e9}
.wb-kpi small{font-size:12px;line-height:19px;color:#787878}
.wb-kpi strong{font-size:29px;line-height:36px;font-weight:650;letter-spacing:-.03em;color:#383838}
.wb-kpi span:not(.wb-kpi-icon):not(.metric-icon){font-size:var(--admin-font-floor);line-height:18px;color:var(--micro-ink)}
.wb-kpi:has(.wb-kpi-icon),.wb-kpi:has(.metric-icon){padding-right:20px}
.wb-kpi:has(.wb-kpi-icon)>small,.wb-kpi:has(.wb-kpi-icon)>strong,.wb-kpi:has(.metric-icon)>small,.wb-kpi:has(.metric-icon)>strong{padding-right:42px}
.wb-kpi-icon,.wb-kpi>.metric-icon{position:absolute;right:18px;top:20px;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;background:#f3f3f3;color:#6c6c6c}
.wb-kpi-icon>.ui-icon,.wb-kpi>.metric-icon>.ui-icon{width:22px;height:22px}
.currency-breakdown{margin-top:9px;padding-top:8px;border-top:1px solid #ededed}
.currency-breakdown>summary{display:flex;align-items:center;gap:7px;min-height:28px;list-style:none;cursor:pointer;font-size:12px;line-height:20px;font-weight:500;color:#7e7e7e}
.currency-breakdown>summary::-webkit-details-marker{display:none}
.currency-breakdown>summary::before{content:"";display:inline-block;width:5px;height:5px;border-top:1.5px solid currentColor;border-right:1.5px solid currentColor;transform:rotate(45deg);transition:transform var(--motion-fast) var(--ease)}
.currency-breakdown[open]>summary::before{transform:rotate(135deg)}
.currency-stack{max-width:100%;margin:8px 0 0;padding:0;overflow-x:auto;scrollbar-width:thin}
.currency-stack>div{display:grid;grid-template-columns:32px minmax(max-content,1fr);gap:10px;align-items:baseline;min-height:25px;padding:3px 0}
.currency-stack dt{margin:0;font-size:var(--admin-font-floor);line-height:19px;font-weight:500;color:var(--micro-ink);font-family:var(--font-mono)}
.currency-stack dd{margin:0;font-size:13px;line-height:19px;font-weight:550;color:#4e4e4e;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums}
.wb-chart-legend{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:16px 18px 4px;font-size:12px;line-height:20px;color:#707070}
.wb-chart-key{display:inline-flex;align-items:center;gap:8px;font-weight:500;color:#565656}
.wb-chart-key::before{content:"";width:18px;height:3px;display:inline-block;background:var(--button-purple-deep)}
.wb-chart-scope{font-size:var(--admin-font-floor);line-height:18px;color:var(--micro-ink)}
.wb-chart-scroll{max-width:100%;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin}
.wb-trend{width:100%;height:260px;display:block}
.wb-trend-axis{stroke:#e9e9e9;stroke-width:1;stroke-dasharray:3 4}
.wb-trend-line{stroke:var(--button-purple-deep);stroke-width:2.6;fill:none}
.wb-trend-dot{fill:#fff;stroke:var(--button-purple-deep);stroke-width:2}
.wb-trend-tick{font-family:var(--font-ui);font-size:14px;font-weight:400;fill:#848484}
.wb-trend-labels{font-size:var(--admin-font-floor);color:var(--micro-ink)}
@media(max-width:1100px){.workspace-body[data-workspace-tab=analytics] .wb-grid{grid-template-columns:minmax(0,1fr)}.workspace-body[data-workspace-tab=analytics] .wb-chart-scroll{min-width:0;max-width:100%;overflow-x:auto}.workspace-body[data-workspace-tab=analytics] .wb-trend{width:100%;min-width:640px}}
.wb-ranking{padding:2px 18px 14px}
.wb-ranking-row{display:flex;align-items:flex-start;gap:12px;padding:14px 0;border-bottom:1px solid #f1f1f1}
.wb-ranking-row:last-child{border-bottom:0}
.wb-ranking-index{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;flex:none;border:1px solid #e7e7e7;background:hsl(261 38.4615384615% 97.4509803922%);color:var(--micro-ink);font-size:var(--admin-font-floor);font-weight:600}
.wb-ranking-main{flex:1;min-width:0}
.wb-ranking-label{display:flex;justify-content:space-between;align-items:baseline;gap:14px;font-size:13px;line-height:21px;color:#646464}
.wb-ranking-label>span{min-width:0;overflow-wrap:anywhere}
.wb-ranking-label strong{font-size:13px;font-weight:600;color:#4d4d4d;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;text-align:right}
.wb-ranking-bar{display:block;width:100%;height:4px;margin-top:9px}
.wb-ranking-track{fill:#f1f1f1}
.wb-ranking-fill{fill:#8b8b8b}
.wb-stepbar{margin-bottom:18px;border:1px solid #e2e2e2;background:#fff}
.wb-stepbar li{font-size:12px;font-weight:500}
.wb-stepbar .is-current{background:hsl(261 100% 98.0392156863%)}
.wb-import-file{padding:22px;border-color:#d1d1d1;background:hsl(261 66.6666666667% 98.8235294118%)}
.wb-properties{padding:20px;gap:20px 24px}
.wb-properties dt{font-size:12px;line-height:19px;color:var(--micro-ink)}
.wb-properties dd{font-weight:550;color:#4e4e4e}
.settings-section{margin-bottom:18px;padding:22px;border-color:#e2e2e2}
.settings-grid.settings-section{grid-template-columns:minmax(180px,1fr) minmax(0,2fr);gap:28px}
.settings-section .table-wrap table{min-width:520px}
.settings-section th:nth-child(2),.settings-section td:nth-child(2){white-space:nowrap}
.settings-section h2{font-size:16px;color:#424242}
.settings-description{color:var(--micro-ink)}
.wb-body[data-ai-form=models]{max-width:1020px}
.wb-chat{grid-template-columns:230px minmax(0,1fr);gap:18px}
.wb-chat-main{border-color:#e2e2e2}
.wb-chat-messages{padding:26px;min-height:350px}
.wb-chat-form{padding:18px 20px;background:hsl(261 40% 98.0392156863%);border-top-color:#e7e7e7}
.wb-chat-form textarea{min-height:88px;border-color:#d6d6d6;background:#fff}
.wb-chat-controls{gap:14px}
.wb-list-item{padding:13px 16px;border-bottom-color:hsl(261 35.2941176471% 93.3333333333%);color:#585858}
.wb-list-item strong{font-size:13px;font-weight:550}
.wb-list-item:hover,.wb-list-item[aria-current=true]{background:hsl(261 100% 97.6470588235%)}
.wb-report{padding:32px 36px;border-color:#e2e2e2}
.dialog-heading{padding:20px 24px 17px;border-bottom-color:#e7e7e7;background:#fff}
.dialog-heading h2{font-size:20px;line-height:29px;font-weight:650;color:#3f3f3f}
.dialog-footer{padding:13px 24px;background:hsl(261 40% 98.0392156863%);border-top-color:#e7e7e7}
.record-workspace-dialog .detail-grid{gap:0 24px;border:0;background:#fff}
.record-workspace-dialog .detail-grid>div{min-width:0;padding:10px 0;border:0}
.record-workspace-dialog .detail-grid>div:nth-child(odd){border-right:0}
.record-workspace-dialog .detail-grid>div:last-child{border-bottom:0}
.record-workspace-dialog .detail-grid dt{font-size:var(--admin-font-floor);line-height:18px;color:#68717d;margin-bottom:4px}
.record-workspace-dialog .detail-grid dd{font-size:14px;line-height:22px;font-weight:550;color:#4c4c4c}
.record-workspace-dialog .record-tabs{gap:22px;min-height:44px;margin-bottom:18px;border-bottom-color:#e6e6e6;background:#fff}
.record-workspace-dialog .record-tab{font-size:13px;line-height:21px;font-weight:550}
.quote-editor-layout{gap:20px}
.quote-editor-summary .panel-heading{padding:14px 18px}
.quote-total-list{padding:18px}
.quote-total-final dd{font-size:26px;line-height:34px;font-weight:650}
.quote-document{border-color:#e2e2e2}
.quote-document-header h2{color:#414141;font-weight:650}
.quote-contact-column>h2{display:flex;align-items:center;gap:8px;color:#535353}
.workspace-notification-header{background:#fff;border-bottom-color:#e7e7e7}
.workspace-notification-link{font-size:14px;line-height:22px;font-weight:550;color:hsl(261 34.6153846154% 30.5882352941%)}
.workspace-notification-item{border-bottom-color:var(--row-rule)}
.workspace-notification-kind{font-size:var(--admin-font-floor);font-weight:600}
@media(max-width:1300px){.metric-card{padding:18px}.wb-kpi{padding:18px}}
@media(max-width:1024px){#workspace-main{padding:24px}.nav-section>a,.nav-group-items>a{min-height:44px;padding:10px}.nav-group-title{min-height:44px}.metric-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.metric-card{border-bottom:1px solid #e6e6e6}.metric-card:nth-child(3n){border-right:0}.metric-card:nth-last-child(-n+2){border-bottom:0}.page-heading h1{font-size:25px;line-height:34px}}
@media(max-width:767px){#workspace-main{padding:20px 16px 24px}.page-heading{gap:16px;margin-bottom:18px}.page-heading h1{font-size:23px;line-height:31px}.page-title-block{grid-template-columns:30px minmax(0,1fr);column-gap:10px}.page-title-block>.page-title-icon{width:30px;height:30px}.page-title-icon>.ui-icon{width:20px;height:20px}.page-title-block>.page-description{grid-column:1/-1;grid-row:2;font-size:12px;line-height:20px;margin-top:7px}.heading-actions{gap:7px}.metric-grid{grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:16px}.metric-card{padding:16px 14px;grid-template-columns:minmax(0,1fr) 28px;column-gap:8px;border-right:1px solid #e6e6e6;border-bottom:1px solid #e6e6e6}.metric-card:nth-child(3n){border-right:1px solid #e6e6e6}.metric-card:nth-child(2n),.metric-card:last-child{border-right:0}.metric-card:nth-last-child(-n+2){border-bottom:1px solid #e6e6e6}.metric-card:last-child{border-bottom:0;grid-column:1/-1}.metric-label{font-size:var(--admin-font-floor);line-height:17px}.metric-value{font-size:27px;line-height:34px}.metric-icon{width:28px;height:28px}.metric-icon>.ui-icon{width:20px;height:20px}.panel-heading{padding:13px 16px}.panel-heading h2,.wb-panel .panel-heading h2{font-size:14px;line-height:22px}.panel-heading p{font-size:var(--admin-font-floor);line-height:18px}.stage-summary{padding:18px 16px;gap:8px}.stage-count{font-size:16px}.stage-label{font-size:var(--admin-font-floor);line-height:16px}.pipeline-totals{padding:12px 16px;gap:10px 16px}.panel-body,.wb-body{padding:18px}.crm-viewbar{padding:6px 10px;gap:8px}.crm-viewtabs{max-width:100%;overflow-x:auto;flex-wrap:nowrap}.crm-viewtabs>span{flex-wrap:nowrap}.crm-list-actions{width:100%;flex-wrap:wrap;gap:6px}.crm-viewbar+.filter-toolbar{padding:10px}.filter-toolbar{padding:10px}.wb-toolbar{padding:12px;gap:10px}.wb-toolbar .form-field{flex:1 1 130px;min-width:0}.wb-kpi{padding:16px 18px}.wb-kpi strong{font-size:27px;line-height:35px}.wb-kpi-icon,.wb-kpi>.metric-icon{right:16px;top:18px}.wb-trend{min-width:640px;height:220px}.wb-chart-legend{padding:12px 16px 3px}.wb-ranking{padding:0 16px 12px}.wb-ranking-label{font-size:12px;gap:10px}.wb-chat{display:flex;flex-direction:column;gap:16px}.wb-chat-messages{padding:20px;min-height:300px}.wb-chat-form{padding:16px}.settings-section{padding:18px}.record-workspace-dialog .dialog-heading{padding:18px 16px 15px}.record-workspace-dialog .dialog-footer{padding:12px 16px}.record-workspace-dialog .detail-grid>div{padding:12px}.quote-editor-actions{gap:7px}.quote-total-final dd{font-size:24px;line-height:32px}.table-action-group{gap:6px}}
@media(pointer:coarse),(max-width:767px){.button,.button-small,.heading-actions>.button,.crm-viewbar .button,.crm-related-heading .button,.crm-contact-row .button,.quote-filter-context .button{min-height:44px}.icon-button,.cell-actions .icon-button,.quote-line-remove .icon-button,.signout-button,.pagination .button{min-width:44px;width:44px;height:44px;min-height:44px;padding:10px}.button>.ui-icon,.button .ui-icon{width:18px;height:18px}.search-trigger,.workspace-notification-trigger{min-width:44px;min-height:44px}.nav-section>a,.nav-group-items>a,.nav-group-title{min-height:44px}.crm-viewtabs button,.record-workspace-dialog .record-tab{min-height:44px}.table-action-group>.button,.table-action-group>.icon-button{margin:0}.table-footer{gap:10px;flex-wrap:wrap}.quote-line-remove .icon-button{font-size:18px}.dialog-footer{gap:8px;flex-wrap:wrap}.wb-chat-controls .button{min-height:44px}}
.stage-summary{display:grid;grid-template-columns:minmax(0,1fr);gap:0;padding:10px 18px}
.stage-summary>div{display:grid;grid-template-columns:110px minmax(0,1fr) 30px;align-items:center;gap:12px;min-height:38px}
.stage-summary .stage-label{margin:0;font-size:12px;line-height:20px;font-weight:500;color:#767676}
.stage-summary .stage-bar{width:100%;height:8px;min-width:0}
.stage-summary .stage-bar-chart{height:8px}
.stage-summary .stage-count{margin:0;font-size:13px;line-height:20px;font-weight:600;text-align:right;color:#555555}
.stage-summary [data-stage=won] .stage-fill{fill:#4d876a}
.stage-summary [data-stage=lost] .stage-fill{fill:#b7b7b7}
@media(min-width:768px) and (max-width:1300px){.metric-grid{grid-template-columns:repeat(6,minmax(0,1fr))}.metric-card{grid-column:span 2;border-bottom:1px solid #e6e6e6}.metric-card:nth-child(3){border-right:0}.metric-card:nth-last-child(-n+2){grid-column:span 3;border-bottom:0}.metric-card:last-child{border-right:0}}
@media(max-width:1200px){.settings-grid.settings-section{grid-template-columns:minmax(0,1fr);gap:18px}}
@media(max-width:767px){.metric-card{grid-column:auto}.metric-card:last-child{grid-column:1/-1}.stage-summary{padding:8px 16px}.stage-summary>div{grid-template-columns:88px minmax(0,1fr) 24px;gap:10px;min-height:36px}.stage-summary .stage-label{font-size:var(--admin-font-floor);line-height:18px}.stage-summary .stage-count{font-size:12px;line-height:18px}.filter-context>.text-link{min-height:44px}}
@media(pointer:coarse){.currency-breakdown>summary,.filter-context>.text-link{min-height:44px}}
@media(max-width:480px){.topbar .breadcrumbs{display:none}.topbar-actions{min-width:0}}
/* Keep the light framework and compact right-side search. */
.text-link{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.text-link>.ui-icon{flex-shrink:0}
.workspace-body *::-webkit-scrollbar-thumb,.login-body *::-webkit-scrollbar-thumb{border-radius:0}
.workspace-body svg,.login-body svg{stroke-linecap:square;stroke-linejoin:miter}
.workspace-body svg [stroke-linecap],.login-body svg [stroke-linecap]{stroke-linecap:square}
.workspace-body svg [stroke-linejoin],.login-body svg [stroke-linejoin]{stroke-linejoin:miter}
@keyframes workspace-search-enter{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:767px){.command-dialog{inset:64px 16px auto auto;margin:0;width:calc(100vw - 32px);height:auto;max-height:var(--command-max-height)}.command-results{max-height:calc(var(--command-max-height) - 108px)}.command-footer{padding:10px 14px}}
.demo-print-mode{max-width:1100px;margin:0 auto;padding:32px;background:#fff}
.quote-total-list>div{flex-wrap:wrap}
.quote-total-list dd{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere;text-align:right;margin-left:auto}
.demo-print-notice{display:block;margin-bottom:20px;padding:10px 0;border-bottom:2px solid var(--button-purple-deep);font:600 12px/20px var(--font-ui);color:var(--button-purple-deep)}
@media print{
 .demo-print-mode{max-width:none;padding:0}
 body{font-family:var(--font-ui);background:#fff}.wb-report{max-width:none;border:0;border-radius:0;padding:0;box-shadow:none}.wb-report h1{font-size:22px}.wb-report h2{break-after:avoid}.wb-report p{font-size:var(--admin-font-floor);line-height:1.65}.workspace-content{margin:0;border:0;border-radius:0;min-height:0;overflow:visible}#workspace-main{padding:0}.workspace-footer{display:none}
}
@media(prefers-reduced-motion:reduce){
 *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}

/* Two-level workspace navigation: industrial rail beside a separate white panel. */
.sidebar{background:hsl(261 48.4848484848% 12.9411764706%);color:hsl(261 38.0952380952% 91.7647058824%);border-right:1px solid #363636}
.sidebar .nav-section{border-color:#363636}
.sidebar .nav-section-label{color:#cdcdcd;border-color:#363636;font-size:var(--admin-font-floor);font-weight:500;letter-spacing:.035em}
.sidebar .nav-section>a,.sidebar .nav-group-items>a{min-height:40px;color:#f5f5f5;font-weight:500;padding:9px 12px}
.sidebar .nav-section>a:hover,.sidebar .nav-group-items>a:hover,.sidebar .nav-group-title:hover{background:#343434;color:#fff}
.sidebar .nav-section>a[aria-current=page],.sidebar .nav-group-items>a[aria-current=page]{background:#4c4c4c;color:#fff;font-weight:600;box-shadow:none}
.sidebar .nav-icon .ui-icon,.sidebar .workspace-nav svg,.sidebar .nav-group-arrow .ui-icon{color:hsl(261 38.0952380952% 91.7647058824%);stroke-width:1.8}
.sidebar [aria-current=page] .ui-icon{color:#fff}
.sidebar .nav-group-title{color:#cdcdcd;font-size:var(--admin-font-floor);font-weight:500}
.nav-group-icon{display:none}
.sidebar .sidebar-footer{border-color:#363636}
.sidebar .sidebar-footer>a,.sidebar .signout-button{color:hsl(261 34.375% 87.4509803922%)}
.sidebar .sidebar-footer>a:hover,.sidebar .signout-button:hover{color:#fff}
.sidebar .signout-button:hover{background:#343434}
.sidebar .sidebar-identity strong{color:hsl(261 57.8947368421% 96.2745098039%)}
.sidebar .sidebar-identity #sidebar-role{color:#c7c7c7}
.sidebar .identity-avatar{background:#3f3f3f;color:hsl(261 45.4545454545% 93.5294117647%)}
.sidebar :focus-visible{outline-color:var(--button-purple-light)}
.workspace-brand .workspace-brand-mark{display:none}
.nav-submenu-arrow{display:none}
.navigation-preview{display:none}
.navigation-preview[hidden]{display:none!important}
@media(min-width:1025px){
 .app-layout{--rail-compact-width:60px;--rail-visible-width:240px;--secondary-width:224px;--side-width:var(--rail-compact-width);--rail-motion:220ms cubic-bezier(.2,.75,.25,1)}
 .app-layout[data-primary-compact=true]{--rail-visible-width:var(--rail-compact-width)}
 .app-layout[data-navigation-docked=true]{--side-width:calc(var(--rail-compact-width) + var(--secondary-width))}
 .app-layout .sidebar{width:var(--rail-visible-width);z-index:50;box-shadow:6px 0 20px rgb(36 36 36 / .13)}
 .app-layout[data-primary-compact=true] .sidebar{box-shadow:none}
 .sidebar .workspace-brand{flex:none;width:calc(100% - 16px);height:48px;min-height:48px;max-height:48px;margin:4px 8px;padding:8px 12px;justify-content:center;background:#fff;visibility:visible;overflow:hidden}
 .sidebar .workspace-brand .workspace-brand-full{display:block;width:184px;max-width:100%;height:auto;flex:none}
 .sidebar .workspace-brand .workspace-brand-mark{display:none;width:36px;max-width:36px;height:auto;flex:none}
 .app-layout[data-primary-compact=true] .workspace-brand{width:44px;padding:6px 4px;visibility:visible}
 .app-layout[data-primary-compact=true] .workspace-brand .workspace-brand-full{display:none}
 .app-layout[data-primary-compact=true] .workspace-brand .workspace-brand-mark{display:block}
 .sidebar .workspace-nav{flex:1 1 auto;min-height:0;padding:8px;gap:2px;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin;scrollbar-color:transparent transparent;overscroll-behavior:contain}
 .sidebar .nav-section{display:flex;flex-direction:column;gap:2px;margin:0;padding:0;border:0}
 .sidebar .nav-section-label{display:none}
 .sidebar .nav-section>a,.sidebar .nav-group-items>a{position:relative;display:flex;align-items:center;justify-content:flex-start;gap:10px;width:100%;height:36px;min-height:36px;max-height:36px;padding:6px 10px;font-size:13px;line-height:20px;font-weight:500;overflow:hidden}
 .sidebar .nav-link-label,.sidebar .nav-group-title>[data-i18n],.sidebar .sidebar-footer>a>[data-i18n]{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .sidebar .nav-icon,.sidebar .nav-group-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;width:24px;height:24px;margin:0}
 .sidebar .nav-icon>.ui-icon,.sidebar .nav-group-icon>.ui-icon{width:20px;height:20px;margin:0;stroke-width:1.8;transform:none}
 .sidebar .nav-section>a[aria-current=page],.sidebar .nav-group-items>a[aria-current=page],.sidebar .nav-group-title[data-current-group=true]{background:#4c4c4c;color:#fff;font-weight:600;box-shadow:none}
 .sidebar .workspace-nav a[data-nav-preview=true],.sidebar .nav-group-title[data-nav-preview=true]{background:#3f3f3f;color:#fff}
 .sidebar .workspace-nav a[data-nav-preview=true] .ui-icon,.sidebar .nav-group-title[data-nav-preview=true] .ui-icon,.sidebar .nav-group-title[data-current-group=true] .ui-icon{color:#fff}
 .sidebar .nav-group{margin:8px 0 0;padding:8px 0 0;border:0;border-top:1px solid hsl(261 48.7179487179% 84.7058823529% / .16)}
 .sidebar .nav-group-title{position:relative;justify-content:flex-start;gap:10px;height:36px;min-height:36px;max-height:36px;padding:6px 10px;font-size:13px;line-height:20px;font-weight:500;letter-spacing:normal;overflow:hidden}
 .sidebar .nav-group-items{gap:2px;margin-top:2px}
 .sidebar .nav-group-arrow{width:16px;height:20px;margin-left:auto}
 .sidebar .nav-group-arrow .ui-icon{width:14px;height:14px;margin:0;stroke-width:1.7}
 .app-layout[data-primary-compact=false] .sidebar a[data-nav-has-children=true]>.nav-submenu-arrow{display:inline-flex;align-items:center;justify-content:center;flex:none;width:14px;height:20px;margin-left:auto}
 .sidebar .nav-submenu-arrow>.ui-icon{width:14px;height:14px;margin:0;stroke-width:1.7}
 .sidebar .nav-section>a>.nav-count,.sidebar .nav-group-items>a>.nav-count{margin-left:auto}
 .app-layout[data-primary-compact=false] .sidebar a[data-nav-has-children=true]>.nav-count:not([hidden])+.nav-submenu-arrow{margin-left:6px}
 .sidebar .sidebar-footer{flex:none;margin-top:auto;padding:6px 8px 8px;border-top:1px solid hsl(261 48.7179487179% 84.7058823529% / .16)}
 .sidebar .sidebar-footer>a{display:flex;align-items:center;justify-content:flex-start;gap:10px;height:36px;min-height:36px;max-height:36px;padding:6px 10px;font-size:12px;line-height:20px;overflow:hidden}
 .sidebar .sidebar-footer>a>.sidebar-external-icon{display:inline-flex;align-items:center;justify-content:center;order:-1;flex:none;width:24px;height:24px}
 .sidebar .sidebar-external-icon>.ui-icon{width:20px;height:20px;margin:0;stroke-width:1.7}
 .sidebar .sidebar-identity{display:flex;align-items:center;gap:0;height:36px;min-height:36px;max-height:36px;padding:0;overflow:hidden}
 .sidebar .sidebar-identity .identity-avatar{display:none}
 .sidebar .sidebar-identity>div{flex:1;min-width:0;overflow:hidden}
 .sidebar .sidebar-identity strong{font-size:var(--admin-font-floor);line-height:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .sidebar .sidebar-identity #sidebar-role{display:block;font-size:var(--admin-font-floor);line-height:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .sidebar .sidebar-identity form{order:-1;flex:none;width:44px;margin:0}
 .sidebar .signout-button{display:inline-flex;align-items:center;justify-content:center;width:44px;min-width:44px;height:36px;min-height:36px;padding:6px 10px}
 .sidebar .signout-button>.ui-icon{width:20px;height:20px;stroke-width:1.7}
 .app-layout[data-primary-compact=true] .nav-link-label,.app-layout[data-primary-compact=true] .nav-group-title>[data-i18n],.app-layout[data-primary-compact=true] .sidebar-footer>a>[data-i18n],.app-layout[data-primary-compact=true] .sidebar-identity>div{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
 /* A native scrollbar must not squeeze the icon rail when the management group overflows. */
 .app-layout[data-primary-compact=true] .workspace-nav{scrollbar-width:none}
 .app-layout[data-primary-compact=true] .workspace-nav::-webkit-scrollbar{display:none;width:0}
 .app-layout[data-primary-compact=true] .nav-section>a,.app-layout[data-primary-compact=true] .nav-group-items>a,.app-layout[data-primary-compact=true] .nav-group-title{gap:0;justify-content:flex-start;min-width:0}
 /* Compact links keep their full accessible count without a detached visual badge. */
 .app-layout[data-primary-compact=true] .nav-count{display:none}
 .app-layout[data-primary-compact=true] .nav-group-arrow{display:none}
 .sidebar .workspace-nav::-webkit-scrollbar{width:3px;background:transparent}
 .sidebar .workspace-nav::-webkit-scrollbar-track{background:transparent}
 .sidebar .workspace-nav::-webkit-scrollbar-thumb{background:transparent;border:0;border-radius:0}
 .sidebar:hover .workspace-nav,.sidebar:focus-within .workspace-nav{scrollbar-color:#7b7b7b transparent}
 .sidebar:hover .workspace-nav::-webkit-scrollbar-thumb,.sidebar:focus-within .workspace-nav::-webkit-scrollbar-thumb{background:#7b7b7b}
 .navigation-preview:not([hidden]){display:flex;flex-direction:column}
 .navigation-preview{position:fixed;left:var(--rail-visible-width);top:56px;bottom:0;width:var(--secondary-width);min-width:0;min-height:0;background:#fff;color:var(--ink);border:0;border-right:1px solid var(--line);border-radius:0;box-shadow:8px 0 24px rgb(36 36 36 / .10);z-index:45;overflow:hidden}
 .navigation-preview[data-placement=docked]{box-shadow:none}
 .navigation-preview-heading{flex:none;padding:23px 18px 10px}
 .navigation-preview-heading h2,.navigation-preview>h2{font-size:18px;font-weight:600;line-height:26px;letter-spacing:-.025em;margin:0;color:var(--ink)}
 .navigation-preview>h2{padding:20px 18px 16px;border-bottom:1px solid var(--line)}
 .navigation-preview-scroll,.navigation-preview>nav{flex:1;min-width:0;min-height:0;padding:8px 8px 16px;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;scroll-padding-block:8px;scrollbar-width:thin;scrollbar-color:transparent transparent}
 .navigation-preview-group{margin:0 0 18px}
 .navigation-preview-group:last-child{margin-bottom:0}
 .navigation-preview h3{font-size:12px;font-weight:500;line-height:20px;letter-spacing:normal;text-transform:none;color:#6d7683;margin:0 0 5px;padding:0 10px}
 .navigation-preview a{display:flex;align-items:center;min-width:0;height:36px;min-height:36px;padding:8px 10px;border:0;border-radius:0;font-size:14px;line-height:20px;font-weight:450;color:#4f4f4f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-decoration:none}
 .navigation-preview a>span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
 .navigation-preview a:hover{background:#f7f7f7;color:var(--ink)}
 .navigation-preview a[aria-current=page],.navigation-preview a[data-active=true]{background:#f3f3f3;color:#2d2d2d;font-weight:650}
 .navigation-preview :focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:-2px;border-radius:0}
 .navigation-preview-scroll::-webkit-scrollbar,.navigation-preview>nav::-webkit-scrollbar{width:3px;background:transparent}
 .navigation-preview-scroll::-webkit-scrollbar-track,.navigation-preview>nav::-webkit-scrollbar-track{background:transparent}
 .navigation-preview-scroll::-webkit-scrollbar-thumb,.navigation-preview>nav::-webkit-scrollbar-thumb{background:transparent;border:0;border-radius:0}
 .navigation-preview:hover .navigation-preview-scroll,.navigation-preview:focus-within .navigation-preview-scroll,.navigation-preview:hover>nav,.navigation-preview:focus-within>nav{scrollbar-color:#aeaeae transparent}
 .navigation-preview:hover .navigation-preview-scroll::-webkit-scrollbar-thumb,.navigation-preview:focus-within .navigation-preview-scroll::-webkit-scrollbar-thumb,.navigation-preview:hover>nav::-webkit-scrollbar-thumb,.navigation-preview:focus-within>nav::-webkit-scrollbar-thumb{background:#aeaeae}
 /* The module keeps its own scoped link model and responsive select. The shell is the desktop landmark. */
 .app-layout[data-navigation-docked=true] .analytics-workspace{grid-template-columns:minmax(0,1fr)}
 .app-layout[data-navigation-docked=true] .analytics-workspace>.analytics-navigation{display:none}
 .app-layout[data-secondary-navigation=true][data-navigation-docked=true] .workspace-footer{padding-left:32px}
}

.app-layout[data-secondary-navigation=true] .workspace-content{margin:0;border:0}
.app-layout[data-secondary-navigation=true] #workspace-main{padding:0;max-width:none;margin:0;width:100%}
@media(min-width:1101px){.app-layout[data-secondary-navigation=true] .workspace-footer{padding-left:256px}}
@media(max-width:1024px){.navigation-preview{display:none!important}.sidebar .nav-section>a,.sidebar .nav-group-items>a{min-height:44px}}
@media(prefers-reduced-motion:no-preference) and (min-width:1025px){
 .app-layout{transition:grid-template-columns var(--rail-motion)}
 .app-layout .sidebar{transition:width var(--rail-motion),box-shadow var(--rail-motion)}
 .navigation-preview{transition:left var(--rail-motion),box-shadow var(--rail-motion)}
}
@media(max-width:1024px){.sidebar .workspace-nav{scrollbar-width:auto}.sidebar .workspace-nav::-webkit-scrollbar{width:5px}.sidebar .workspace-nav::-webkit-scrollbar-track{background:hsl(261 48.4848484848% 12.9411764706%)}.sidebar .workspace-nav::-webkit-scrollbar-thumb{background:#7b7b7b;border:0;border-radius:0}}
@media(pointer:coarse){.sidebar .nav-section>a,.sidebar .nav-group-items>a,.sidebar .nav-group-title,.sidebar .sidebar-footer>a,.sidebar .signout-button{min-height:44px}}
@media(pointer:coarse) and (min-width:1025px){.sidebar .nav-section>a,.sidebar .nav-group-items>a,.sidebar .nav-group-title{height:44px;max-height:44px}.sidebar .sidebar-footer>a,.sidebar .sidebar-identity,.sidebar .signout-button{height:44px;min-height:44px;max-height:44px}.navigation-preview a{height:44px;min-height:44px}}

/* Keep native disclosure and keyboard behavior while animating its content. */
.sidebar .nav-group-arrow .ui-icon{transition:transform var(--nav-disclosure-motion) var(--ease)}
@supports selector(details::details-content) and (interpolate-size:allow-keywords){
 .sidebar .nav-group{interpolate-size:allow-keywords}
 .sidebar .nav-group::details-content{
  block-size:0;content-visibility:hidden;overflow:clip;
  transition:block-size var(--nav-disclosure-motion) var(--ease),content-visibility var(--nav-disclosure-motion) allow-discrete
 }
 .sidebar .nav-group[open]::details-content{block-size:auto;content-visibility:visible}
 @media(prefers-reduced-motion:reduce){.sidebar .nav-group::details-content{transition:none}}
}

/* A single desktop header keeps both navigation tiers aligned on every module. */
@media screen and (min-width:1025px){
 .app-layout{
  --workspace-header-height:56px;
  --rail-compact-width:58px;
  --secondary-width:180px;
 }
 .app-layout::before{
  content:"";position:fixed;z-index:30;inset:0 auto auto 0;pointer-events:none;
  width:var(--side-width);height:var(--workspace-header-height);
  background:var(--surface);border-bottom:1px solid var(--rule);
 }
 .app-layout .workspace-content{margin:0;border:0;min-height:100dvh}
 .app-layout .topbar{
  height:var(--workspace-header-height);
  min-height:var(--workspace-header-height);
 }
 .app-layout .sidebar{
  top:var(--workspace-header-height);
  height:calc(100dvh - var(--workspace-header-height));
  background:hsl(261 48.4848484848% 12.9411764706%);
  border-color:#363636;
 }
 .app-layout .sidebar .workspace-brand{
  position:fixed;
  inset:4px auto auto 18px;
  width:168px;
  height:48px;
  margin:0;
  padding:0;
  background:transparent;
 }
 .app-layout .sidebar .workspace-brand .workspace-brand-full{display:block;width:100%}
 .app-layout .sidebar .workspace-brand .workspace-brand-mark{display:none}
 .app-layout .workspace-brand:focus-visible{outline-color:var(--button-purple-deep);outline-offset:2px}
 .app-layout .workspace-nav{padding:12px 7px 8px}
 .app-layout .navigation-preview{top:var(--workspace-header-height);border-right-color:#eeeeee}
 .app-layout .navigation-preview-heading{padding:23px 14px 7px 30px}
 .app-layout .navigation-preview-heading h2{font-size:16px;font-weight:550;line-height:22px;letter-spacing:-.01em}
 .app-layout .navigation-preview-scroll{
  padding:4px 8px 14px 10px;
  scrollbar-color:#cfd0d4 transparent;
 }
 .app-layout .navigation-preview-scroll::-webkit-scrollbar{width:5px}
 .app-layout .navigation-preview-scroll::-webkit-scrollbar-thumb{background:#cfd0d4}
 .app-layout .navigation-preview-group{margin-bottom:12px}
 .app-layout .navigation-preview-group:last-child{margin-bottom:0}
 .app-layout .navigation-preview h3{padding-inline:20px 5px;margin-bottom:4px;color:#74747e}
 .app-layout .navigation-preview a{padding-inline:20px 6px;font-size:13px;line-height:18px;color:#34343d}
 .app-layout .navigation-preview a[aria-current=page]{background:#f1f1f3;color:hsl(261 15.7894736842% 11.1764705882%)}
}
@media screen and (min-width:1025px) and (pointer:fine){
 .app-layout :is(.nav-section>a,.nav-group-items>a,.nav-group-title){height:32px;min-height:32px;max-height:32px;padding-block:4px}
 .app-layout :is(.nav-icon,.nav-group-icon)>.ui-icon{width:17px;height:17px}
 .app-layout .navigation-preview a{height:32px;min-height:32px;padding-block:7px}
}

/* Workspace detail pass: clear actions, denser records, and an always-reachable composer. */
.task-completion-action{display:inline-flex;align-items:center;justify-content:center;gap:5px;width:auto;height:28px;min-width:76px;border:1px solid transparent;background:transparent;color:var(--micro-ink);vertical-align:middle;margin-right:8px;padding:4px 7px}.task-completion-label{font-size:var(--admin-font-floor);line-height:18px;white-space:nowrap}
.task-completion-action .ui-icon{width:16px;height:16px;stroke-width:1.8}
.task-completion-action:hover,.task-completion-action:focus-visible{background:var(--button-purple-light);border-color:var(--button-purple-deep);color:var(--button-purple-deep)}
.task-completion-action:disabled{cursor:wait;opacity:.55}
.crm-batch-select{accent-color:var(--button-purple-deep)}
.pipeline-scope-summary{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border:1px solid var(--line);border-bottom:0;background:#fff;font-size:12px;line-height:18px}
.pipeline-scope-summary strong{font-weight:550}.pipeline-scope-summary span{color:var(--muted)}
.kanban-count{color:var(--muted);font-size:var(--admin-font-floor);font-variant-numeric:tabular-nums;white-space:nowrap;letter-spacing:0;font-weight:500}
.activity-type-label,.filter-order-hint{display:inline-flex;align-items:center;gap:7px;white-space:nowrap}
.activity-type-label .ui-icon{width:16px;height:16px;stroke-width:1.7;color:var(--micro-ink)}
.activity-date{font-variant-numeric:tabular-nums;white-space:nowrap}
.filter-order-hint{font-size:var(--admin-font-floor);line-height:18px;color:var(--muted);margin-left:auto}.filter-order-hint .ui-icon{width:13px;height:13px}
.intake-message-preview{display:flex;flex-direction:column;gap:3px;max-width:420px;min-width:220px;margin-top:5px;line-height:17px;white-space:normal;overflow:visible}
.intake-message-preview .intake-subject{font-weight:500;font-size:12px;color:#575757;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.intake-message-preview>span{font-size:12px;color:var(--muted);white-space:normal;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}
.quote-list-table th:nth-child(5),.quote-list-table td:nth-child(5){text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.quote-list-table td:nth-child(4){font:12px/20px var(--font-mono);color:#656565;letter-spacing:.02em}
.admin-event-label{display:block;font-weight:500}.admin-event-code{display:block;margin-top:4px;font:var(--admin-font-floor)/16px var(--font-mono);color:var(--muted)}
.knowledge-source-label{display:inline-block;max-width:280px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;vertical-align:middle;color:var(--muted)}
.ops-filter-error{flex:0 0 100%;width:100%;padding:10px 12px;border:1px solid #ecd5da;background:#fff7f8;color:var(--danger);font-size:12px;line-height:18px}.ops-filter-error[hidden]{display:none}
.agent-conversation-picker{display:none}
.agent-starters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:22px;text-align:left;max-width:780px;width:100%}
.agent-starter{display:flex;align-items:center;gap:10px;min-height:56px;padding:12px 14px;border:0;background:var(--surface-inset);font-size:12px;line-height:18px;color:#585858;text-align:left}
.agent-starter>span{flex:1}.agent-starter>.ui-icon{width:17px;height:17px;stroke-width:1.7;flex:none}.agent-starter>.ui-icon:last-child{width:14px;height:14px;color:#969696}
.agent-starter:hover,.agent-starter:focus-visible{background:var(--button-purple-light);color:var(--ink)}
@media(min-width:1025px){
 #workspace-main{padding-top:28px}.page-heading{margin-bottom:20px}
 #workspace-page[data-view-kind=list]>.page-heading .page-description,#workspace-page[data-view-kind=board]>.page-heading .page-description{display:none}
 #workspace-page[data-view-kind=list]>.page-heading,#workspace-page[data-view-kind=board]>.page-heading{align-items:center;margin-bottom:18px}
 .crm-viewbar{min-height:40px;padding-top:2px;padding-bottom:2px}.crm-viewtabs button{min-height:36px}
 #workspace-page[data-view-kind=list]>.filter-toolbar,#workspace-page[data-view-kind=board]>.filter-toolbar{padding-top:10px;padding-bottom:10px}
 .data-panel td{padding-top:11px;padding-bottom:11px}.cell-sub{margin-top:2px;line-height:17px}
 body[data-workspace-tab=agent] .workspace-content{height:100dvh;min-height:0}
 body[data-workspace-tab=agent] #workspace-main{display:flex;flex-direction:column;min-height:0;overflow:hidden;padding-top:24px;padding-bottom:20px}
 body[data-workspace-tab=agent] #workspace-page{display:flex;flex:1;flex-direction:column;min-height:0}
 body[data-workspace-tab=agent] .page-heading{flex:none;margin-bottom:20px}
 body[data-workspace-tab=agent] .workspace-footer{flex:none}
 body[data-workspace-tab=agent] .wb-chat{flex:1;min-height:0;align-items:stretch}
 body[data-workspace-tab=agent] .wb-chat>section.data-panel{display:flex;flex-direction:column;min-height:0;margin:0;overflow:hidden}
 body[data-workspace-tab=agent] .wb-chat .panel-heading{flex:none}
 body[data-workspace-tab=agent] .wb-chat .wb-list{flex:1;min-height:0;max-height:none;overflow-y:auto}
 body[data-workspace-tab=agent] .wb-chat-main{display:flex;flex-direction:column;min-height:0;overflow:hidden}
 body[data-workspace-tab=agent] .wb-chat-messages{flex:1;min-height:100px;max-height:none;overflow-y:auto;padding:24px}
 body[data-workspace-tab=agent] .wb-chat-messages>.empty-state{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-height:100%;padding:16px 20px;text-align:left}
 body[data-workspace-tab=agent] .wb-chat-form{display:flex;flex-direction:column;gap:8px;flex:none;max-height:65%;overflow:hidden;padding:14px 18px}
 body[data-workspace-tab=agent] .wb-chat-form textarea{min-height:72px;max-height:160px;padding:11px 12px}
 body[data-workspace-tab=agent] .wb-chat-controls{flex:none;gap:10px;margin-top:2px;flex-wrap:wrap}
 body[data-workspace-tab=agent] .wb-chat-controls>div{display:flex;flex-wrap:wrap;gap:8px 14px}
 body[data-workspace-tab=agent] .wb-chat-controls .button{margin-left:auto;min-height:36px}
 body[data-workspace-tab=agent] .wb-chat-form>details{flex:0 1 auto;min-height:18px;max-height:180px;overflow-y:auto;margin-top:0}body[data-workspace-tab=agent] .wb-chat-form>details>summary{position:sticky;top:0;z-index:1;background:#fbfbfb}
 body[data-workspace-tab=agent] .wb-chat-form [data-form-error]:empty{display:none}
 body:is([data-workspace-tab=security],[data-workspace-tab=health],[data-workspace-tab=backup],[data-workspace-tab=license]) .wb-properties{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 26px;padding:20px 22px}
 .model-connection-form .wb-properties{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 24px;padding:20px 0}
 .settings-preferences-primary,.settings-identity-compact{grid-template-columns:220px minmax(0,1fr);gap:24px;padding:20px 24px;margin-bottom:18px}
 .settings-preferences-primary .settings-properties{display:flex;align-items:flex-start;gap:24px;flex-wrap:wrap;padding:0}
 .settings-preferences-primary .form-field{width:240px;flex:none}.settings-preferences-primary .section-note{flex:1;min-width:200px;margin-top:26px}
 .settings-identity-compact .settings-properties{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;padding:0}
 .settings-identity-compact .property{padding-bottom:0}.settings-identity-compact .settings-description p{font-size:12px;line-height:18px}
}
@media(max-width:1024px){
 .pipeline-scope-summary{align-items:flex-start;flex-direction:column;gap:4px}.filter-order-hint{margin-left:0}
 .agent-conversation-picker{display:block;width:100%;font-size:12px;color:var(--muted)}.agent-conversation-picker>span{display:block;margin-bottom:6px}.agent-conversation-picker select{min-height:44px}
 body[data-workspace-tab=agent] .wb-chat>section.data-panel{display:none}
 body[data-workspace-tab=agent] .wb-chat-messages{height:220px;min-height:160px;max-height:35dvh;padding:18px}
 body[data-workspace-tab=agent] .wb-chat-messages>.empty-state{min-height:0;padding:8px 4px;text-align:left}body[data-workspace-tab=agent] .wb-chat-messages>.empty-state>h2{font-size:16px;line-height:22px}body[data-workspace-tab=agent] .wb-chat-messages>.empty-state>p{display:none}
 body[data-workspace-tab=agent] .wb-chat-form{padding:16px}
 body[data-workspace-tab=agent] .wb-chat-form textarea{min-height:72px}
 .agent-starters{grid-template-columns:1fr;margin-top:10px;gap:6px}.agent-starter{min-height:44px;padding:10px 12px}
 .task-completion-action{min-width:36px;min-height:36px;margin-right:7px}.intake-message-preview{min-width:180px;max-width:300px}
}
@media(max-width:767px){.settings-identity-compact .wb-properties{padding:16px;gap:14px}.admin-event-code{max-width:240px;overflow-wrap:anywhere}.knowledge-source-label{max-width:180px}}
@media(pointer:coarse),(max-width:767px){.task-completion-action{min-width:44px;min-height:44px}}
@media(pointer:coarse){.agent-starter{min-height:44px}}
@media(pointer:coarse),(max-width:767px){
 .pagination>button{min-width:44px;min-height:44px;width:44px;height:44px;padding:10px}
 .intake-tabs>button,.wb-toolbar>.button,.table-action-group>button.text-link{min-height:44px}
 .table-action-group>button.text-link{display:inline-flex;align-items:center;gap:5px;padding:8px 3px}
 body[data-workspace-tab=agent] .wb-chat-form>details>summary{min-height:44px;line-height:20px;padding:12px 0;box-sizing:border-box}
}
/* Record lists retain their column and record context while the data body scrolls. */
.record-list-scroll{position:relative;isolation:isolate;max-height:min(620px,65dvh);outline-offset:-2px}
.record-list-scroll th{position:sticky;top:0;z-index:4;background:#fbfbfb;box-shadow:0 1px 0 var(--line)}
.record-list-scroll .cell-primary{position:sticky;left:0;z-index:2;width:260px;min-width:220px;max-width:300px;background:#fff;box-shadow:1px 0 0 var(--line)}
.record-list-scroll .cell-primary .record-link{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;min-width:0;max-width:100%;overflow-wrap:anywhere;text-align:left}
.record-list-scroll th.record-list-identity{left:0;z-index:6;box-shadow:1px 1px 0 var(--line)}
.record-list-scroll .cell-actions{position:sticky;right:0;z-index:2;background:#fff;box-shadow:-1px 0 0 var(--line)}
.record-list-scroll th:last-child:has(.sr-only){right:0;z-index:5;box-shadow:-1px 1px 0 var(--line)}
.record-list-scroll .crm-selection-cell{width:44px;min-width:44px!important;padding:0!important;background:#fff}
.record-list-scroll th.crm-selection-cell{background:#fbfbfb}
.crm-select-target{display:grid;place-items:center;width:44px;min-height:44px;margin:0;cursor:pointer}
.crm-select-target input{margin:0}
.crm-column-required{font-size:var(--admin-font-floor);color:var(--muted);margin-left:4px}
.crm-viewbar .crm-viewtabs{flex:1 1 300px;min-width:0;max-width:100%;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:thin;overscroll-behavior-x:contain}
.crm-viewbar .crm-viewtabs>span{display:flex;flex:none;flex-wrap:nowrap;gap:5px}
.crm-viewbar .crm-viewtabs button{flex:none;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.crm-viewbar .crm-list-actions{flex:none}
.record-list-scroll tbody tr:hover>td{background:hsl(261 66.6666666667% 98.8235294118%)}
.record-list-scroll tbody tr:has([data-crm-select]:checked)>td{background:#f4f4f4}
@media(min-width:768px){
 .record-list-scroll .crm-selection-cell{position:sticky;left:0;z-index:3}
 .record-list-scroll th.crm-selection-cell{z-index:7}
 .record-list-scroll .crm-selection-cell+.cell-primary,.record-list-scroll .crm-selection-cell+th.record-list-identity{left:44px}
}
@media(min-width:1101px) and (min-height:600px){
 body:has(#workspace-page>.connected-record-list>.data-panel>.record-list-scroll) .workspace-content{display:flex;flex-direction:column;height:calc(100dvh - 16px);min-height:0}
 body:has(#workspace-page>.connected-record-list>.data-panel>.record-list-scroll) :is(.topbar,.workspace-footer){flex:none}
 body:has(#workspace-page>.connected-record-list>.data-panel>.record-list-scroll) #workspace-main{display:flex;flex-direction:column;flex:1;min-height:0;overflow:auto}
 #workspace-page:has(>.connected-record-list>.data-panel>.record-list-scroll){display:flex;flex-direction:column;flex:1;min-height:0}
 #workspace-page:has(>.connected-record-list>.data-panel>.record-list-scroll)>:not(.connected-record-list){flex:none}
 #workspace-page>.connected-record-list:has(>.data-panel>.record-list-scroll){display:flex;flex-direction:column;flex:1;min-height:0}
 #workspace-page>.connected-record-list:has(>.data-panel>.record-list-scroll)>:not(.data-panel){flex:none}
 #workspace-page>.connected-record-list>.data-panel:has(>.record-list-scroll){display:flex;flex-direction:column;flex:1;min-height:156px}
 #workspace-page>.connected-record-list>.data-panel>.record-list-scroll{flex:1;min-height:100px;max-height:none;overscroll-behavior:contain}
 #workspace-page>.connected-record-list>.data-panel>.table-footer{flex:none}
}
@media(max-width:767px){
 .crm-viewbar .crm-viewtabs{flex-basis:100%}
 .crm-viewbar .crm-viewtabs button{max-width:180px}
 .crm-columns{gap:6px}
 .crm-columns label{display:flex;align-items:center;gap:8px;min-height:44px}
 .crm-columns label input{flex:none;margin:0}
 .record-list-scroll .cell-primary{width:160px;min-width:160px;max-width:160px}
 .record-list-scroll .crm-selection-cell{position:static}
 .record-list-scroll th.crm-selection-cell{position:sticky;top:0;z-index:4}
 .record-list-scroll .cell-primary,.record-list-scroll th.record-list-identity{left:0}
}
@media(max-width:380px){.record-list-scroll .cell-primary{width:140px;min-width:140px;max-width:140px}}
/* Phone task identity stays readable beside a distinct completion action. */
@media(max-width:1024px){
 body[data-workspace-tab=tasks] .record-list-scroll .status-inline{gap:6px;min-width:0;flex-wrap:nowrap}
 body[data-workspace-tab=tasks] .record-list-scroll .task-completion-action{min-height:44px;margin-right:0}
 body[data-workspace-tab=tasks] .record-list-scroll .table-task-title{flex:1;min-width:0}
}
@media(max-width:767px){
 body[data-workspace-tab=tasks] .record-list-scroll .cell-primary,body[data-workspace-tab=tasks] .record-list-scroll th.record-list-identity{width:clamp(160px,calc(100vw - 160px),220px);min-width:clamp(160px,calc(100vw - 160px),220px);max-width:clamp(160px,calc(100vw - 160px),220px)}
 body[data-workspace-tab=tasks] .record-list-scroll .task-completion-label{display:none}
 body[data-workspace-tab=tasks] .record-list-scroll .task-completion-action{flex:0 0 44px;width:44px;min-width:44px;max-width:44px;height:44px;min-height:44px;padding:12px;gap:0}
 body[data-workspace-tab=tasks] .record-list-scroll .task-completion-action .ui-icon{width:18px;height:18px}
}
.filter-submit>.ui-icon{display:none}
@media(max-width:767px){
 .crm-viewbar .crm-list-actions{gap:6px}
 .crm-viewbar [data-crm-advanced],.crm-viewbar [data-crm-columns],.filter-toolbar .filter-submit{position:relative;flex:0 0 44px;width:44px;min-width:44px;max-width:44px;height:44px;min-height:44px;padding:12px;gap:0}
 .crm-viewbar .crm-toolbar-label,.filter-submit-label{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
 .crm-viewbar [data-crm-save-view]{min-height:44px;white-space:nowrap}
 .filter-toolbar .filter-group{gap:6px}
 .filter-toolbar:has(>.filter-order-hint)>.filter-group{flex-basis:100%}
 .filter-toolbar .filter-group>.search-field{flex:1 1 100%;width:100%;min-width:0;max-width:none}
 .filter-toolbar .filter-group:not(:has(select))>.search-field{flex:1 1 0;width:auto}
 .filter-toolbar .filter-group>.search-field input{height:44px;min-height:44px}
 .filter-toolbar .filter-group>label:not(.search-field){flex:1 1 0;min-width:0}
 .filter-toolbar .filter-select{width:100%;min-width:0;max-width:none;height:44px;min-height:44px;padding:8px 25px 8px 8px}
 .filter-toolbar .filter-submit>.ui-icon{display:block;width:18px;height:18px}
}
/* Shared page identity and topbar: one hierarchy across every workspace module. */
.page-heading>.page-title-block{min-width:0;max-width:100%}
.page-heading>.heading-actions{min-width:0;max-width:100%;gap:8px;row-gap:6px}
.page-heading>.heading-actions .button{min-height:36px;font-weight:500;box-shadow:none}
.page-heading>.heading-actions .button:not(.button-primary):not(.button-danger){border-color:transparent;background:transparent;color:#636363}
.page-heading>.heading-actions .button:not(.button-primary):not(.button-danger):hover:not(:disabled){border-color:transparent;background:#ededed;color:var(--ink)}
.page-heading>.heading-actions .button-primary{font-weight:550}
.page-heading>.heading-actions .button-primary:hover:not(:disabled){box-shadow:none;filter:brightness(.94)}
.page-heading>.heading-actions>.text-link{display:inline-flex;align-items:center;min-height:36px;padding:6px 8px;color:var(--muted);font-size:12px}
.page-heading>.heading-actions>.text-link:hover{background:#ededed;color:var(--ink)}
/* Shared topbar controls. Search has a visible field edge. The tools use lighter surfaces. */
.topbar-actions{gap:10px;margin-inline-start:auto;flex-shrink:0}
.topbar .topbar-brand{display:none}
.topbar :is(.search-trigger,.workspace-test-switch,.workspace-notification-trigger,.language-label :where(select)){
 min-height:32px;height:32px;border:1px solid transparent;border-radius:0;background:transparent;
 color:var(--micro-ink);font-size:var(--type-body);line-height:var(--leading-body);box-shadow:none;
 transition:background-color var(--motion-fast) var(--ease),border-color var(--motion-fast) var(--ease),box-shadow var(--motion-fast) var(--ease),transform var(--motion-fast) var(--ease)
}
.topbar .search-trigger{display:inline-flex;align-items:center;gap:8px;min-width:224px;padding:0 10px;border-color:var(--rule);background:var(--surface);white-space:nowrap}
.topbar .search-trigger>.ui-icon{width:15px;height:15px;flex:none;color:inherit}
.topbar .search-shortcut{display:inline-flex;gap:4px;margin-inline-start:auto}
.topbar .search-shortcut kbd{
 display:inline-grid;place-items:center;inline-size:32px;block-size:18px;margin:0;padding:0;
 border:1px solid var(--rule-strong);border-radius:0;background:var(--surface);color:var(--micro-ink);box-shadow:none;
 font:500 var(--type-micro)/var(--leading-micro) var(--font-mono);font-variant-numeric:tabular-nums
}
.topbar .workspace-test-switch{display:inline-flex;align-items:center;justify-content:center;gap:7px;flex:none;padding:0 6px;font-weight:500;white-space:nowrap}
.workspace-switch-glyph{
 display:block;position:relative;flex:none;inline-size:34px;block-size:18px;
 border-radius:var(--radius-full);background:var(--switch-off);
 transition:background-color var(--motion-fast) var(--ease)
}
.workspace-switch-glyph::after{
 position:absolute;content:"";inline-size:12px;block-size:12px;inset-inline-start:3px;inset-block-start:3px;
 border-radius:var(--radius-full);background:var(--surface);box-shadow:var(--shadow-1);
 transition:transform var(--motion-base) var(--ease)
}
[role=switch][aria-checked=true]>.workspace-switch-glyph{background:var(--button-purple-deep)}
[role=switch][aria-checked=true]>.workspace-switch-glyph::after{transform:translateX(16px)}
.topbar .test-mode-compact{display:none}
.topbar .workspace-notification-trigger{
 display:inline-flex;align-items:center;justify-content:center;flex:none;position:relative;min-width:44px;width:auto;padding:0 6px;gap:5px
}
.topbar .workspace-notification-trigger>.ui-icon{width:18px;height:18px;flex:none;stroke-width:1.8;color:inherit}
.topbar .workspace-notification-count{
 position:static;inset:auto;display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;min-height:18px;
 padding:0 3px;border:0;border-radius:var(--radius-full);background:var(--violet-surface);color:var(--violet-ink);box-shadow:0 0 0 2px var(--surface);
 font:600 var(--type-micro)/var(--leading-micro) var(--font-mono);font-variant-numeric:tabular-nums;white-space:nowrap
}
.topbar .workspace-notification-count[hidden]{display:none}
.topbar .workspace-notification-trigger.has-alerts .workspace-notification-count{background:var(--notice-alert);color:var(--surface)}
.topbar .workspace-notification-trigger.has-error{color:var(--amber-ink)}
.topbar .language-label{display:block;position:relative;flex:none}
.topbar .language-label select{
 appearance:none;width:70px;max-width:none;padding:0 22px 0 8px;font-weight:500;cursor:pointer
}
.topbar .language-arrow{
 position:absolute;inset-inline-end:7px;inset-block-start:50%;display:inline-flex;color:var(--micro-ink);pointer-events:none;
 transform:translateY(-50%);transition:transform var(--motion-fast) var(--ease)
}
.topbar .language-arrow>.ui-icon{width:12px;height:12px}
.topbar :is(.search-trigger,.workspace-test-switch,.workspace-notification-trigger,.language-label :where(select)):hover,
.topbar .workspace-notification-trigger[aria-expanded=true]{background-color:var(--control-hover)}
.topbar .search-trigger:hover{border-color:var(--rule-strong);background:var(--surface);box-shadow:var(--shadow-1)}
.topbar :is(.search-trigger,.workspace-test-switch,.workspace-notification-trigger,.language-label :where(select)):not(:disabled):active{
 transform:translateY(1px);background:color-mix(in srgb,var(--control-hover) 45%,var(--rule));border-color:var(--rule-strong);box-shadow:none
}
.topbar .language-label select:active+.language-arrow{transform:translateY(calc(-50% + 1px))}
.topbar :is(.search-trigger,.workspace-test-switch,.workspace-notification-trigger,.language-label :where(select)):focus-visible{
 border-color:var(--button-purple-deep);outline:1px solid var(--button-purple-deep);outline-offset:-1px;box-shadow:var(--focus-ring)
}
:lang(zh) .topbar :is(.search-shortcut kbd,.workspace-notification-count){font-size:var(--type-micro-zh)}
@media (forced-colors:active){
 .workspace-switch-glyph{border:1px solid ButtonText}
 .workspace-switch-glyph::after{inset-inline-start:2px;inset-block-start:2px;background:ButtonText}
 .topbar .workspace-notification-count{outline:1px solid ButtonText}
}
@media(min-width:768px){.page-heading>.page-title-block{flex:1 1 220px}}
@media(max-width:1024px){
 .page-heading h1{font-size:24px;line-height:32px}
 .topbar .topbar-brand{display:inline-flex;align-items:center;flex:0 1 116px;min-inline-size:0;min-block-size:44px}
 .topbar .topbar-brand-full{display:block;inline-size:100%;block-size:auto}
 .topbar .topbar-brand-mark{display:none}
 .topbar .topbar-brand:focus-visible{outline:1px solid var(--button-purple-deep);outline-offset:-1px;box-shadow:var(--focus-ring)}
 .topbar :is(.search-trigger,.workspace-test-switch,.workspace-notification-trigger,.language-label :where(select)){min-height:44px;height:44px}
 .topbar .search-trigger{width:44px;min-width:44px;padding:0;justify-content:center}
 .topbar .search-trigger>span{display:none}
 .topbar-actions{gap:6px}
}
@media(max-width:767px){
 .page-heading h1{font-size:22px;line-height:30px}
 .page-heading>.page-title-block{width:100%;grid-template-columns:24px minmax(0,1fr);text-align:left}
 .page-title-block>.page-title-icon{width:24px;height:24px}
 .page-heading>.heading-actions{width:100%;align-self:stretch}
 .page-heading>.heading-actions .button,.page-heading>.heading-actions>.text-link{min-height:44px}
 .topbar{padding-inline:8px;gap:8px}
 .topbar-actions{gap:4px}
 .topbar .workspace-test-switch{width:44px;min-width:44px;padding:0;flex-direction:column;gap:2px}
 .topbar .test-mode-label{display:none}
 .topbar .test-mode-compact{display:block;font-size:var(--admin-font-floor);line-height:var(--leading-micro)}
 :lang(zh) .topbar .test-mode-compact{font-size:var(--type-micro-zh)}
 .topbar .language-label select{width:68px;padding-inline:6px 18px}
}
@media(max-width:390px){
 .topbar .workspace-notification-trigger{padding-inline:2px;gap:4px}
 .topbar .language-label select{width:56px;padding-inline:4px 17px}
}
@media(max-width:360px){
 .topbar{padding-inline:6px;gap:6px}
 .topbar-actions{gap:3px}
 .topbar .topbar-brand{flex-basis:36px;justify-content:center}
 .topbar .topbar-brand-full{display:none}
 .topbar .topbar-brand-mark{display:block;inline-size:26px;max-inline-size:100%;block-size:auto}
 .topbar .workspace-notification-trigger{padding-inline:0;gap:3px}
 .topbar .workspace-notification-count{padding-inline:2px}
 .topbar .language-label select{width:52px;padding-inline:2px 18px}
}
@media(pointer:coarse){
 .page-heading>.heading-actions .button,.page-heading>.heading-actions>.text-link{min-height:44px}
 .topbar :is(.search-trigger,.workspace-test-switch,.workspace-notification-trigger,.language-label :where(select)){min-height:44px;height:44px}
}
/* Content first: shared surfaces, meaningful boundaries, and direct record actions. */
.page-description:empty{display:none}
#workspace-page[data-view-kind=list]>.page-heading .page-description,
#workspace-page[data-view-kind=board]>.page-heading .page-description{display:none}
.crm-viewbar .button:not(.button-primary):not(.button-danger){border-color:transparent;background:transparent}
.crm-viewbar .button:not(.button-primary):not(.button-danger):hover:not(:disabled){background:#f6f6f6}
.record-actionbar .button:not(.button-primary):not(.button-danger){border-color:transparent;background:transparent;color:#646464}
.record-actionbar .button:not(.button-primary):not(.button-danger):hover:not(:disabled){background:#f6f6f6;color:var(--ink)}
.wb-kpis{border:0}
.wb-kpi{border-right:0}
.wb-kpi-icon,.wb-kpi>.metric-icon{background:transparent;color:#727987}
body[data-workspace-tab=memory] #workspace-page>.wb-panel>.panel-heading:not(:has(a,button)),
body[data-workspace-tab=reports] #workspace-page[data-view-kind=list]>.wb-panel>.panel-heading:not(:has(a,button)),
body[data-workspace-tab=rules] #workspace-page>.wb-panel>.panel-heading:not(:has(a,button)){display:none}
body[data-workspace-tab=memory] .wb-viewbar>a.button{min-height:40px;border:1px solid transparent;background:transparent;color:var(--muted);box-shadow:none;padding:8px 6px}
body[data-workspace-tab=memory] .wb-viewbar>a.button-primary{border-color:var(--button-purple-deep);background:var(--button-purple-light);color:var(--button-purple-deep);font-weight:650}
body[data-workspace-tab=memory] .wb-viewbar>.button:not(.button-primary):hover:not(:disabled){background:#f6f6f6}
body[data-workspace-tab=memory] .wb-viewbar>button.button{border-color:transparent;background:transparent}
.pipeline-scope-summary{border:0}
.kanban:has(>.kanban-column:only-child){grid-template-columns:minmax(0,1fr)}
.kanban:has(>.kanban-column:only-child) .kanban-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));align-items:stretch}
.kanban:has(>.kanban-column:only-child) .deal-card{display:flex;flex-direction:column}
.kanban:has(>.kanban-column:only-child) .deal-amount{margin-top:auto;padding-top:14px}
.deal-card:focus-visible{outline-offset:-3px}
.stage-summary>div[data-stage]{display:block}
.overview-stage-link{display:grid;grid-template-columns:110px minmax(0,1fr) 30px;align-items:center;gap:12px;min-height:40px;padding:4px 0;color:inherit;text-decoration:none}
.overview-stage-link:hover{background:#f8f8f8;text-decoration:none}
.overview-stage-link:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:2px}
.overview-stage-link:hover .stage-label{color:var(--button-purple-deep)}
.overview-task-completion{width:auto;min-width:84px;height:32px;margin:0;padding:6px;flex:none;color:#656d7b}
.overview-task-completion .task-completion-label{font-size:var(--admin-font-floor)}
.stack-end.due-overdue{color:var(--danger)}
.quote-status-filter{font:inherit;font-size:var(--admin-font-floor);line-height:18px;cursor:pointer;min-height:30px;text-align:left}
.quote-status-filter:hover{filter:brightness(.96);text-decoration:underline;text-underline-offset:3px}
.quote-status-filter[aria-pressed=true]{font-weight:650}
.quote-status-filter:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:2px}
.operations-record-name{font:inherit;font-weight:550;text-align:left;text-decoration:none}
.quote-mobile-customer,.quote-mobile-currency{display:none}
.record-list-scroll:has(>.quote-list-table){scroll-padding-block-start:44px;scroll-padding-inline-start:260px}
.operations-context-help{padding:12px 18px;font-size:12px;line-height:20px;color:var(--muted)}
.operations-context-help>summary{width:fit-content;max-width:100%;min-height:32px;cursor:pointer;color:#646464;font-weight:500;list-style-position:inside}
.operations-context-help[open]>summary{margin-bottom:8px}
.knowledge-collector-setup{padding:0 0 12px}
.knowledge-collector-setup>summary{width:fit-content;max-width:100%;min-height:36px;cursor:pointer;font-size:13px;font-weight:550;color:#646464;align-content:center;list-style-position:inside}
.backup-recovery-note{padding:0 4px;font-size:12px;line-height:20px;color:var(--muted)}
@media(max-width:767px){
 .crm-viewbar .crm-viewtabs{scrollbar-width:none}
 .crm-viewbar .crm-viewtabs::-webkit-scrollbar{display:none}
 .quote-list-table .quote-customer-column,.quote-list-table .quote-currency-column{display:none}
 .quote-list-table .cell-primary,.quote-list-table th.record-list-identity{width:140px;min-width:140px;max-width:140px}
 .record-list-scroll:has(>.quote-list-table){scroll-padding-inline-start:140px}
 .quote-list-table th,.quote-list-table td{padding-left:8px;padding-right:8px}
 .quote-list-table .quote-mobile-customer{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin-top:3px;white-space:normal;overflow-wrap:anywhere;font-size:12px;line-height:18px;font-weight:400;color:#646464}
 .quote-list-table .quote-mobile-currency{display:block;font-size:var(--admin-font-floor);line-height:16px;font-weight:500;color:#68717d}
 body[data-workspace-tab=pipeline] .filter-toolbar>.filter-group{flex:1 1 100%;width:100%}
 body[data-workspace-tab=pipeline] .filter-toolbar>.view-toggle{align-self:flex-start;margin-left:0}
 .filter-toolbar .view-toggle button{min-height:44px;min-width:64px;font-size:12px}
 .overview-stage-link{grid-template-columns:88px minmax(0,1fr) 24px;gap:10px;min-height:44px}
 .stack-item:has(>.overview-task-completion){display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 8px}
 .stack-item:has(>.overview-task-completion)>.stack-main{grid-column:1/-1;grid-row:1}
 .stack-item:has(>.overview-task-completion)>.stack-end{grid-column:1;grid-row:2;justify-self:start;align-self:center}
 .overview-task-completion{grid-column:2;grid-row:2;width:auto;min-width:84px;height:44px;padding:6px}
 .quote-status-filter{min-height:44px;min-width:44px;padding:8px 6px}
 .operations-context-help>summary{min-height:44px;display:list-item;align-content:center}
 .knowledge-collector-setup>summary{min-height:44px}
 body[data-workspace-tab=memory] .wb-viewbar>a.button{min-height:44px}
}
@media(pointer:coarse){.overview-stage-link,.quote-status-filter,.operations-context-help>summary,.knowledge-collector-setup>summary{min-height:44px}.quote-status-filter{min-width:44px}.overview-task-completion{height:44px}}
/* Expressive business workspace: grouped numbers and country-aware operating records. */
.country-label{display:inline-flex;align-items:center;gap:8px;min-width:0;max-width:100%;color:inherit;vertical-align:middle}
.country-flag{display:block;flex:none;width:24px;height:18px;object-fit:contain;outline:1px solid rgb(43 43 43 / .08);outline-offset:0}
.country-label>span{min-width:0;overflow-wrap:anywhere}
.data-panel td:has(.country-label){min-width:160px}
.country-unrecorded{color:var(--muted)}
.badge-new,.badge-reviewing,.badge-in_progress,.badge-issued,.badge-qualification,.badge-prospect,.badge-discovery,.badge-queued,.badge-processing,.badge-running{color:var(--info-ink);background:var(--info-surface);border-color:transparent}
.badge-replied,.badge-active,.badge-won,.badge-done,.badge-completed,.badge-accepted,.badge-fulfilled,.badge-approved,.badge-success,.badge-ok,.badge-verified,.badge-enabled{color:var(--success-ink);background:var(--success-surface);border-color:transparent}
.badge-high,.badge-waiting_for_info,.badge-pending,.badge-negotiation{color:var(--warning-ink);background:var(--warning-surface);border-color:transparent}
.badge-urgent,.badge-overdue,.badge-failed,.badge-error,.badge-rejected,.badge-declined{color:var(--danger-ink);background:var(--danger-surface);border-color:transparent}
.badge-proposal,.badge-quoted{color:#0c716d;background:#e9f6f4;border-color:transparent}
.badge-draft,.badge-inactive,.badge-lost,.badge-spam,.badge-archived,.badge-closed,.badge-expired,.badge-superseded,.badge-disabled,.badge-low{color:var(--quiet-ink);background:var(--quiet-surface);border-color:transparent}
.analytics-country-cell{min-width:150px}.analytics-status-cell .badge{white-space:nowrap}
.overview-metrics{padding:22px 26px 26px;background:#fff;margin-bottom:26px}
.overview-metric-tabs{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:22px}
.overview-metric-tabs button,.overview-metric-tabs a{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:8px 18px;border:1px solid #e7e8eb;background:#fff;font-size:14px;line-height:22px;font-weight:450;color:#555b65;text-decoration:none}
.overview-metric-tabs [aria-selected=true],.overview-metric-tabs [aria-pressed=true],.overview-metric-tabs [aria-current=true]{border-color:transparent;background:#f3f3f3;color:#2b2b2b;font-weight:600}
.overview-metric-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px 32px;margin:0;border:0;background:transparent;overflow:visible}
.overview-metric-card{display:grid;grid-template-columns:minmax(0,1fr) 24px;gap:3px 10px;min-width:0;padding:0;border:0;background:transparent;box-shadow:none;text-decoration:none}
.overview-metric-grid .overview-metric-card{border:0}
.overview-metric-card:hover{background:transparent;text-decoration:none}
.overview-metric-card .metric-label{font-size:13px;line-height:21px;font-weight:400;color:#6a707b}
.overview-metric-card .metric-value{font-size:32px;line-height:39px;font-weight:600;letter-spacing:-.035em;color:#2b2b2b}
.overview-metric-card .metric-icon{width:24px;height:24px;color:var(--micro-ink);align-self:center}
.overview-metric-card[data-kpi=overdue] .metric-value,.overview-metric-card.metric-alert .metric-value{color:var(--danger)}
.overview-metric-card[data-kpi=customers] .metric-icon{color:hsl(261 51.3944223108% 49.2156862745%)}
.overview-metric-card[data-kpi=pipeline] .metric-icon{color:var(--button-purple-deep)}
.overview-metric-card[data-kpi=tasks] .metric-icon{color:#aa7b2a}
.overview-metric-card[data-kpi=inbox] .metric-icon{color:#28866c}
.overview-workbench{background:#fff;padding:24px 26px 12px;margin-bottom:26px;min-width:0}
.overview-workbench-head{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:20px}
.overview-workbench-head h2{font-size:18px;line-height:27px;font-weight:600;color:#2d2d2d}
.overview-workbench-head .text-link{font-size:12px;line-height:20px;color:#626a77}
.overview-workbench-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-bottom:16px}
.overview-workbench-tabs button,.overview-workbench-tabs a{display:grid;grid-template-columns:18px minmax(0,1fr);grid-template-rows:auto auto;align-content:center;align-items:center;gap:4px 8px;min-width:0;min-height:82px;padding:13px 16px;border:1px solid #e9e9e9;background:#fff;text-align:left;text-decoration:none;color:#3b3b3b;font-size:14px;line-height:21px}
.overview-workbench-tabs [aria-selected=true],.overview-workbench-tabs [aria-pressed=true],.overview-workbench-tabs [aria-current=true]{border-color:transparent;background:#f3f3f3}
.overview-workbench-tabs button:hover,.overview-workbench-tabs a:hover{background:#f7f7f7}
.overview-workbench-tabs strong{font-size:15px;line-height:22px;font-weight:600}
.overview-tab-count{font-variant-numeric:tabular-nums;font-size:23px;line-height:28px;font-weight:600;letter-spacing:-.025em;color:#2e2e2e}
.overview-workbench-tabs .overview-tab-count{grid-column:1/-1;font-size:23px;line-height:28px;font-weight:600}
.overview-workbench-tabs .ui-icon{width:18px;height:18px;stroke-width:1.8;color:var(--button-purple-deep)}
.overview-workbench-tabs [data-overview-work=rfqs] .ui-icon{color:hsl(261 56.1181434599% 46.4705882353%)}
.overview-workbench-tabs [data-overview-work=leads] .ui-icon{color:#268d89}
.overview-workbench-tabs [data-overview-work=tasks] .ui-icon{color:#a97924}
.overview-workbench-tabs [data-overview-work=quotes] .ui-icon{color:#328364}
.overview-workbench-state{min-height:220px;padding:28px 4px}
.overview-workbench-state .empty-state,.overview-workbench-state .error-banner{margin:0}
.overview-record-list{min-width:0}
.intake-record-list{padding:0 24px}
.overview-record{display:grid;grid-template-columns:minmax(220px,1fr) minmax(130px,180px) minmax(130px,165px) auto;align-items:center;gap:20px;min-height:98px;padding:17px 0;border-bottom:1px solid #f1f1f1}
.overview-record:last-child{border-bottom:0}
.overview-record-main{grid-column:1;min-width:0}
.overview-record-title,.overview-record-title .record-link,.overview-record-main>.record-link{display:block;min-width:0;font-size:15px;line-height:23px;font-weight:550;color:#313131;text-align:left;text-decoration:none}
.overview-record-title:hover,.overview-record-title .record-link:hover,.overview-record-main>.record-link:hover{color:var(--button-purple-deep)}
.overview-record-summary{margin-top:4px;font-size:13px;line-height:21px;color:#707783;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1;overflow:hidden;overflow-wrap:anywhere}
.overview-record-meta{grid-column:2;min-width:0;font-size:13px;line-height:21px;color:#616976}
.overview-record-meta .country-label{font-size:13px;color:#5c5c5c}
.overview-record-meta>.badge{display:table;margin-top:5px}
.overview-record-value{display:block;margin-top:4px;font-size:14px;line-height:22px;font-weight:550;font-variant-numeric:tabular-nums;color:#414141;overflow-wrap:anywhere}
.overview-record-date{grid-column:3;font-size:12px;line-height:20px;color:#6b7380;font-variant-numeric:tabular-nums}
.overview-record-date time{display:block}.overview-record-date .badge{margin-top:5px}
.overview-record-actions{grid-column:4;display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;min-width:0}
.overview-record-actions .button,.overview-record-actions .task-completion-action{min-height:36px;height:auto;min-width:88px;width:auto;justify-content:center;padding:7px 12px;font-size:12px;line-height:20px;white-space:nowrap}
.overview-record-actions .task-completion-label{display:inline}
.overview-record-actions .button:not(.button-primary):not(.button-danger){border-color:transparent;background:var(--button-purple-light);color:var(--button-purple-deep)}
.overview-record-actions .button:hover:not(:disabled){filter:brightness(.97)}
.overview-record-actions .task-completion-action{border-color:transparent;background:var(--button-purple-light);color:var(--button-purple-deep)}
.overview-record-actions .ui-icon{width:15px;height:15px}
.overview-record-main .badge{margin-right:7px;vertical-align:middle}
.overview-record-main .cell-sub{color:#69717d}
.overview-workbench-scope{font-size:12px;line-height:20px;color:#69717d;margin:0 0 6px}
.overview-record-contact,.overview-record-product,.overview-metric-caption{font-size:12px;line-height:19px;color:#6b7380;overflow-wrap:anywhere}
.overview-record-contact{margin-top:4px}.overview-record-product{margin-top:3px}
.overview-record-contact{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.overview-record-timeline{margin-top:3px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:12px;line-height:18px;color:#6b7380}
.overview-record-summary .intake-message-preview{display:block;max-width:none;min-width:0;margin-top:0;line-height:21px}
.overview-record-summary .intake-message-preview>span{display:inline;white-space:normal;-webkit-line-clamp:unset}
.overview-record-summary .intake-subject{margin-right:6px}
.overview-value-label,.overview-date-label{display:block;font-size:var(--admin-font-floor);line-height:18px;font-weight:400;color:#6b7380}
.overview-record-value .overview-value-label{display:inline;margin-right:5px}
.overview-record-list+.section-note{padding:9px 0 4px}
.section-grid>.panel>.panel-heading h2{font-size:17px;line-height:26px;font-weight:600}
@media(min-width:1025px){
 body[data-workspace-tab=overview] #workspace-page{position:relative}
 body[data-workspace-tab=overview] #workspace-page>.page-heading{display:contents}
 body[data-workspace-tab=overview] #workspace-page>.page-heading>.page-title-block{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 body[data-workspace-tab=overview] #workspace-page>.page-heading>.heading-actions{position:absolute;right:24px;top:18px;z-index:1}
 .overview-metrics{padding:18px 24px 22px;margin-bottom:22px}
 .overview-metric-tabs{padding-right:290px;margin-bottom:20px;min-height:40px}
 .overview-metric-grid{grid-template-columns:repeat(6,minmax(0,1fr));gap:20px}
 .overview-metric-grid[data-metric-group=intake]{grid-template-columns:repeat(4,minmax(0,1fr))}
 .overview-workbench{padding:20px 24px 10px;margin-bottom:22px}
 .overview-workbench-head{margin-bottom:14px}
 .overview-workbench-tabs button,.overview-workbench-tabs a{min-height:74px;padding:10px 14px}
 .overview-record{min-height:96px;padding:13px 0}
}
@media(max-width:1200px){.overview-record{grid-template-columns:minmax(180px,1fr) 145px 130px auto;gap:14px}.overview-workbench-tabs{gap:9px}.overview-workbench-tabs button,.overview-workbench-tabs a{padding:12px}.overview-record-actions{max-width:180px}}
@media(max-width:1024px){.overview-metrics,.overview-workbench{padding:20px}.overview-metric-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.overview-record{grid-template-columns:minmax(180px,1fr) 140px auto}.overview-record-date{grid-column:2;grid-row:2}.overview-record-meta{grid-column:2;grid-row:1}.overview-record-actions{grid-column:3;grid-row:1/3}.overview-record-main{grid-row:1/3}}
@media(max-width:767px){
 body[data-workspace-tab=inbox] .page-heading{flex-wrap:nowrap;align-items:center}
 body[data-workspace-tab=inbox] .page-heading>.page-title-block{width:auto;flex:1 1 auto}
 body[data-workspace-tab=inbox] .page-heading>.heading-actions{width:auto;flex:0 0 auto}
 .intake-record-list{padding:0 16px}
 .overview-metrics,.overview-workbench{padding:18px 16px;margin-bottom:18px}
 .overview-metric-tabs{gap:6px;margin-bottom:20px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
 .overview-metric-tabs button,.overview-metric-tabs a{min-height:44px;padding:9px 12px;font-size:13px;white-space:nowrap;flex:none}
 .overview-metric-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 16px}
 .overview-metric-card .metric-value{font-size:29px;line-height:36px}.overview-metric-card .metric-label{font-size:12px;line-height:20px}
 .overview-metric-card,.overview-metric-card:last-child{grid-column:auto;border:0;min-height:64px;padding:0}
 .overview-workbench-head{margin-bottom:16px}.overview-workbench-head h2{font-size:17px;line-height:25px}
 .overview-workbench-tabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:thin;padding-bottom:5px;margin-bottom:6px}
 .overview-workbench-tabs button,.overview-workbench-tabs a{min-width:125px;flex:0 0 125px;min-height:80px;padding:12px}
 .overview-record{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px 12px;min-height:0;padding:18px 0}
 .overview-record-main{grid-column:1/-1;grid-row:1}.overview-record-title,.overview-record-title .record-link,.overview-record-main>.record-link{font-size:14px;line-height:22px}
 .overview-record-summary{-webkit-line-clamp:2;font-size:12px;line-height:20px}
 .overview-record-meta{grid-column:1;grid-row:2}.overview-record-date{grid-column:2;grid-row:2;text-align:right;font-size:var(--admin-font-floor);line-height:18px}
 .overview-record-value .overview-value-label{display:block;margin-right:0}
 .overview-record-actions{grid-column:1/-1;grid-row:3;max-width:none;justify-content:flex-start;gap:8px}
 .overview-record-actions .button,.overview-record-actions .task-completion-action{min-height:44px;padding:10px 13px}
 .country-flag{width:24px;height:18px}.analytics-country-cell{min-width:140px}
}
@media(pointer:coarse){.overview-metric-tabs button,.overview-metric-tabs a,.overview-record-actions .button,.overview-record-actions .task-completion-action{min-height:44px}}

/* Operational lists share typography and contrasts while keeping their own controls. */
.workspace-body .button{box-shadow:none}
.workspace-body :is(.button-primary,.button-primary:hover){box-shadow:none}
.workspace-body :is(.topbar,.workspace-footer,.data-panel,.filter-toolbar,.calendar-panel,.wb-panel){background-color:var(--surface)}
.workspace-body :is(.record-list-scroll,.data-panel) table{font-variant-numeric:tabular-nums}
.workspace-body :is(.record-list-scroll,.data-panel) th{background:#f6f6f7;color:#424650;font-weight:600}
.workspace-body :is(.record-list-scroll,.data-panel) td{color:var(--ink);font-size:13px;line-height:20px}
.workspace-body :is(.record-list-scroll,.data-panel) tbody tr:hover td{background:hsl(261 63.6363636364% 97.8431372549%)}
.workspace-body :is(.record-list-scroll,.data-panel) tbody tr:has(input[type=checkbox]:checked) td{background:var(--workspace-action-soft)}
.workspace-body :is(.overview-tab-count,.overview-metric-card .metric-value,.cell-amount,.stage-count,.nav-count,time){font-variant-numeric:tabular-nums}
.workspace-body .intake-tabs button,.workspace-body .crm-viewtabs button{
 border-color:transparent;border-bottom:2px solid transparent;background:#fff;box-shadow:none;
 color:var(--muted);font-weight:500
}
.workspace-body .intake-tabs button:hover,.workspace-body .crm-viewtabs button:hover{background:hsl(261 53.8461538462% 97.4509803922%);color:var(--workspace-action)}
.workspace-body .intake-tabs button[aria-pressed=true],.workspace-body .crm-viewtabs button[aria-pressed=true]{
 border-color:transparent;border-bottom-color:var(--workspace-action);background:#fff;color:var(--workspace-action);font-weight:600
}
.workspace-body .overview-workbench-tabs :is([aria-selected=true],[aria-pressed=true],[aria-current=true]){background:hsl(261 100% 97.0588235294%);color:hsl(261 66.3265306122% 38.431372549%)}
.record-distribution{
 display:grid;grid-template-columns:minmax(125px,max-content) minmax(0,1fr);grid-template-areas:"title legend" "track track";
 align-items:center;gap:8px 14px;min-width:0;padding:11px 14px;background:var(--surface);border-bottom:1px solid var(--line)
}
.record-distribution-title{grid-area:title;display:flex;align-items:center;gap:4px 7px;flex-wrap:wrap;min-width:0;color:var(--ink);font-size:13px;line-height:18px}
.record-distribution-title :is(h2,h3,strong){margin:0;font-size:13px;line-height:18px;font-weight:600;letter-spacing:normal}
.record-distribution-title>span{font-size:var(--admin-font-floor);line-height:16px;color:var(--muted)}
.record-distribution-title .ui-icon{width:15px;height:15px;color:#6d6d6d;flex:none}
.record-distribution-track{grid-area:track;display:block;width:100%;min-width:0;height:7px;background:#eeeeee;overflow:hidden}
.record-distribution-segment{fill:var(--distribution-tone,#777777);stroke:none}
.record-distribution [data-distribution-color="0"]{--distribution-tone:var(--data-blue)}
.record-distribution [data-distribution-color="1"]{--distribution-tone:#148879}
.record-distribution [data-distribution-color="2"]{--distribution-tone:#c28b29}
.record-distribution [data-distribution-color="3"]{--distribution-tone:#8556aa}
.record-distribution [data-distribution-color="4"]{--distribution-tone:#6e958b}
.record-distribution [data-distribution-color="5"]{--distribution-tone:#8b96a4}
.record-distribution-legend{grid-area:legend;display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:3px 10px;min-width:0;margin:0;padding:0;list-style:none}
.record-distribution-legend a{
 display:inline-flex;align-items:center;gap:5px;min-height:24px;max-width:100%;padding:3px 4px;color:#585858;
 font-size:12px;line-height:17px;text-decoration:none;overflow-wrap:anywhere
}
.record-distribution-legend a::before{content:"";width:7px;height:7px;flex:none;background:var(--distribution-tone,#777777)}
.record-distribution-legend a:hover,.record-distribution-legend a[aria-current]{background:var(--workspace-action-soft);color:var(--workspace-action)}
.record-distribution-legend :is(strong,.record-distribution-count){font-variant-numeric:tabular-nums;font-weight:600;color:var(--ink)}
@media(min-width:1025px){
 .workspace-body .record-list-scroll td{padding-block:8px}
 .workspace-body .overview-record{min-height:86px;padding-block:12px}
}
@media(max-width:767px){
 .workspace-body:not([data-workspace-tab=analytics]):not([data-workspace-tab=catalog]) #workspace-page>.page-heading{flex-direction:row;align-items:flex-start;flex-wrap:wrap;gap:8px 12px}
 .workspace-body:not([data-workspace-tab=analytics]):not([data-workspace-tab=catalog]) #workspace-page>.page-heading>.page-title-block{width:auto;flex:1 1 150px}
 .workspace-body:not([data-workspace-tab=analytics]):not([data-workspace-tab=catalog]) #workspace-page>.page-heading>.heading-actions{width:auto;max-width:100%;flex:0 1 auto;align-self:center;margin-inline-start:auto}
 .record-distribution{grid-template-columns:minmax(0,1fr);grid-template-areas:"title" "track" "legend";gap:7px;padding:10px 12px}
 .record-distribution-legend{justify-content:flex-start;gap:2px 6px}
}
@media(max-width:767px),(pointer:coarse){.record-distribution-legend a{min-height:44px}}

/* The seller home gives business priorities and queues the first reading path. */
.overview-home{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start;min-width:0}
.overview-home-main,.overview-home-side{display:grid;gap:16px;min-width:0;align-items:start}
.overview-home-main{container-type:inline-size}
.overview-home-side>.panel,.overview-side-operations,.overview-side-operations>.panel,
.overview-home-main>.overview-insights,.overview-home-main>.overview-metrics,
.overview-home-main>.overview-workbench,.overview-home-main>.overview-pipeline-detail{margin:0}
.overview-insights{min-width:0;padding:16px;background:var(--surface)}
.overview-side-heading{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;min-width:0}
.overview-side-heading h2{margin:0;font-size:17px;line-height:24px;color:#242528;font-weight:650;letter-spacing:normal}
.overview-side-heading>.text-link{display:inline-flex;align-items:center;gap:4px;flex:none;font-size:12px;line-height:19px;font-weight:550}
.overview-side-heading>button.text-link{appearance:none;border:0;background:transparent;padding:4px 0;min-height:28px}
.overview-side-heading .ui-icon{width:15px;height:15px}
.overview-insights .overview-side-heading{margin-bottom:16px}
.overview-insights .overview-side-heading h2{color:var(--ink);font-size:var(--type-section);line-height:var(--leading-section)}
.overview-insights .overview-side-heading>.text-link{font-size:var(--type-body);line-height:var(--leading-body)}
.overview-insight-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.overview-insight-card{
 --insight-ink:var(--blue-ink);--insight-track:var(--blue-surface);
 display:grid;align-content:start;gap:4px;min-width:0;padding:14px 16px 16px;
 color:var(--ink);text-decoration:none;
 transition:box-shadow var(--motion-base) var(--ease),transform var(--motion-fast) var(--ease)
}
.overview-insight-card[data-overview-metric=pipeline]{--insight-ink:var(--teal-ink);--insight-track:var(--teal-surface)}
.overview-insight-card[data-overview-signal=overdue]{
 --insight-ink:var(--red-ink);--insight-track:var(--rule-strong);
 background:var(--red-surface)
}
.overview-insight-card:hover{box-shadow:var(--shadow-1);text-decoration:none}
.overview-insight-card:active{transform:translateY(1px);box-shadow:var(--shadow-2),inset 0 0 0 1px var(--rule-strong)}
.overview-insight-card:focus-visible{box-shadow:var(--focus-ring)}
.overview-insight-card h3{
 margin:0;color:var(--micro-ink);font-size:var(--admin-font-floor);line-height:var(--leading-micro);
 font-weight:700;letter-spacing:.06em;text-transform:uppercase;overflow-wrap:anywhere
}
.overview-insight-reading{display:flex;align-items:baseline;gap:12px;min-width:0}
.overview-insight-value{color:var(--ink);font-size:var(--type-metric);line-height:var(--leading-metric);font-variant-numeric:tabular-nums}
.overview-insight-card[data-overview-signal=overdue] .overview-insight-value{color:var(--red-ink)}
.overview-insight-status{
 display:inline-flex;align-items:baseline;gap:4px;min-width:0;
 color:var(--micro-ink);font-size:var(--admin-font-floor);line-height:var(--leading-micro)
}
.overview-insight-card :is(h3,.overview-insight-status):lang(zh){font-size:var(--type-micro-zh);letter-spacing:normal}
.overview-insight-status>.ui-icon{align-self:center;flex:none;width:12px;height:12px;color:var(--micro-ink)}
.overview-insight-ratio{white-space:nowrap;font-variant-numeric:tabular-nums}
.overview-insight-shape{min-width:0;margin-top:4px}
.overview-insight-shape>svg{display:block;width:100%;height:8px}
.overview-insight-track{fill:var(--insight-track)}
.overview-insight-fill{fill:var(--insight-ink)}
.overview-assistant{
 display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:12px 16px;
 margin:18px 0 0;padding:12px 0 0;border-top:1px solid var(--rule)
}
.overview-assistant label{
 display:inline-flex;align-items:center;gap:8px;margin:0;color:var(--ink);
 font-size:var(--type-panel);line-height:var(--leading-panel);font-weight:650
}
.overview-assistant label .ui-icon{flex:none;width:18px;height:18px;color:var(--violet-ink)}
.overview-assistant-compose{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;min-width:0}
.overview-assistant input{
 width:100%;min-width:0;min-height:44px;padding:0 10px;border:1px solid var(--rule-strong);background:var(--surface);color:var(--ink);
 font-family:inherit;font-size:var(--type-body);line-height:var(--leading-body);box-shadow:none
}
.overview-assistant input::placeholder{color:var(--micro-ink);opacity:1}
.overview-assistant input:focus{border-color:var(--violet-ink);box-shadow:var(--focus-ring)}
.overview-assistant button{
 display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 12px;
 border:0;background:var(--button-purple-deep);color:var(--surface);cursor:pointer;
 font-family:inherit;font-size:var(--type-body);line-height:var(--leading-body);font-weight:600;
 transition:background var(--motion-fast) var(--ease),box-shadow var(--motion-base) var(--ease),transform var(--motion-fast) var(--ease)
}
.overview-assistant button:hover{background:var(--workspace-action-hover);box-shadow:var(--shadow-1)}
.overview-assistant button:active{background:var(--workspace-action-hover);box-shadow:var(--shadow-2);transform:translateY(1px)}
.overview-assistant button:focus-visible{box-shadow:var(--focus-ring)}
.overview-assistant button .ui-icon{width:16px;height:16px}
@media(prefers-reduced-motion:reduce){
 .overview-insight-card,.overview-assistant button{transition:none}
}
@media(max-width:400px){
 .workspace-body[data-workspace-tab=agent] #workspace-main #workspace-page>.page-heading{display:grid;grid-template-columns:1fr;gap:4px}
 .workspace-body[data-workspace-tab=agent] #workspace-main #workspace-page>.page-heading>.heading-actions{justify-self:start;margin:0}
}
.overview-profile,.overview-priorities{padding:16px 18px}
.overview-profile-identity{display:grid;grid-template-columns:42px minmax(0,1fr);align-items:center;gap:10px;min-width:0}
.overview-profile-avatar{display:grid;place-items:center;width:42px;height:42px;color:var(--info-ink);background:var(--info-surface);font-size:15px;font-weight:700}
.overview-profile-name{margin:0;font-size:15px;line-height:21px;overflow-wrap:anywhere}
.overview-profile-role{font-size:12px;color:var(--muted)}
.overview-profile-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;padding-top:9px;border-top:1px solid #eceef1;font-size:12px}
.overview-profile-links .ui-icon{width:14px;height:14px}
.overview-priority-list{list-style:none;margin:0;padding:0}
.overview-priority-row{min-width:0;padding:9px 0;border-top:1px solid #eceef1}
.overview-priority-row>.record-link{display:block;max-width:100%;font-size:13px;text-align:left;overflow-wrap:anywhere}
.overview-priority-meta{display:flex;align-items:center;gap:6px 8px;flex-wrap:wrap;color:var(--muted);font-size:var(--admin-font-floor)}
.overview-priority-meta.due-overdue{color:var(--danger-ink)}
.overview-priority-meta .overview-date-label{display:inline;font-size:var(--admin-font-floor)}
.overview-priority-meta .badge{padding:1px 5px}
.overview-side-operations{grid-template-columns:minmax(0,1fr);gap:16px}
.overview-home-side :is(.stack-item,.wb-list-item){padding:10px 14px}
.overview-activity-panel .activity-item{gap:9px}
.overview-activity-panel>.panel-heading,.overview-side-operations .panel>.panel-heading{padding:12px 16px}
.overview-home-side .activity-item{display:grid;grid-template-columns:18px minmax(0,1fr);align-items:start}
.overview-home-side .activity-item>.stack-end{grid-column:2;justify-self:start;text-align:start;padding:0}
.overview-metrics-header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:9px 14px;margin-bottom:14px;min-width:0}
.overview-metrics-header .overview-metric-tabs{padding:0;margin:0;min-height:0;max-width:100%}
.overview-metric-actions{display:flex;align-items:center;gap:7px;margin-inline-start:auto;flex-wrap:wrap}
.overview-metric-actions .button{min-height:34px}
.overview-home .overview-metrics{padding:15px 18px 18px}
.overview-home .overview-metric-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:15px 19px}
.overview-home .overview-metric-card{grid-column:auto;grid-template-columns:minmax(0,1fr) 20px;column-gap:6px}
.overview-home .overview-metric-card .metric-value{font-size:26px;line-height:31px}
.overview-home .overview-metric-card .metric-icon{width:19px;height:19px;color:var(--data-blue)}
.overview-home .overview-metric-card[data-kpi-tone=attention] .metric-icon,.overview-home .overview-metric-card[data-kpi=overdue] .metric-icon{color:#a33240}
.overview-home .overview-metric-card[data-kpi-tone=work] .metric-icon,.overview-home .overview-metric-card[data-kpi=tasks] .metric-icon{color:#a2731c}
.overview-home .overview-metric-card[data-kpi-tone=incoming] .metric-icon,.overview-home .overview-metric-card[data-kpi=inbox] .metric-icon{color:#127d70}
.overview-home .overview-workbench{padding:15px 18px 7px}
.overview-home .overview-workbench-head{margin-bottom:12px}
.overview-home .overview-workbench-tabs{gap:7px;margin-bottom:10px}
.overview-home .overview-workbench-tabs>a{border:0;border-inline-start:1px solid #eceef0;box-shadow:none;min-height:60px;padding:8px;gap:4px 6px}
.overview-home .overview-workbench-tabs>a:first-child{border-inline-start-color:transparent}
.overview-home .overview-workbench-tabs [data-overview-work=rfqs] .ui-icon{color:var(--data-blue)}
.overview-home .overview-workbench-tabs [data-overview-work=pipeline] .ui-icon{color:var(--data-cyan)}
.overview-home .overview-record{grid-template-columns:minmax(0,1fr) minmax(96px,126px) minmax(94px,120px) auto;gap:10px;min-height:73px}
.overview-home .overview-record-main{grid-column:1;grid-row:auto}
.overview-home .overview-record-meta{grid-column:2;grid-row:auto}
.overview-home .overview-record-date{grid-column:3;grid-row:auto}
.overview-home .overview-record-actions{grid-column:4;grid-row:auto}
.overview-home .overview-record-actions .button{min-width:64px}
.overview-home .overview-adviser{margin:0}
.overview-home .overview-record-title .record-link{font-size:13px;line-height:20px}
.overview-home .overview-record-summary{font-size:12px;line-height:18px}
.overview-catalogue{min-width:0;margin:0;padding:15px 18px;background:#fff}
.overview-catalogue .section-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 12px}
.overview-catalogue .section-heading h2{margin:0;font-size:17px}
.overview-catalogue .section-heading>p{width:100%;margin:0;color:var(--muted);font-size:12px}
.overview-catalogue-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:9px;min-width:0;margin:0;padding:0;list-style:none}
.overview-catalogue-item{display:grid;align-content:start;gap:4px;min-width:0;padding:0 0 6px;text-decoration:none;color:var(--ink)}
.overview-catalogue-item:hover .overview-catalogue-name{color:var(--workspace-action)}
.overview-catalogue-image{display:grid;place-items:center;aspect-ratio:1;background:#f4f5f6;min-width:0}
.overview-catalogue-image img{width:85%;height:85%;object-fit:contain}
.overview-catalogue-image .ui-icon{color:var(--muted)}
.overview-catalogue-name{font-size:12px;line-height:17px;font-weight:650;overflow-wrap:anywhere}
.overview-catalogue-meta{color:var(--muted);font-size:var(--admin-font-floor);line-height:16px;overflow-wrap:anywhere}
@media(min-width:1180px){
 .overview-home{grid-template-columns:minmax(0,2.55fr) minmax(245px,1fr)}
}
@media(min-width:1025px){
 body[data-workspace-tab=overview] .app-layout{--rail-visible-width:clamp(196px,15.625vw,240px);--side-width:var(--rail-visible-width)}
 body[data-workspace-tab=overview] #workspace-main{padding-inline:clamp(22px,2.75vw,44px)}
 body[data-workspace-tab=overview] .sidebar [data-nav=overview][aria-current=page]{background:#3d3256}
}
@container(max-width:650px){
 .overview-home .overview-record{grid-template-columns:minmax(0,1fr) minmax(85px,120px) auto}
 .overview-home .overview-record-main{grid-row:1/3}
 .overview-home .overview-record-date{grid-column:2;grid-row:2}
 .overview-home .overview-record-meta{grid-column:2;grid-row:1}
 .overview-home .overview-record-actions{grid-column:3;grid-row:1/3}
 .overview-catalogue-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media(max-width:767px){
 .overview-home,.overview-home-main,.overview-home-side{gap:12px}
 .overview-insights{padding:12px}
 .overview-insight-grid{grid-template-columns:minmax(0,1fr);gap:16px}
 .overview-assistant{grid-template-columns:minmax(0,1fr)}
 .overview-home .overview-metrics,.overview-home .overview-workbench{padding-inline:12px}
 .overview-home .overview-metric-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 14px}
 .overview-home .overview-record{grid-template-columns:repeat(2,minmax(0,1fr));padding-block:12px}
 .overview-home .overview-record-main{grid-column:1/-1;grid-row:1}
 .overview-home .overview-record-meta{grid-column:1;grid-row:2}
 .overview-home .overview-record-date{grid-column:2;grid-row:2}
 .overview-home .overview-record-actions{grid-column:1/-1;grid-row:3}
 .overview-catalogue{padding-inline:12px}
}

/* Seller-console tables use a header wash and a single separator between records. */
.workspace-body :is(.record-list-scroll,.wb-table-scroll,.settings-section .table-wrap) thead th{border-block-end:0}
.workspace-body :is(.record-list-scroll,.wb-table-scroll,.settings-section .table-wrap) tbody td{border-block-end-color:var(--row-rule)}
.workspace-body :is(.record-list-scroll,.wb-table-scroll,.settings-section .table-wrap) tbody tr:last-child td{border-block-end:0}
.workspace-body .wb-table-scroll td .button:not(.button-primary,.button-danger),
.workspace-body .settings-section td .button:not(.button-primary,.button-danger){
 color:var(--button-purple-deep);background:transparent;border:0;box-shadow:none
}
.workspace-body :is(.wb-table-scroll,.settings-section) td .button:not(.button-primary,.button-danger):hover{background:var(--button-purple-light)}
.workspace-body .merchant-panel>.panel-heading{border:0}
.workspace-body .merchant-panel>.wb-properties{padding-block-start:8px}
@media(forced-colors:active){
 :is(.workspace-body,.login-body) :is(input,select,textarea,button,[role=button],dialog):focus-visible{outline:2px solid Highlight}
 .workspace-body :is(.record-list-scroll,.wb-table-scroll,.settings-section) thead th{border-block-end:1px solid CanvasText}
}

/* Data, state and supporting surfaces remain legible apart from brand actions. */
.workspace-body :is(.info-banner,.wb-message-user){background:#f0f6fd;color:var(--info-ink);border-color:#d7e4f4}
.workspace-body .notice-strip{background:#f0f7fc;border-color:#dceaf5}
.workspace-body :is(.wb-kpi-icon,.wb-kpi>.metric-icon){color:var(--data-blue)}
.workspace-body :is(.record-list-scroll,.data-panel,.wb-table-scroll) tbody tr:hover td{background:#f7f9fb}
.workspace-body :is(.panel-heading,.wb-panel-heading){border-bottom-color:#edf0f2}
.workspace-body .merchant-panel{min-width:0}
.workspace-body .wb-record-table th{background:#f6f7f8;color:#454b55}
.workspace-body .wb-record-row :is(td,th){border-bottom-color:#edf0f2}
.workspace-body :is([data-state-kind=info],[data-state-kind=information]){color:var(--info-ink);background:var(--info-surface)}
.workspace-body :is([data-state-kind=success],[data-state-kind=positive]){color:var(--success-ink);background:var(--success-surface)}
.workspace-body :is([data-state-kind=warning],[data-state-kind=pending]){color:var(--warning-ink);background:var(--warning-surface)}
.workspace-body :is([data-state-kind=danger],[data-state-kind=negative]){color:var(--danger-ink);background:var(--danger-surface)}
.workspace-body [data-state-kind=neutral]{color:var(--quiet-ink);background:var(--quiet-surface)}
.operations-summary{margin:0 0 16px;padding:14px 18px;background:#fff;min-width:0}
.operations-summary>header{display:flex;justify-content:space-between;align-items:baseline;gap:7px 14px;flex-wrap:wrap;margin-bottom:12px}
.operations-summary>header h2{margin:0;font-size:15px;line-height:21px;letter-spacing:normal}
.operations-summary>header>span{font-size:12px;color:var(--muted)}
.operations-summary-items{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.operations-summary-item{
 --summary-paint:var(--info-ink);--summary-wash:var(--info-surface);
 display:grid;grid-template-columns:32px minmax(0,1fr);grid-template-rows:auto auto;gap:2px 9px;align-items:center;
 min-width:0;padding:9px 12px;background:#f8f9fb;color:var(--muted);font-size:12px;overflow-wrap:anywhere
}
.operations-summary-item[data-summary-tone=success]{--summary-paint:var(--success-ink);--summary-wash:var(--success-surface)}
.operations-summary-item[data-summary-tone=warning]{--summary-paint:var(--warning-ink);--summary-wash:var(--warning-surface)}
.operations-summary-item[data-summary-tone=neutral]{--summary-paint:var(--quiet-ink);--summary-wash:var(--quiet-surface)}
.operations-summary-icon{grid-row:1/3;display:grid;place-items:center;width:32px;height:32px;background:var(--summary-wash);color:var(--summary-paint)}
.operations-summary-icon .ui-icon{width:17px;height:17px}
.operations-summary-item>strong{grid-column:2;color:var(--ink);font-size:21px;line-height:25px;font-variant-numeric:tabular-nums}
@media(max-width:570px){
 .operations-summary{padding:12px}
 .operations-summary-items{gap:7px}
 .operations-summary-item{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto;padding:8px;align-items:start}
 .operations-summary-icon{grid-row:1;width:25px;height:25px}
 .operations-summary-icon .ui-icon{width:15px;height:15px}
 .operations-summary-item>strong{grid-column:1}
}
@media(min-width:1180px){
 .workspace-body:is([data-workspace-tab=security],[data-workspace-tab=license]) #workspace-page:has(>.merchant-panel ~ .merchant-panel){
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start
 }
 .workspace-body:is([data-workspace-tab=security],[data-workspace-tab=license]) #workspace-page:has(>.merchant-panel ~ .merchant-panel)>.page-heading{grid-column:1/-1;margin-bottom:0}
 .workspace-body:is([data-workspace-tab=security],[data-workspace-tab=license]) #workspace-page>.merchant-panel{margin:0}
 .workspace-body:is([data-workspace-tab=security],[data-workspace-tab=license]) #workspace-page>.merchant-panel .wb-properties{grid-template-columns:repeat(2,minmax(0,1fr))}
}

/* Customer directory uses the same quiet surfaces and status colors as Overview. */
.customer-directory-summary{display:flex;align-items:center;gap:clamp(28px,5vw,80px);margin:0 0 16px;padding:18px 22px;background:linear-gradient(106deg,#f3f1fb,#f7fafc 65%,#f0f8f5)}
.customer-directory-total,.customer-account,.customer-status-items{display:flex;align-items:center}
.customer-directory-total{gap:12px}
.customer-total-icon,.customer-account-mark{display:grid;flex:none;place-items:center;color:#6136aa;background:#ebe5f8}
.customer-total-icon{width:38px;height:38px}
.customer-total-icon .ui-icon{width:20px;height:20px}
.customer-directory-total>div,.customer-directory-mix{display:grid;gap:3px}
.customer-directory-total>div>span,.customer-directory-mix>span{color:#526074;font-size:12px;line-height:18px}
.customer-directory-total strong{font-size:26px;line-height:1.12;font-variant-numeric:tabular-nums}
.customer-status-items{flex-wrap:wrap;gap:4px 18px}
.customer-status-item{display:inline-flex;align-items:center;gap:6px;min-height:30px;color:#374151;text-decoration:none;font-size:13px}
.customer-status-item::before{content:"";width:4px;height:12px;background:#9298a2}
.customer-status-item[data-customer-status=active]::before{background:#1e8977}
.customer-status-item[data-customer-status=prospect]::before{background:#4076c3}
.customer-status-item[aria-current=true],.customer-status-item:hover{text-decoration:underline;text-underline-offset:3px;color:var(--workspace-action)}
.customer-status-item strong{font-variant-numeric:tabular-nums}
.customer-account{gap:10px;align-items:flex-start}
.customer-pin{display:grid;place-items:center;flex:none;width:30px;height:30px;border:0;background:transparent;color:#717987;font:19px/1 Arial,sans-serif;cursor:pointer}
.customer-pin:hover,.customer-pin:focus-visible,.customer-pin[aria-pressed=true]{color:var(--button-purple-deep);background:var(--button-purple-light)}
@media(max-width:767px),(pointer:coarse){.customer-pin{min-width:44px;min-height:44px}}
@media(max-width:767px){
 .workspace-body[data-workspace-tab=customers] .customer-account{position:relative;display:block}
 .workspace-body[data-workspace-tab=customers] .customer-account-text{width:100%}
 .workspace-body[data-workspace-tab=customers] .customer-account .customer-pin{position:absolute;inset-inline-end:0;bottom:0}
 .workspace-body[data-workspace-tab=customers] .customer-account:has(.customer-pin) .customer-mobile-meta{min-height:44px;padding-inline-end:42px}
}
.customer-account-mark{width:32px;height:32px;font-size:12px;font-weight:600;line-height:1}
.customer-account-mark[data-tone="1"]{background:#e9f2ff;color:#215a98}
.customer-account-mark[data-tone="2"]{background:#e1f2ed;color:#26685b}
.customer-account-mark[data-tone="3"]{background:#f6eddf;color:#83541b}
.customer-account-text{min-width:0}
.customer-mobile-meta{display:none}
@media(max-width:767px){
 .workspace-body[data-workspace-tab=customers] .filter-group{
  display:grid;width:100%;grid-template-columns:min(35%,132px) minmax(0,1fr) 44px;gap:6px
 }
 .workspace-body[data-workspace-tab=customers] .filter-group>.search-field{grid-column:1/3;grid-row:1}
 .workspace-body[data-workspace-tab=customers] .filter-group>.filter-submit{grid-column:3;grid-row:1}
 .workspace-body[data-workspace-tab=customers] .filter-group>label:has([data-filter=status]){grid-column:1;grid-row:2}
 .workspace-body[data-workspace-tab=customers] .filter-group>label:has([data-crm-country]){grid-column:2/4;grid-row:2}
 .workspace-body[data-workspace-tab=customers] .filter-select{padding-inline:6px 0}
 .customer-directory-summary{display:block;padding:10px 12px;margin-bottom:10px}
 .customer-directory-total{gap:8px}
 .customer-total-icon{width:24px;height:24px}
 .customer-total-icon .ui-icon{width:16px;height:16px}
 .customer-directory-total>div{display:flex;align-items:baseline;gap:8px}
 .customer-directory-total strong{font-size:20px}
 .customer-directory-mix{gap:0;margin-top:6px}
 .customer-status-items{gap:0 12px}
 .customer-status-item{min-height:42px}
 .customer-account-mark{display:none}
 .customer-mobile-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:4px;font-size:var(--admin-font-floor);line-height:15px}
 tr:has(.customer-country-cell[hidden]) .customer-mobile-meta .customer-market,tr:has(.customer-status-cell[hidden]) .customer-mobile-meta .customer-state{display:none}
 .workspace-body[data-workspace-tab=customers] .record-list-scroll .cell-primary,
 .workspace-body[data-workspace-tab=customers] .record-list-scroll th.record-list-identity{width:clamp(144px,calc(100vw - 163px),235px);min-width:clamp(144px,calc(100vw - 163px),235px);max-width:clamp(144px,calc(100vw - 163px),235px)}
 .workspace-body[data-workspace-tab=customers] .customer-account .record-link{display:block;white-space:normal;line-height:1.35;overflow:visible}
 .customer-account-text>.cell-sub{display:none}
}
@media(max-width:380px){
 .workspace-body[data-workspace-tab=customers] .filter-toolbar{padding-inline:3px}
 .workspace-body[data-workspace-tab=customers] .filter-select{font-size:12.5px}
}

.customer-list-viewbar .crm-view-tools{width:auto;display:flex;align-items:center;gap:12px}
.customer-view-short{display:none}
.customer-sort-caption{flex:none;white-space:nowrap}
.customer-sort,.customer-tools summary{display:inline-flex;align-items:center;gap:6px;color:var(--muted);font-size:13px}
.customer-sort select{min-width:0;border:0;border-radius:0;background:transparent;color:var(--ink);font:inherit;cursor:pointer;padding:6px 2px}
.customer-sort select:focus-visible,.customer-tools summary:focus-visible{outline:2px solid var(--workspace-action);outline-offset:1px}
.customer-tools{position:relative}
.customer-tools summary{list-style:none;min-height:34px;padding:0 7px;border-radius:var(--radius-sm);cursor:pointer}
.customer-tools summary::-webkit-details-marker{display:none}
.customer-tools summary .ui-icon{width:16px;height:16px}
.customer-tools[open] summary,.customer-tools summary:hover,.customer-sort select:hover{background:#f3f4f6;color:var(--ink)}
.customer-tools-menu{position:absolute;inset-inline-end:0;top:100%;z-index:12;min-width:180px;display:grid;gap:0;padding:4px;background:white;box-shadow:0 4px 18px rgb(36 36 36 / .15);border:1px solid var(--line)}
.customer-tools-menu .button{width:100%;min-height:36px;justify-content:flex-start;text-align:start;white-space:nowrap}
.customer-tools-menu .crm-toolbar-label{position:static;width:auto;height:auto;clip:auto;overflow:visible;margin:0}
.customer-saved-view-menu:not(:has(button)){display:none}
.customer-saved-view-menu{display:grid;padding-top:4px;border-top:1px solid var(--line)}
.customer-saved-view-menu>span{padding:5px 8px;color:var(--muted);font-size:12px}
.customer-saved-view-menu [data-crm-saved-views]{display:grid}
.customer-saved-view-menu button{min-height:44px;max-width:min(232px,80vw);padding:7px 8px;border:0;background:white;color:var(--ink);font:inherit;text-align:start;cursor:pointer}
.customer-saved-view-menu button:hover,.customer-saved-view-menu button[aria-pressed=true]{background:var(--button-purple-light);color:var(--workspace-action)}
.customer-edit-label{font-weight:500;font-size:12px;white-space:nowrap}
@media(min-width:768px){
 .workspace-body[data-workspace-tab=customers] .cell-actions:has([data-quick-edit]){min-width:105px;width:105px}
 .workspace-body[data-workspace-tab=customers] .cell-actions [data-quick-edit]{display:inline-flex;width:auto;min-width:0;min-height:30px;height:auto;padding:4px 6px;align-items:center;gap:5px;color:var(--workspace-action)}
 .workspace-body[data-workspace-tab=customers] .cell-actions [data-quick-edit]>.ui-icon{width:14px;height:14px}
}
@media(max-width:767px){
 .workspace-body[data-workspace-tab=customers] .page-heading{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px;margin-bottom:8px}
 .workspace-body[data-workspace-tab=customers] .page-heading h1{font-size:20px;line-height:1.3;gap:7px;white-space:nowrap}
 .workspace-body[data-workspace-tab=customers] .heading-actions{width:auto;margin:0}
 .workspace-body[data-workspace-tab=customers] .heading-actions .button-primary{padding-inline:8px;font-size:12px;gap:4px}
 .workspace-body[data-workspace-tab=customers] .heading-actions:empty{display:none}
 .customer-list-viewbar.crm-viewbar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px;min-height:48px;padding:0 3px}
 .customer-view-full{display:none}.customer-view-short{display:inline}
 .customer-list-viewbar .crm-viewtabs{width:100%;max-width:100%;flex-basis:auto}
 .customer-list-viewbar .crm-viewtabs button{min-height:44px;padding-inline:8px}
 .customer-list-viewbar .crm-view-tools{gap:0;margin:0;padding:0}
 .customer-sort select{width:104px;max-width:104px;font-size:12px;min-height:44px}
 .customer-sort-caption,.customer-tools summary>span,.customer-edit-label{display:none}
 .customer-tools summary{display:grid;place-items:center;width:44px;min-height:44px;padding:0}
 .customer-list-viewbar .customer-tools-menu .button{display:flex;position:static;flex:auto;width:100%;max-width:none;min-height:44px;height:auto;padding:8px;gap:7px}
 .customer-tools-menu .crm-toolbar-label{position:static;width:auto;height:auto;clip:auto;overflow:visible;margin:0}
 .customer-mobile-meta .customer-market{white-space:nowrap}
 .customer-directory-summary{margin-bottom:8px;padding:7px 12px}
 .customer-directory-mix>span{position:absolute;width:1px;height:1px;clip-path:inset(100%);overflow:hidden}
 .customer-directory-mix{margin-top:2px}
 .customer-directory-mix .customer-status-item{min-height:44px}
}
/* A sales board groups opportunities by stage, with a single surface per lane. */
.kanban .kanban-column{--lane-tone:#687788;background:white;padding:0 12px 8px}
.kanban-column[data-stage=qualification]{--lane-tone:#377cd3}
.kanban-column[data-stage=discovery]{--lane-tone:#198b9e}
.kanban-column[data-stage=proposal]{--lane-tone:#8057c7}
.kanban-column[data-stage=negotiation]{--lane-tone:#b87a15}
.kanban-column[data-stage=won]{--lane-tone:#19845c}
.kanban-column[data-stage=lost]{--lane-tone:#b75761}
.kanban .kanban-heading{border:0;padding:15px 2px 10px;align-items:center}
.kanban .kanban-heading h2{display:flex;align-items:center;gap:7px;font-size:13px;line-height:19px;font-weight:650;text-transform:none;letter-spacing:normal}
.kanban .kanban-heading h2::before{content:"";width:4px;height:14px;flex:none;background:var(--lane-tone)}
.kanban .kanban-count{background:transparent;color:#615c67;font-variant-numeric:tabular-nums}
.kanban .kanban-cards{padding:0;gap:0}
.kanban .deal-card{padding:13px 4px 14px;background:transparent}
.kanban .deal-card+.deal-card{border-top:1px solid #eeedf1}
.kanban .deal-card:is(:hover,:focus-visible){background:#f7f5fa}
.kanban .deal-card:focus-visible{outline:2px solid var(--workspace-action);outline-offset:-2px}
.kanban .deal-amount{margin-top:9px}
.kanban .kanban-empty{border:0;padding:11px 2px 16px}
.kanban:has(.kanban-column:only-child) .kanban-cards{gap:10px 24px}
.kanban:has(.kanban-column:only-child) .deal-card{border:0}
.workspace-body:is([data-workspace-tab=customers],[data-workspace-tab=pipeline],[data-workspace-tab=tasks],[data-workspace-tab=activity],[data-workspace-tab=inbox]) .record-workspace-dialog .detail-grid{gap:14px clamp(18px,3vw,40px);margin-block:10px}
.workspace-body:is([data-workspace-tab=customers],[data-workspace-tab=pipeline],[data-workspace-tab=tasks],[data-workspace-tab=activity],[data-workspace-tab=inbox]) .record-workspace-dialog .detail-grid>div{border:0;padding:3px 0 5px}
.record-workspace-dialog .detail-notes{border:0;background:#f8f7f9;padding:14px 16px;margin:20px 0 0}
.crm-related-grid .crm-related-row,.crm-record-workspace .crm-contact-row{border:0;background:transparent}
.crm-related-grid .crm-related-row+.crm-related-row,.crm-record-workspace .crm-contact-row+.crm-contact-row{border-top:1px solid #eeedf1}
.crm-related-grid .crm-related-row:is(:hover,:focus-visible){background:#f6f4f8}
.crm-related-grid .crm-related-heading{margin-bottom:4px}
.workspace-body[data-workspace-tab=customers] .record-list-scroll :is(th.record-list-identity,.cell-primary,.cell-actions,th:last-child:has(.sr-only)){box-shadow:none}
.workspace-body[data-workspace-tab=customers] .record-list-scroll th{box-shadow:none}
.workspace-body[data-workspace-tab=customers] .record-list-scroll tbody td{border-bottom-color:#eeedf0}
.workspace-body[data-workspace-tab=customers] .customer-pin[aria-pressed=true]{background:transparent}
.workspace-body[data-workspace-tab=customers] .customer-pin:is(:hover,:focus-visible){background:var(--workspace-action-soft)}
.overview-home .overview-metric-tabs>a{border:0;background:transparent}
.overview-home .overview-metric-tabs>a:is(:hover,:focus-visible){background:#f6f5f7}
.overview-home .overview-metric-tabs>a[aria-current=true]{background:#f0edf4;color:#472665}
.overview-home .overview-workbench-tabs>a{border-inline-start:0}
.overview-home .overview-priority-row{border-top:0}
.overview-home .overview-priority-row+.overview-priority-row{border-top:1px solid #f0eff2}
.operations-summary .operations-summary-item{background:transparent;padding-inline:0}
.workspace-body[data-workspace-tab=reports] .wb-report{border:0}
.workspace-body:is([data-workspace-tab=sources],[data-workspace-tab=reports],[data-workspace-tab=automations],[data-workspace-tab=rules]) .wb-stepbar{border:0;background:#f8f7f9}
@media(max-width:767px){
 .kanban .kanban-column{padding:0 10px 8px}
 .operations-summary .operations-summary-item{padding:4px 0}
}
@media(forced-colors:active){.kanban .kanban-heading h2::before{background:CanvasText}}

/* Customer workbench */
.customer-section-nav{display:none}
.workspace-body[data-workspace-tab=customers] .page-description:empty{display:none}
.workspace-body[data-workspace-tab=customers] .page-heading h1{white-space:normal}
.workspace-body[data-workspace-tab=customers] .filter-toolbar{border:0;border-bottom:1px solid var(--line);margin:0;padding:8px 0}
.workspace-body[data-workspace-tab=customers] .customer-list-viewbar{border:0;border-bottom:1px solid var(--line);padding-inline:0}
.customer-list-viewbar [data-crm-advanced]{display:inline-flex;align-items:center;gap:6px;color:var(--button-purple-deep)}
.customer-list-viewbar .customer-filter-count{display:inline-grid;place-items:center;min-width:20px;padding:2px 4px;background:var(--button-purple-light);color:var(--button-purple-deep)}
.customer-list-viewbar .crm-viewtabs [data-customer-churn][aria-pressed=true]{color:var(--button-purple-deep);border-color:var(--button-purple-deep)}
.workspace-body[data-workspace-tab=customers] .customer-list-panel{border:0}
/* Keep the scrolling header on one plane while the row controls remain pinned. */
.customer-list-scroll table.customer-list-table{min-width:100%}
.customer-list-table th,.customer-list-table tbody td{border-inline:0;text-align:start}
.workspace-body[data-workspace-tab=customers] .customer-list-table tbody td{height:69px;padding:12px 14px;line-height:1.35}
.workspace-body[data-workspace-tab=customers] .customer-list-table thead th{
 position:sticky;top:0;left:auto;right:auto;z-index:7;padding:12px 14px;white-space:normal
}
.customer-list-table [data-customer-column=name]{min-width:185px}
.customer-list-table [data-customer-column=owner_id]{min-width:106px}
.customer-list-table [data-customer-column=customer_stage]{min-width:110px}
.customer-list-table [data-customer-column=last_followup_type]{min-width:108px}
.customer-list-table [data-customer-column=last_updated_at]{min-width:104px}
.customer-list-table [data-customer-column=purchase_intent]{min-width:98px}
.customer-list-table [data-customer-column=last_followup_type]>strong{display:block;font-size:13px;font-weight:550}
.customer-list-table [data-customer-column=last_followup_type]>small{display:block;max-width:104px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--muted);margin-block-start:var(--space-1)}
.customer-list-table [data-customer-column=last_updated_at] time{white-space:nowrap;font-variant-numeric:tabular-nums}
.workspace-body[data-workspace-tab=customers] .customer-list-table :is(th,td).customer-list-actions{min-width:152px;width:152px}
.workspace-body[data-workspace-tab=customers] .customer-list-table td.customer-list-actions{position:sticky;inset-inline-end:0;background:var(--surface);z-index:4}
.workspace-body[data-workspace-tab=customers] .customer-list-table th.customer-list-actions{background:var(--surface-inset)}
.customer-list-actions>div{display:flex;align-items:center;flex-wrap:wrap;gap:3px 10px}
.customer-row-link{display:inline-flex;align-items:center;border:0;background:transparent;padding:3px 0;color:var(--button-purple-deep);font:inherit;font-weight:550;text-align:start;cursor:pointer}
.customer-row-link:hover{text-decoration:underline;text-underline-offset:3px}
.customer-row-link[aria-pressed=true]{font-weight:650}
.customer-row-link:disabled{color:var(--muted);cursor:default}
@media(min-width:1101px){
 .workspace-body[data-workspace-tab=customers] .customer-list-table :is(th,td)[data-customer-column=name]{
  width:clamp(185px,14.8vw,230px);min-width:185px
 }
 .customer-list-table .customer-account{gap:var(--space-2)}
 .customer-list-table .owner-chip{max-inline-size:100%;gap:var(--space-1)}
 .customer-list-table .owner-chip>span:last-child{white-space:normal;overflow-wrap:anywhere}
 .workspace-body[data-workspace-tab=customers] .customer-list-table:has([data-customer-return]) :is(th,td).customer-list-actions{
  width:1%;white-space:nowrap
 }
 .customer-list-table:has([data-customer-return]) .customer-list-actions>div{flex-wrap:nowrap;gap:var(--space-2)}
 .workspace-body[data-workspace-tab=customers] .customer-list-table td.customer-list-actions .customer-row-link{
  min-height:30px;flex-shrink:0;padding:0;white-space:nowrap
 }
}
@media(min-width:1101px) and (max-width:1359px){
 .workspace-body[data-workspace-tab=customers] .customer-list-table :is(thead,tbody) :is(th,td){padding-inline:var(--space-2)}
 .workspace-body[data-workspace-tab=customers] .customer-list-table :is(th,td)[data-customer-column=name]{width:188px;min-width:188px}
 .workspace-body[data-workspace-tab=customers] .customer-list-table :is(thead,tbody) [data-customer-column=name]{padding-inline:var(--space-1)}
 .workspace-body[data-workspace-tab=customers] .customer-list-table :is(thead,tbody) .customer-list-actions{padding-inline-end:14px}
 .customer-list-table .customer-account{gap:var(--space-1)}
 .customer-list-table [data-customer-column=owner_id]{min-width:92px}
 .customer-list-table [data-customer-column=customer_stage]{min-width:102px}
 .customer-list-table [data-customer-column=last_followup_type]{min-width:96px}
 .customer-list-table [data-customer-column=last_followup_type]>small{max-width:80px}
 .customer-list-table:has([data-customer-return]) .customer-list-actions>div{gap:var(--space-1)}
}
.customer-stage-select{border:0;border-radius:0;background-color:transparent;padding:5px 1px;max-width:100%;min-height:34px;font:inherit;color:var(--ink);cursor:pointer}
.customer-stage-select:hover{background-color:var(--button-purple-light)}
.customer-intent{display:flex;align-items:center;gap:1px}
.customer-intent-star{border:0;background:transparent;padding:3px;color:#8a8490;font:20px/1.2 Arial,sans-serif;text-align:center}
button.customer-intent-star{cursor:pointer}
.customer-intent-star[data-filled=true]{color:#946300}
.customer-intent-star:is(:focus-visible,:hover){background:var(--button-purple-light)}
.customer-pagination{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-top:1px solid var(--line);padding-inline:12px}
.customer-pagination .table-footer{display:flex;flex:1 1 240px;padding-inline:0;border:0}
.customer-pagination>label{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)}
.customer-pagination select{min-height:34px}
.customer-advanced-fields{grid-template-columns:repeat(3,minmax(0,1fr))}
.customer-advanced-fields>.form-field{min-width:0}
.customer-advanced-fields+.customer-row-link{margin-top:14px}
.customer-groups-table td,.customer-groups-table th{padding:13px 14px;border-inline:0}
.customer-group-actions{display:flex;align-items:center;gap:13px;flex-wrap:wrap}
.customer-overview-numbers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-block:4px 24px}
.customer-overview-kpi{padding:12px 0;border-bottom:1px solid var(--line)}
.customer-overview-kpi h2{font-size:13px;color:var(--muted)}
.customer-overview-kpi strong{display:block;font-size:clamp(23px,3vw,32px);margin-block:5px;font-variant-numeric:tabular-nums}
.customer-overview-kpi p{display:flex;gap:6px;font-size:12px;color:var(--muted);align-items:baseline}
.customer-overview-kpi b[data-direction=up]{color:#267456}
.customer-overview-kpi b[data-direction=down]{color:#a1463d}
.customer-overview-body{display:grid;grid-template-columns:minmax(0,2fr) minmax(220px,1fr);gap:clamp(16px,3vw,34px);align-items:start}
.customer-overview-body h2{font-size:17px;margin-block-end:14px}
.customer-work-links a{display:flex;justify-content:space-between;align-items:center;gap:8px;padding-block:12px;border-bottom:1px solid var(--line);color:var(--button-purple-deep)}
.customer-work-links strong{font-variant-numeric:tabular-nums}
.customer-stage-plot{min-height:290px}
.customer-stage-exact{font-variant-numeric:tabular-nums}
@media(max-width:1024px){
 .customer-section-nav{display:flex;align-items:center;gap:10px;max-width:100%;overflow:auto;white-space:nowrap;margin-block:0 12px;border-bottom:1px solid var(--line)}
 .customer-section-nav a{display:inline-flex;align-items:center;flex:none;min-height:44px;padding:4px 2px;border-bottom:2px solid transparent;font-size:13px;color:var(--muted)}
 .customer-section-nav a[aria-current=page]{color:var(--button-purple-deep);border-color:var(--button-purple-deep)}
}
@media(max-width:767px){
 .workspace-body[data-workspace-tab=customers] .page-heading{display:flex;flex-wrap:wrap;gap:7px}
 .workspace-body[data-workspace-tab=customers] .page-heading>.heading-actions{margin-inline-start:0}
 .customer-list-viewbar.crm-viewbar{display:flex;gap:0;padding:0 3px}
 .customer-list-viewbar .crm-view-tools{width:100%;justify-content:space-between;flex-wrap:wrap;gap:5px}
 .customer-list-viewbar .crm-view-tools [data-crm-advanced]{min-height:44px}
 .workspace-body[data-workspace-tab=customers] .customer-list-table [data-customer-column=name]{width:clamp(106px,calc(100vw - 206px),180px);min-width:clamp(106px,calc(100vw - 206px),180px);max-width:180px}
 .workspace-body[data-workspace-tab=customers] .customer-list-table td[data-customer-column=name]{position:static}
 .customer-list-table .customer-account .record-link{overflow-wrap:anywhere}
 .workspace-body[data-workspace-tab=customers] .customer-list-table :is(th,td).customer-list-actions{min-width:98px;width:98px;padding-inline:8px}
 .customer-list-actions>div{display:grid;gap:0}
 .customer-row-link{min-height:44px}
 .customer-stage-select,.customer-intent-star{min-height:44px}
 button.customer-intent-star{min-width:44px}
 .customer-list-table [data-customer-column=purchase_intent]{min-width:158px}
 .customer-advanced-fields{grid-template-columns:repeat(2,minmax(0,1fr))}
 .customer-overview-body{grid-template-columns:minmax(0,1fr)}
 .customer-overview-numbers{gap:10px}
 .customer-overview-kpi h2,.customer-overview-kpi p{font-size:var(--admin-font-floor)}
 .customer-overview-kpi p{gap:2px;flex-wrap:wrap}
 .customer-groups-table td,.customer-groups-table th{padding-inline:6px;overflow-wrap:anywhere}
 .customer-group-actions{gap:0 8px}
}
@media(max-width:430px){
 .customer-advanced-fields{grid-template-columns:minmax(0,1fr)}
}

/* Saved report charts and operating trends share geometry across screen and paper. */
.wb-observed-trend{--trend-tone:#1686e8;min-width:0;margin-block:14px 18px}
.wb-observed-trend :is([data-trend-lane=inquiries],[data-trend-key=inquiries],[data-trend-key-color=inquiries]){--trend-tone:#22ab60}
.wb-observed-trend .wb-chart-legend{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:2px 16px;padding:4px 0}
.wb-observed-trend .wb-series-label{display:flex;align-items:center;gap:8px;color:#2c2932}
.wb-observed-trend .wb-chart-key::before{background:var(--trend-tone);width:9px;height:9px;clip-path:circle(50%)}
.wb-observed-trend button.wb-series-label{font:inherit;font-size:12px;cursor:pointer;border:0;background:transparent;padding:7px 6px}
.wb-observed-trend button.wb-series-label:hover{background:#f5f5f7}
.wb-series-label[aria-pressed=false]{opacity:.55}.wb-series-label:focus-visible{outline:2px solid var(--workspace-action)}
.wb-point-readout{display:none;position:absolute;inset-block-start:6px;inset-inline-end:0;max-width:100%;padding:5px 8px;border:1px solid var(--line);background:var(--surface,#fff);color:var(--ink);font:500 12px/1.5 var(--font-ui);font-variant-numeric:tabular-nums;overflow-wrap:anywhere;pointer-events:none}
.wb-trend-interaction:is(:hover,:focus-visible,[data-touch-inspection]) .wb-point-readout{display:block}
.wb-observed-trend .wb-chart-scroll{overflow:visible;min-width:0}
.wb-trend-layout{display:grid;align-items:stretch;grid-template-columns:fit-content(25%) minmax(0,1fr);gap:6px 8px}
.wb-value-scale{display:flex;flex-direction:column;justify-content:space-between;min-width:0;max-width:100%;align-items:flex-end}
.wb-value-scale>span{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wb-value-scale,.wb-date-scale{color:#65626b;font:400 var(--admin-font-floor)/1.25 var(--font-ui);font-variant-numeric:tabular-nums}
.wb-date-scale{display:flex;grid-column:2;justify-content:space-between;gap:4px}
.wb-observed-trend .wb-trend-interaction{position:relative;min-width:0;cursor:crosshair;touch-action:pan-y;align-self:stretch;padding-block:6px}
.workspace-body .wb-observed-trend .wb-trend{display:block;width:100%;min-width:0;height:clamp(142px,17vw,215px);overflow:visible}
.wb-trend-interaction:focus-visible{outline:2px solid var(--workspace-action);outline-offset:3px}
.wb-observed-trend .wb-trend-axis{stroke:#e5e6ec;stroke-dasharray:3 4}
.wb-observed-trend .wb-trend-line{fill:none;stroke:var(--trend-tone);stroke-width:2.5}
.wb-area-accent{stop-color:var(--trend-tone);stop-opacity:.15}
.wb-area-clear{stop-color:var(--trend-tone);stop-opacity:0}
.wb-trend-area,.wb-active-band{pointer-events:none}
.wb-active-band{stroke:#869bb7;stroke-opacity:.12;stroke-width:14;visibility:hidden}
.wb-trend-interaction:is(:hover,:focus-visible,[data-touch-inspection]) .wb-active-band{visibility:visible}
.wb-active-guide{stroke:#8a8292;stroke-width:1;stroke-dasharray:3 3}
.wb-active-point,.wb-point-isolated{stroke:var(--trend-tone);stroke-linecap:round;stroke-width:7}
.wb-point-isolated{stroke-width:5}
.wb-panel>.wb-observed-trend{margin-inline:18px}
.wb-ranking .wb-ranking-fill{fill:#547cbe}
.wb-ranking-row:first-child .wb-ranking-fill{fill:#744bd4}
.wb-ranking-row:nth-child(2) .wb-ranking-fill{fill:#3c82a8}
.wb-ranking-row:nth-child(3) .wb-ranking-fill{fill:#2c9185}
.wb-snapshot{margin:18px 0 22px;color:#28252c;break-inside:avoid;max-width:780px}
.wb-snapshot figcaption{margin-bottom:10px;font-size:16px;font-weight:650}
.wb-snapshot-head,.wb-snapshot-row{display:grid;grid-template-columns:minmax(80px,1fr) minmax(70px,2.3fr) minmax(45px,.65fr) minmax(45px,.65fr);align-items:center;gap:6px 13px}
.wb-snapshot-head{font-size:var(--admin-font-floor);color:#625f67;text-align:right}
.wb-snapshot-head>span:first-child{grid-column:span 2}
.wb-snapshot-head>span:not(:first-child)::before{content:"";display:inline-block;width:8px;height:3px;vertical-align:middle;margin-inline-end:4px;background:currentColor}
.wb-snapshot-current{fill:#1686e8;color:#21659f}
.wb-snapshot-previous{fill:#22ab60;color:#227247}
.wb-snapshot-row{padding-block:6px;font-size:13px;line-height:18px}
.wb-snapshot-row>strong{font-weight:500}
.wb-snapshot-row>span{text-align:right;font-weight:550;font-variant-numeric:tabular-nums}
.wb-snapshot-rails{display:grid;gap:3px;min-width:0}
.wb-snapshot-rails svg{width:100%;height:4px;display:block}
.wb-snapshot[data-comparison=false] :is(.wb-snapshot-head,.wb-snapshot-row){grid-template-columns:minmax(62px,1fr) minmax(40px,2.3fr) minmax(40px,.65fr)}
.wb-snapshot-missing{font-size:var(--admin-font-floor);line-height:4px;color:#6b6672}
.stage-summary [data-stage=qualification],.record-distribution [data-distribution-key=qualification],.record-distribution [data-distribution-key=new],.record-distribution [data-distribution-key=open]{--distribution-tone:#377cd3}
.stage-summary [data-stage=discovery],.record-distribution [data-distribution-key=discovery],.record-distribution [data-distribution-key=reviewing]{--distribution-tone:#198b9e}
.stage-summary [data-stage=proposal],.record-distribution [data-distribution-key=proposal],.record-distribution [data-distribution-key=quoted],.record-distribution [data-distribution-key=meeting]{--distribution-tone:#8057c7}
.stage-summary [data-stage=negotiation],.record-distribution [data-distribution-key=negotiation],.record-distribution [data-distribution-key=waiting_for_info],.record-distribution [data-distribution-key=in_progress]{--distribution-tone:#b87a15}
.stage-summary [data-stage=won],.record-distribution :is([data-distribution-key=won],[data-distribution-key=done],[data-distribution-key=fulfilled],[data-distribution-key=approved],[data-distribution-key=replied]){--distribution-tone:#19845c}
.stage-summary [data-stage=lost],.record-distribution :is([data-distribution-key=lost],[data-distribution-key=rejected]){--distribution-tone:#b75761}
.record-distribution :is([data-distribution-key=spam],[data-distribution-key=closed]){--distribution-tone:#7d8392}
.stage-summary [data-stage] .stage-fill{fill:var(--distribution-tone)}
.stage-summary .stage-track{fill:#ebedf1}
.stage-summary .stage-bar{margin:0}
.record-distribution .record-distribution-track{height:9px;overflow:visible}
.record-distribution-segment{transition:opacity .14s ease-out}
.record-distribution:has(.record-distribution-legend a:is(:hover,:focus-visible)) .record-distribution-segment{opacity:.32}
.record-distribution-legend a:focus-visible{outline:2px solid var(--workspace-action);outline-offset:1px}
.record-distribution-legend a::before{clip-path:circle(50%)}
.record-distribution:has(.record-distribution-legend [data-distribution-color="0"]:is(:hover,:focus-visible)) .record-distribution-segment[data-distribution-color="0"]{opacity:1}
.record-distribution:has(.record-distribution-legend [data-distribution-color="1"]:is(:hover,:focus-visible)) .record-distribution-segment[data-distribution-color="1"]{opacity:1}
.record-distribution:has(.record-distribution-legend [data-distribution-color="2"]:is(:hover,:focus-visible)) .record-distribution-segment[data-distribution-color="2"]{opacity:1}
.record-distribution:has(.record-distribution-legend [data-distribution-color="3"]:is(:hover,:focus-visible)) .record-distribution-segment[data-distribution-color="3"]{opacity:1}
.record-distribution:has(.record-distribution-legend [data-distribution-color="4"]:is(:hover,:focus-visible)) .record-distribution-segment[data-distribution-color="4"]{opacity:1}
.record-distribution:has(.record-distribution-legend [data-distribution-color="5"]:is(:hover,:focus-visible)) .record-distribution-segment[data-distribution-color="5"]{opacity:1}
.record-distribution:has(.record-distribution-legend [data-distribution-color="6"]:is(:hover,:focus-visible)) .record-distribution-segment[data-distribution-color="6"]{opacity:1}
@media(max-width:600px){
 .workspace-body .wb-report{padding:18px 15px}
 .wb-snapshot-row,.wb-snapshot-head{grid-template-columns:minmax(62px,1fr) minmax(34px,.65fr) minmax(42px,.65fr) minmax(46px,.65fr);column-gap:5px}
 .wb-snapshot-head{font-size:var(--admin-font-floor)}.wb-snapshot-row{font-size:12px}
 .wb-snapshot-head>span:not(:first-child)::before{display:none}
 .wb-snapshot:lang(zh-CN) .wb-snapshot-head>span{white-space:nowrap}
 .wb-panel>.wb-observed-trend{margin-inline:12px}
 .wb-date-scale,.wb-value-scale{font-size:var(--admin-font-floor)}
}
@media(prefers-reduced-motion:reduce){.record-distribution-segment{transition:none}}
@media print{
 .wb-snapshot,.wb-observed-trend{break-inside:avoid;print-color-adjust:exact}
 .wb-trend-interaction .wb-point-readout,.wb-active-guide,.wb-active-point,.wb-trend-area,.wb-active-band{display:none!important}
 .wb-trend-interaction:focus-visible{outline:none}
 .workspace-body .wb-observed-trend .wb-trend{min-width:0;height:135px}
}
@media(forced-colors:active){
 .wb-trend-area,.wb-active-band{display:none}
 .wb-observed-trend .wb-trend-line,.wb-point-isolated,.wb-active-point{stroke:CanvasText}
 .wb-observed-trend [data-trend-lane=inquiries] .wb-trend-line{stroke-dasharray:6 3}
 .wb-observed-trend [data-trend-key=inquiries] .wb-chart-key::before{background:Canvas;border:1px dashed CanvasText}
 .wb-active-guide{stroke:Highlight}
}
.workspace-release-note:not([hidden]){position:fixed;z-index:100;inset:auto 12px 12px auto;box-sizing:border-box;max-width:calc(100% - 24px);display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;background:#fff;padding:10px 14px;box-shadow:0 2px 16px rgb(36 36 36 / .15);border:1px solid var(--overlay-edge);font-size:13px}
.workspace-release-note a{color:var(--button-purple-deep);font-weight:600}.workspace-release-note button{padding:4px 8px;background:transparent;border:0;font:inherit;font-size:18px;cursor:pointer}

/* Shared workspace cards and title rows. Keep existing columns and breakpoints. */
.workspace-body :is(.metric-grid,.wb-kpis,.customer-overview-numbers,.operations-summary-items,.overview-workbench-tabs),
.workspace-body .overview-adviser .analytics-map-board .analytics-map-indicator-grid,
.workspace-body .analytics-content :is(.analytics-kpis,.analytics-board)[data-family-count],
.workspace-body :is(.analytics-kpis,.analytics-board,.analytics-map-groups){
 gap:24px;border:0;background:transparent;overflow:visible
}
.workspace-body .overview-workbench-tabs{overflow-x:auto}
.workspace-body :is(.overview-metrics,.analytics-map-board .analytics-board){background:transparent;border:0}
.workspace-body :is(.metric-card,.wb-kpi,.customer-overview-kpi,.analytics-map-group),
.workspace-body .analytics-content :is(.analytics-kpis,.analytics-board)[data-family-count]>.analytics-kpi[data-metric-key],
.workspace-body :is(.analytics-kpis,.analytics-board)>.analytics-kpi{
 min-width:0;border:0;background:var(--surface);box-shadow:var(--shadow-1)
}
.workspace-body .overview-home .overview-metric-card,
.workspace-body .customer-overview-kpi{padding:12px 14px}
.workspace-body :is(.overview-workbench,.operations-summary){background:var(--surface)}
.workspace-body .overview-home .overview-workbench-tabs>a{border:0;background:transparent}
.workspace-body .overview-home .overview-workbench-tabs>a[aria-current=true],
.workspace-body .overview-home .overview-metric-tabs>a[aria-current=true]{
 background:var(--button-purple-light);color:var(--button-purple-deep)
}
.workspace-body :is(.overview-metric-card[data-kpi] .metric-icon,.overview-workbench-tabs [data-overview-work] .ui-icon,.wb-kpi-icon,.wb-kpi>.metric-icon){
 background:transparent;color:var(--micro-ink)
}
.workspace-body .overview-home .overview-metric-card:is([data-kpi-tone],[data-kpi]) .metric-icon{color:var(--micro-ink)}
.workspace-body .overview-home .overview-metric-card.metric-alert :is(.metric-value,.metric-icon){color:var(--red-ink)}
.workspace-body .overview-home .overview-workbench-tabs>[aria-current=true] .ui-icon{color:var(--button-purple-deep)}
.workspace-body .operations-summary .operations-summary-icon{background:transparent;color:var(--blue-ink)}
.workspace-body [data-summary-tone=success] .operations-summary-icon{color:var(--teal-ink)}
.workspace-body [data-summary-tone=warning] .operations-summary-icon{color:var(--amber-ink)}
.workspace-body .analytics-map-indicator-group{
 gap:24px;border:0;padding:0;background:transparent
}
.workspace-body .analytics-map-board .analytics-map-indicator-group>.analytics-kpi,
.workspace-body .analytics-map-board .analytics-map-indicator-group>.analytics-kpi:nth-child(n+2){
 border:0;background:var(--surface);box-shadow:var(--shadow-1)
}
.workspace-body .analytics-map-group{
 gap:24px
}
.workspace-body .analytics-map-group>.analytics-map-metric:not(.analytics-map-metric-leading)+.analytics-map-metric:not(.analytics-map-metric-leading){
 border-inline-start:0
}
.workspace-body .analytics-content :is(.analytics-kpis,.analytics-board)[data-family-count]>.analytics-kpi[data-chart-active=true],
.workspace-body :is(.analytics-content .analytics-indicator-band,.analytics-map-board .analytics-board)>.analytics-kpi[data-chart-active=true],
.workspace-body .analytics-map-board .analytics-map-indicator-group>.analytics-kpi[data-chart-active=true]{
 background:var(--button-purple-light);box-shadow:inset 0 0 0 1px var(--button-purple-deep)
}
.workspace-body .analytics-shop-performance [data-metric-key] .analytics-shop-glyph{color:var(--blue-ink)}
.workspace-body .analytics-shop-performance [data-metric-key=cart_additions] .analytics-shop-glyph{color:var(--teal-ink)}
.workspace-body .analytics-shop-performance [data-metric-key=quote_requests] .analytics-shop-glyph{color:var(--amber-ink)}
.workspace-body :is(.metric-label,.wb-kpi>small,.overview-tab-label,.customer-overview-kpi h2,.operations-summary-item>span:not(.operations-summary-icon),
 .analytics-kpi .analytics-kpi-label,.analytics-kpi .analytics-kpi-selector,.analytics-map-metric-label,.stage-summary .stage-label){
 color:var(--micro-ink);font-size:var(--type-body);line-height:var(--leading-body)
}
.workspace-body .overview-home .overview-workbench-tabs>a :is(strong,.overview-tab-label),
.workspace-body .stage-summary .stage-count{
 font-size:var(--type-body);line-height:var(--leading-body)
}
.workspace-body :is(.metric-card .metric-value,.overview-home .overview-metric-card .metric-value,
 .overview-home .overview-workbench-tabs .overview-tab-count,.wb-kpi>strong,.customer-overview-kpi>strong,.operations-summary-item>strong,
 .analytics-kpi .analytics-kpi-value,.analytics-kpi[data-monetary=true] .analytics-kpi-value,
 .analytics-content .analytics-indicator-band .analytics-kpi-value,.analytics-indicator-band .analytics-kpi[data-monetary=true] .analytics-kpi-value,
 .analytics-map-metric-number){
 font-size:var(--type-metric);line-height:var(--leading-metric);font-variant-numeric:tabular-nums
}
.workspace-body :is(.metric-value,.overview-tab-count,.wb-kpi>strong,.customer-overview-kpi>strong,.operations-summary-item>strong,
 .analytics-kpi-value,.analytics-map-metric-number,.stage-summary .stage-count){
 font-family:var(--font-mono)
}
.workspace-body :is(.metric-card[data-kpi] .metric-detail,.overview-metric-caption,.wb-kpi>span:not(.wb-kpi-icon,.metric-icon),
 .customer-overview-kpi p,.analytics-kpi .analytics-kpi-change,.analytics-kpi .analytics-metric-state,
 .analytics-kpi a,.analytics-map-metric-comparison,.analytics-map-metric-number>small,.analytics-map-metric .analytics-kpi-change){
 color:var(--micro-ink);font-size:var(--admin-font-floor);line-height:var(--leading-micro)
}
.workspace-body:lang(zh) :is(.metric-card[data-kpi] .metric-detail,.overview-metric-caption,.wb-kpi>span:not(.wb-kpi-icon,.metric-icon),
 .customer-overview-kpi p,.analytics-kpi .analytics-kpi-change,.analytics-kpi .analytics-metric-state,
 .analytics-kpi a,.analytics-map-metric-comparison,.analytics-map-metric-number>small,.analytics-map-metric .analytics-kpi-change){
 font-size:var(--type-micro-zh)
}
.workspace-body .analytics-kpi .analytics-metric-state{background:var(--amber-surface);color:var(--amber-ink)}
.workspace-body .analytics-kpi a{color:var(--button-purple-deep)}
.workspace-body :is(.customer-overview-kpi,[data-metric-key],.analytics-map-metric) [data-direction=up],
.workspace-body .analytics-content .analytics-kpi-change[data-direction=up]>strong{color:var(--teal-ink)}
.workspace-body :is(.customer-overview-kpi,[data-metric-key],.analytics-map-metric) [data-direction=down],
.workspace-body .analytics-content .analytics-kpi-change[data-direction=down]>strong{color:var(--amber-ink)}
.workspace-body :is(.panel-heading,.wb-panel .panel-heading,.section-grid>.panel>.panel-heading,.analytics-panel-header,.operations-summary>header) h2{
 color:var(--ink);font-size:var(--type-panel);line-height:var(--leading-panel)
}
.workspace-body :is(.overview-workbench-head,.overview-side-heading,.overview-adviser-heading,.analytics-map-overview,.analytics-map-board>header) h2{
 color:var(--ink);font-size:var(--type-section);line-height:var(--leading-section)
}
.workspace-body :is(.panel-heading,.analytics-panel-header) p,
.workspace-body .operations-summary>header>span{
 color:var(--micro-ink);font-size:var(--type-body);line-height:var(--leading-body)
}
.workspace-body :is(.panel-heading,.wb-panel-heading,.overview-workbench-head,.overview-side-heading,.analytics-panel-header) .text-link,
.workspace-body .analytics-panel-actions>a{
 color:var(--button-purple-deep);font-size:var(--type-body);line-height:var(--leading-body)
}
.workspace-body :is(a.metric-card,a.analytics-kpi,.overview-workbench-tabs>a,
 .panel-heading .text-link,.overview-workbench-head .text-link,.overview-side-heading .text-link,.analytics-panel-actions>a){
 transition:box-shadow var(--motion-base) var(--ease),background-color var(--motion-fast) var(--ease),transform var(--motion-fast) var(--ease)
}
.workspace-body :is(a.metric-card,a.analytics-kpi,.overview-workbench-tabs>a):hover{
 box-shadow:var(--shadow-2);text-decoration:none
}
.workspace-body a.metric-card:is(:hover,:focus-visible){background:var(--surface)}
.workspace-body :is(.panel-heading .text-link,.overview-workbench-head .text-link,.overview-side-heading .text-link,.analytics-panel-actions>a):hover{
 background:var(--control-hover);text-decoration:underline;text-underline-offset:3px
}
.workspace-body :is(a.metric-card,a.analytics-kpi,.overview-workbench-tabs>a,
 .panel-heading .text-link,.overview-workbench-head .text-link,.overview-side-heading .text-link,.analytics-panel-actions>a):active{
 transform:translateY(1px);box-shadow:inset 0 0 0 1px var(--rule-strong)
}
.workspace-body :is(a.metric-card,a.analytics-kpi,.overview-workbench-tabs>a,
 .panel-heading .text-link,.overview-workbench-head .text-link,.overview-side-heading .text-link,.analytics-panel-actions>a):focus-visible{
 outline:1px solid var(--button-purple-deep);outline-offset:1px;box-shadow:var(--focus-ring)
}

/* Shared text status badges use paired colors with the status always visible. */
.workspace-body .badge{
 color:var(--micro-ink);background:var(--control-hover);border:0;
 font-size:var(--admin-font-floor);line-height:var(--leading-micro)
}
.workspace-body:lang(zh) .badge{font-size:var(--type-micro-zh)}
.workspace-body .badge:is(.badge-prospect,.badge-qualification,.badge-new,.badge-in_progress,.badge-discovery,.badge-processing,.badge-running,.badge-issued,.badge-proposal,.badge-quoted){
 color:var(--blue-ink);background:var(--blue-surface)
}
.workspace-body .badge:is(.badge-replied,.badge-active,.badge-won,.badge-done,.badge-completed,.badge-accepted,.badge-fulfilled,.badge-approved,.badge-success,.badge-ok,.badge-verified,.badge-enabled){
 color:var(--teal-ink);background:var(--teal-surface)
}
.workspace-body .badge:is(.badge-high,.badge-waiting_for_info,.badge-pending,.badge-negotiation,.badge-reviewing,.badge-queued){
 color:var(--amber-ink);background:var(--amber-surface)
}
.workspace-body .badge:is(.badge-urgent,.badge-overdue,.badge-failed,.badge-error,.badge-rejected,.badge-declined){
 color:var(--red-ink);background:var(--red-surface)
}

/* Customer directory typography on the existing table and pagination. */
.workspace-body :is(.customer-list-table .owner-chip>span:first-child,.customer-list-table [data-customer-column=last_followup_type]>small,.crm-primary-label,.customer-pagination>label){
 font-size:var(--admin-font-floor);line-height:var(--leading-micro);color:var(--micro-ink)
}
.workspace-body:lang(zh) :is(.customer-list-table .owner-chip>span:first-child,.customer-list-table [data-customer-column=last_followup_type]>small,.crm-primary-label,.customer-pagination>label){
 font-size:var(--type-micro-zh)
}
.workspace-body .crm-primary-label{border:0;background:var(--teal-surface);color:var(--teal-ink)}
.workspace-body .customer-list-table :is(.customer-account-mark,.owner-chip>span:first-child){
 --customer-avatar-size:calc(var(--space-6) + var(--space-1));
 inline-size:var(--customer-avatar-size);block-size:var(--customer-avatar-size)
}
.workspace-body .customer-list-table .owner-chip>span:first-child{background:var(--control-hover)}
.workspace-body .customer-list-table .customer-account-text{flex:1 1 0;min-width:0;contain:inline-size}
.workspace-body[data-workspace-tab=customers] .customer-list-table .customer-account .record-link{
 display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;
 max-inline-size:100%;overflow:hidden;white-space:normal;overflow-wrap:anywhere;
 font-size:var(--type-body);line-height:var(--leading-body)
}
.workspace-body .customer-list-table .customer-account-text>.cell-sub{
 overflow:hidden;white-space:nowrap;text-overflow:ellipsis
}
.workspace-body .customer-list-table thead th[data-customer-column=purchase_intent],
.workspace-body .customer-pagination>label{white-space:nowrap}
.workspace-body .customer-pagination>label{flex:none}
.workspace-body .customer-pagination select{font-family:var(--font-mono);font-variant-numeric:tabular-nums}

@media(max-width:767px){
 .workspace-body :is(.metric-grid,.wb-kpis,.customer-overview-numbers,.operations-summary-items,.overview-workbench-tabs,.analytics-kpis,.analytics-board,.analytics-map-groups,.analytics-map-indicator-group),
 .workspace-body .analytics-content :is(.analytics-kpis,.analytics-board)[data-family-count],
 .workspace-body .overview-adviser .analytics-map-board .analytics-map-indicator-grid{gap:16px}
 .workspace-body .analytics-map-group{gap:16px}
}
@media(prefers-reduced-motion:reduce){
 .workspace-body :is(a.metric-card,a.analytics-kpi,.overview-workbench-tabs>a,
  .panel-heading .text-link,.overview-workbench-head .text-link,.overview-side-heading .text-link,.analytics-panel-actions>a){transition:none}
}
/* T-007 B. Module stacks and panel insets. Edge-to-edge tables retain their existing flush body. */
.workspace-body :is(.overview-home,.overview-home-main,.overview-home-side,.overview-side-operations,
 .wb-chat,.wb-grid,.wb-three,.settings-grid,.customer-overview-body){gap:var(--module-gap)}
.workspace-body :is(.overview-home-main,.overview-home-side,.overview-side-operations)>.panel,
.workspace-body .overview-home-main>:is(.overview-insights,.overview-metrics,.overview-adviser),
.workspace-body :is(.wb-grid,.wb-three)>.wb-panel{margin-block:0}
.workspace-body .overview-home .overview-metrics{padding:0}
.workspace-body .overview-home :is(.overview-insights,.overview-workbench,.overview-profile,.overview-priorities,.overview-catalogue){
 padding:var(--module-inset)
}
.workspace-body .overview-home :is(.overview-metrics-header,.overview-workbench-head,.overview-catalogue>.section-heading,.overview-priorities>.overview-side-heading),
.workspace-body .operations-summary>header{margin-block-end:var(--module-body-gap)}
.workspace-body :is(.metric-grid,.wb-kpis,.customer-overview-numbers,.operations-summary-items,.overview-workbench-tabs,.overview-catalogue-grid),
.workspace-body .overview-home :is(.overview-insight-grid,.overview-metric-grid,.overview-workbench-tabs){gap:var(--card-gap)}
.workspace-body .overview-home .overview-workbench-tabs{margin-block-end:var(--module-body-gap)}
.workspace-body .overview-home .overview-metric-card,.workspace-body :is(.wb-kpi,.customer-overview-kpi){padding:var(--module-inset)}

.workspace-body #workspace-page>:is(.wb-panel,.wb-grid,.wb-three,.operations-summary,.settings-section,.wb-kpis,.wb-toolbar,.wb-viewbar,.wb-chat,.wb-report){
 margin-block:0
}
.workspace-body #workspace-page>:is(.wb-panel,.wb-grid,.wb-three,.operations-summary,.settings-section,.wb-kpis,.wb-toolbar,.wb-viewbar,.wb-chat,.wb-report)
 +:is(.wb-panel,.wb-grid,.wb-three,.operations-summary,.settings-section,.wb-kpis,.wb-toolbar,.wb-viewbar,.wb-chat,.wb-report){
 margin-block-start:var(--module-gap)
}
.workspace-body #workspace-page>.page-heading:has(+:is(.wb-panel,.operations-summary,.settings-section,.wb-toolbar,.wb-chat,.wb-viewbar,.wb-report)){
 margin-block-end:var(--group-heading-after)
}
.workspace-body #workspace-page>:is(.operations-summary,.settings-grid.settings-section,.wb-toolbar,.wb-report){padding:var(--module-inset)}
.workspace-body #workspace-page>.settings-grid.settings-section{gap:var(--module-body-gap)}
.workspace-body .settings-section .settings-properties{padding:0;gap:var(--card-gap)}
.workspace-body .settings-preferences-primary .section-note{margin-block-start:var(--module-body-gap)}

.workspace-body :is(.wb-panel,.overview-home-side .panel,.overview-pipeline-detail,.wb-chat>section)>.panel-heading{
 padding:var(--module-inset) var(--module-inset) var(--module-body-gap);min-height:0
}
.workspace-body .wb-panel>:is(.wb-body,.wb-properties,.panel-body),
.workspace-body .wb-chat-main>:is(.wb-chat-messages,.wb-chat-form){padding:var(--module-inset)}
.workspace-body .wb-panel>.panel-heading+:is(.wb-body,.wb-properties,.panel-body){padding-block-start:0}
.workspace-body .wb-panel>.wb-properties{gap:var(--card-gap)}
.workspace-body .overview-home-side .list-stack{padding-inline:var(--module-inset)}
.workspace-body .overview-home-side .list-stack>.stack-item{padding-inline:0}
.workspace-body .overview-pipeline-detail .stage-summary{padding:0 var(--module-inset) var(--module-inset)}
.workspace-body .wb-chat-messages>.empty-state{padding:0}
.workspace-body .wb-chat-main .wb-chat-controls{gap:var(--module-body-gap)}
.workspace-body .wb-chat-main .agent-starters{gap:var(--card-gap)}

.workspace-body .operations-summary>.operations-context-help{margin:0;padding:0}
@media(min-width:1180px){
 .workspace-body:is([data-workspace-tab=security],[data-workspace-tab=license]) #workspace-page:has(>.merchant-panel~.merchant-panel){gap:var(--module-gap)}
 .workspace-body:is([data-workspace-tab=security],[data-workspace-tab=license]) #workspace-page:has(>.merchant-panel~.merchant-panel)>:is(.page-heading,.merchant-panel){margin-block:0}
}

/* Adviser group geometry is shared with Overview; chart internals are separate. */
.workspace-body .analytics-content :is(.analytics-kpis,.analytics-board)[data-family-count],
.workspace-body .overview-adviser .analytics-map-board .analytics-map-indicator-grid,
.workspace-body .analytics-map-board .analytics-map-indicator-group,
.workspace-body :is(.analytics-map-groups,.analytics-map-group){gap:var(--card-gap)}
.workspace-body .analytics-content :is(.analytics-kpis,.analytics-board)[data-family-count]{padding-inline:0}
.workspace-body .analytics-content :is(.analytics-kpis,.analytics-board)[data-family-count]>.analytics-kpi[data-metric-key],
.workspace-body .analytics-map-board .analytics-map-indicator-group>.analytics-kpi[data-metric-key],
.workspace-body :is(.analytics-map-group,.analytics-map-overview) .analytics-map-metric{padding:var(--module-inset)}
.workspace-body :is(.analytics-content,.analytics-shop-performance)>:is(.analytics-kpis,.analytics-panel,.analytics-primary-chart,.analytics-two,.analytics-map-overview,.analytics-map-board,.analytics-map-trend){margin-block:0}
.workspace-body :is(.analytics-content,.analytics-shop-performance)>:is(.analytics-kpis,.analytics-panel,.analytics-primary-chart,.analytics-two,.analytics-map-overview,.analytics-map-board,.analytics-map-trend)
 +:is(.analytics-kpis,.analytics-panel,.analytics-primary-chart,.analytics-two,.analytics-map-overview,.analytics-map-board,.analytics-map-trend){
 margin-block-start:var(--module-gap)
}
.workspace-body .analytics-content :is(.analytics-two,.analytics-detail-trends){gap:var(--module-gap)}
.workspace-body .analytics-content :is(.analytics-primary-chart,.analytics-two)>.analytics-panel{margin-block:0}
.workspace-body .analytics-content>.analytics-panel:has(>.analytics-table-wrap){background:var(--surface)}
.workspace-body .analytics-content>.analytics-panel:has(>.analytics-table-wrap)>.analytics-panel-header{
 padding:var(--module-inset) var(--module-inset) var(--module-body-gap)
}
.workspace-body .analytics-content>.analytics-panel:has(>.analytics-table-wrap)>.analytics-table-footer:last-child{
 border-end-start-radius:inherit;border-end-end-radius:inherit
}
.workspace-body .overview-adviser .analytics-map-indicator-group:has(>.analytics-kpi:nth-child(2)){
 grid-template-rows:auto 1fr
}
.workspace-body .overview-adviser .analytics-map-indicator-group>.analytics-money-family{align-self:stretch}
.workspace-body .overview-adviser .analytics-map-board:has(+.analytics-map-trend){margin-block-end:var(--module-gap)}
.workspace-body .overview-adviser .analytics-map-board+.analytics-map-trend{margin-block-start:0}
.workspace-body .analytics-map-overview>h2{
 margin-block:var(--group-heading-before) var(--group-heading-after)
}
.workspace-body .overview-adviser .overview-adviser-heading{margin-block:0 var(--group-row-gap);row-gap:var(--group-row-gap)}
.workspace-body .overview-adviser .analytics-map-board>.analytics-map-board-heading{
 margin-block:0 var(--group-heading-after);row-gap:var(--group-row-gap)
}

/* T-007 A. Shared control, surface and overlay radii. */
:is(.workspace-body,.login-body) :is(
 button,input:not([type=hidden]),select,textarea,kbd,.button,.icon-button,.badge,
 .order-status,.analytics-status,.nav-count,.nav-group-title,.activity-mark,.task-check,
 .workspace-nav>a,.nav-group-items>a,.analytics-nav-group a,.navigation-preview a,
 .view-toggle,.signout-button,.command-result,.skip-link
){border-radius:var(--radius-sm)}
:is(.workspace-body,.login-body) ::file-selector-button{border-radius:var(--radius-sm)}
.workspace-body .topbar :is(.search-trigger,.workspace-test-switch,.workspace-notification-trigger,.language-label select,kbd){
 border-radius:var(--radius-sm)
}
.workspace-body :is(.owner-chip>span:first-child,.identity-avatar,.overview-profile-avatar,.customer-account-mark,.wb-avatar,.kanban-avatar,
 .workspace-notification-count){border-radius:var(--radius-full)}
.workspace-body :is(.stage-bar,.loading-bar,.record-distribution-track,.analytics-dictionary-table mark){
 border-radius:var(--radius-xs)
}
/* Tab indicators span the whole tab. The painted side has two square corners. */
.workspace-body :is(.crm-viewtabs button,.intake-tabs button,.intake-queues button,.view-toggle button,
 .detail-tabs button,.record-tab,.quote-workflow-tabs a,.catalog-scope-tabs>a,.analytics-shop-data-nav a,
 .customer-section-nav a,.order-stages a,.wb-stepbar .is-current){
 border-end-start-radius:0;border-end-end-radius:0
}
.workspace-body .loading-bar::after{border-radius:var(--radius-xs)}
.workspace-body .record-distribution-track{overflow:hidden}
.workspace-body .overview-insight-shape rect{rx:var(--radius-xs);ry:var(--radius-xs)}
:is(.workspace-body,.login-body) :is(
 .panel,.data-panel,.wb-panel,.quote-section,.quote-document,.overview-insights,.analytics-panel,
 .analytics-kpi,.analytics-guide-step,.overview-metric-card,.metric-card,.wb-kpi,.customer-overview-kpi,.kanban-column,.settings-section,
 .analytics-coverage,.operations-summary,.wb-kpis,.wb-report,.wb-chat-main,.login-form-panel,
 .error-banner,.info-banner,.toast,.notice-strip,.navigation-preview,.wb-column-menu,.wb-toolbar,
 .catalog-filter-panel,.catalog-result-panel,.catalog-category-panel,.catalog-editor-panel,.catalog-queue-panel,.catalog-review-panel,.catalog-product-card,
 .analytics-filter-popover,.analytics-map-scope-popover,.analytics-currency-list,.customer-tools-menu,
 .quote-workflow-filters,.analytics-detail-trends,.analytics-shop-performance,.analytics-traffic-trend
){border-radius:var(--radius-md)}
.workspace-body :is(.overview-insight-card,.deal-card,.wb-message-user,.wb-citation,.wb-running,.kanban-empty,.customer-total-icon,.catalog-product-tags>span){border-radius:var(--radius-sm)}
:is(.workspace-body,.login-body) :is(
 dialog,.record-dialog.record-workspace-dialog,.command-dialog,.confirmation-dialog,.crm-tool-dialog,.workspace-notification-dialog,
 .catalog-fields-dialog,.draft-image-picker
){border-radius:var(--radius-lg)}
.workspace-body :is(.overview-pipeline-detail,.analytics-map-date-scroll,.catalog-result-panel,.wb-chat>.data-panel,.kanban-column){
 overflow:clip
}
.workspace-body .analytics-map-date-scroll{overflow:auto}
.workspace-body .analytics-range-popover{overflow:clip}
.workspace-body :is(.analytics-metric-search,.catalog-search){border-radius:var(--radius-sm)}
.workspace-body .data-panel>.table-wrap:first-child{border-start-start-radius:inherit;border-start-end-radius:inherit}
.workspace-body .data-panel>.table-wrap:last-child{border-end-start-radius:inherit;border-end-end-radius:inherit}
.workspace-body :is(.overview-pipeline-detail,.wb-panel)>.panel-heading:first-child{border-start-start-radius:inherit;border-start-end-radius:inherit}
.workspace-body :is(.overview-pipeline-detail>.pipeline-totals,.data-panel>:is(.pagination,.wb-pagination):last-child){
 border-end-start-radius:inherit;border-end-end-radius:inherit
}
.workspace-body :is(.topbar,.sidebar,.analytics-navigation,.workspace-content,tr,th,td,.quote-read-lines,
 .crm-bulkbar,.wb-bulkbar,.intake-tab-strip,.intake-queue-strip){border-radius:0}
@media(max-width:1024px){.workspace-body .record-dialog.record-workspace-dialog{border-radius:0}}

/* T-007 A/B. Saved report and workbench chart geometry. */
.workspace-body .wb-point-readout{border-radius:var(--radius-md)}
.workspace-body :is(.wb-snapshot-rails,.wb-ranking) rect{rx:var(--radius-xs);ry:var(--radius-xs)}
.workspace-body .wb-panel>.wb-observed-trend{
 margin:var(--module-body-gap) var(--module-inset) var(--module-inset)
}
.workspace-body .wb-observed-trend>.wb-chart-legend{padding:0;margin-block-start:var(--chart-legend-gap)}
.workspace-body .wb-snapshot figcaption{margin-block-end:var(--module-body-gap)}
.workspace-body .wb-observed-trend :is(.wb-value-scale,.wb-date-scale){
 font-size:var(--admin-font-floor);color:var(--micro-ink)
}

/* T-007 B. Connected record lists. */
.workspace-body .connected-record-list{
 min-width:0;background:var(--surface);border-radius:var(--radius-md);overflow:clip
}
.workspace-body .connected-record-list:has(.customer-tools[open]){
 overflow:visible
}
.workspace-body .connected-record-list>:not([hidden]){
 margin-block:0;border:0;border-radius:0
}
.workspace-body .connected-record-list>:not([hidden])~:not([hidden]){
 border-block-start:1px solid var(--rule)
}
.workspace-body .connected-record-list:has(.customer-tools[open])>:first-child{
 border-start-start-radius:inherit;border-start-end-radius:inherit
}
.workspace-body .connected-record-list:has(.customer-tools[open])>:last-child{
 border-end-start-radius:inherit;border-end-end-radius:inherit;overflow:clip
}
.workspace-body .connected-record-list>:is(.data-panel,.catalog-result-panel)>.table-wrap{
 border-radius:0
}
.workspace-body .connected-record-list>:is(.filter-toolbar,.filter-context,.quote-filter-context,.info-banner,.record-distribution,
 .intake-controls,.pipeline-scope-summary,.crm-viewbar,.crm-bulkbar),
.workspace-body .connected-record-list .intake-results>.record-distribution,
.workspace-body .connected-record-list .quote-workflow-filters>.filter-toolbar,
.workspace-body .connected-record-list .catalog-filter-panel>.catalog-toolbar{
 padding:var(--space-3) var(--module-inset)
}
.workspace-body .connected-record-list .intake-results>.record-distribution{
 border-block-end:1px solid var(--rule)
}
.workspace-body .connected-record-list .intake-controls>.filter-toolbar{padding:0}
.workspace-body .connected-record-list .quote-workflow-top,
.workspace-body .connected-record-list .catalog-scope-tabs,
.workspace-body .connected-record-list .catalog-result-controls,
.workspace-body .connected-record-list .catalog-pagination,
.workspace-body .connected-record-list .table-footer{
 padding-inline:var(--module-inset)
}
.workspace-body .connected-record-list .kanban{gap:var(--card-gap);background:var(--canvas);padding-block:var(--space-3)}
.workspace-body .connected-record-list .kanban .kanban-column{padding-inline:var(--module-inset)}
.workspace-body .connected-record-list .kanban:has(.kanban-column:only-child) .kanban-cards{gap:var(--card-gap)}
.workspace-body .catalog-workspace>.catalog-workflow-tools{
 margin-block-end:var(--module-gap);padding:var(--module-inset);border-radius:var(--radius-md)
}
.workspace-body .connected-record-list .catalog-table-scroll{padding-inline:var(--module-inset)}

`;
