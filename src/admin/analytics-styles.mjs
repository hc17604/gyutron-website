export const ANALYTICS_STYLES = String.raw`
.analytics-metric-search{display:flex;align-items:center;gap:9px;border:1px solid var(--line);padding:0 12px;margin-bottom:13px;min-height:38px}.analytics-metric-search svg{width:17px;height:17px;color:var(--muted)}.analytics-metric-search input{border:0;outline:0;min-width:0;min-height:36px;width:100%;font:inherit;font-size:12px;background:transparent}.analytics-metric-search:focus-within{outline:2px solid var(--button-purple-deep);outline-offset:2px}.analytics-metric-option>label{display:flex;gap:9px;min-width:0;flex:1;align-items:start}.analytics-metric-order{display:flex;gap:4px;flex:none}.analytics-metric-order .button{font-size:var(--admin-font-floor);padding:5px 7px;min-height:30px}.analytics-selection-count{font-size:var(--admin-font-floor);color:var(--muted);white-space:nowrap}.analytics-metric-option[hidden]{display:none!important}@media(max-width:767px){.analytics-metric-order .button{min-height:44px}.analytics-metric-search,.analytics-metric-search input{min-height:44px}}
.analytics-chart-picker{display:flex;align-items:center;gap:12px;font-size:12px;min-width:0;max-width:100%}.analytics-chart-picker>span{flex:none;color:var(--muted)}.analytics-chart-picker select{min-width:0;max-width:100%;width:min(420px,100%);padding:8px 12px;border:1px solid var(--line);background:#fff;font:inherit;min-height:36px}.analytics-primary-chart{min-width:0}@media(max-width:767px){.analytics-chart-picker{width:100%;flex-wrap:wrap;gap:7px}.analytics-chart-picker select{min-height:44px;width:100%}}
.analytics-recommendations{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0}.analytics-recommendation{padding:21px;border-bottom:1px solid var(--line);min-width:0}.analytics-recommendation:nth-child(odd){border-right:1px solid var(--line)}.analytics-recommendation[data-review-state=hidden]{background:#f5f7f9}.analytics-recommendation[data-review-state=hidden] .analytics-recommendation-evidence{opacity:.5}.analytics-recommendation-title{display:flex;gap:14px;justify-content:space-between;align-items:start}.analytics-recommendation-title h3{font-size:15px;line-height:1.5;margin:5px 0 0;overflow-wrap:anywhere}.analytics-recommendation-score{font-size:var(--admin-font-floor);text-align:right;flex:none;color:var(--muted)}.analytics-recommendation-score strong{display:block;font-size:24px;color:var(--ink);font-variant-numeric:tabular-nums}.analytics-recommendation-evidence{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0}.analytics-recommendation-evidence dt{font-size:var(--admin-font-floor);color:var(--muted)}.analytics-recommendation-evidence dd{font-size:17px;font-weight:550;line-height:1.5;margin:4px 0 0;font-variant-numeric:tabular-nums}.analytics-review-note{font-size:var(--admin-font-floor);line-height:1.6;color:var(--muted);margin:11px 0 0}@media(max-width:1100px){.analytics-recommendations{grid-template-columns:1fr}.analytics-recommendation:nth-child(odd){border-right:0}}@media(max-width:767px){.analytics-recommendation{padding:16px}}
.analytics-workspace{display:grid;grid-template-columns:224px minmax(0,1fr);gap:0;align-items:start;min-width:0;min-height:calc(100dvh - var(--workspace-header-height,56px))}.analytics-navigation{position:sticky;top:56px;display:flex;flex-direction:column;min-width:0;min-height:0;height:calc(100vh - 56px);height:calc(100dvh - var(--workspace-header-height,56px));padding:24px 16px;background:#fff;border-right:1px solid var(--line);overflow:hidden}.analytics-navigation h2{flex:none;margin:0 0 20px;padding:0 12px;font-size:18px;line-height:26px;font-weight:600;letter-spacing:-.025em;color:var(--ink)}.analytics-nav-groups{flex:1;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scroll-padding-block:8px;padding-bottom:8px}.analytics-nav-group{margin-bottom:12px}.analytics-nav-group:last-child{margin-bottom:0}.analytics-nav-group h3{font-size:12px;line-height:20px;font-weight:500;text-transform:none;letter-spacing:normal;color:#6d7683;margin:0 0 4px;padding:0 12px}.analytics-nav-group a{display:flex;align-items:center;height:36px;min-height:36px;max-height:36px;padding:8px 12px;color:#4c445c;font-size:14px;font-weight:450;line-height:20px;text-decoration:none;border:0;border-left:0;border-radius:0;min-width:0;white-space:nowrap;overflow:hidden}.analytics-nav-group a+a{margin-top:2px}.analytics-nav-group a>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.analytics-nav-group a:hover{background:#f8f7f9;color:var(--ink)}.analytics-nav-group a[aria-current=page]{background:#f2f1f4;color:#2a2239;font-weight:650;border:0;border-left:0}.analytics-nav-group a:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:-2px;border-radius:0}.analytics-mobile-navigation{display:none}.analytics-content{container-type:inline-size;container-name:analytics-content;min-width:0;padding:28px 32px 32px}.analytics-content .page-heading{padding-top:0}.analytics-heading-meta{display:flex;flex-wrap:wrap;gap:7px 16px;font-size:var(--admin-font-floor);color:var(--muted);margin-top:12px}.analytics-heading-meta strong{font-weight:550;color:var(--ink)}.analytics-filters{background:#fff;border:1px solid var(--line);margin:0 0 20px}.analytics-periods{display:flex;flex-wrap:wrap;gap:2px;padding:12px 16px;border-bottom:1px solid var(--line);align-items:center}.analytics-periods .button{min-height:30px;padding:5px 11px;font-size:12px;border-color:transparent;background:transparent}.analytics-periods .button[aria-pressed=true]{color:var(--button-purple-deep);background:var(--button-purple-light);border-color:var(--button-purple-deep)}.analytics-filter-fields{display:flex;flex-wrap:wrap;gap:12px;padding:15px 16px;align-items:end}.analytics-filter-fields .form-field{flex:1;min-width:126px;margin:0}.analytics-filter-fields input,.analytics-filter-fields select{min-height:36px;width:100%;font-size:12px}.analytics-filter-fields .analytics-filter-check{flex:0 1 auto;display:flex;align-items:center;gap:7px;min-height:36px;font-size:12px}.analytics-filter-check input{width:15px;min-height:15px;height:15px;accent-color:var(--button-purple-deep)}.analytics-filter-actions{display:flex;gap:6px;flex-wrap:wrap}.analytics-filter-actions .button{min-height:36px}.analytics-panel{background:var(--surface);border:0;margin-bottom:20px;min-width:0}.analytics-panel-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:17px 19px;border:0}.analytics-panel-header h2{font-size:14px;line-height:1.5;margin:0;font-weight:650;letter-spacing:-.01em}.analytics-panel-header p{font-size:var(--admin-font-floor);color:var(--muted);margin:4px 0 0;line-height:1.55}.analytics-panel-actions{display:flex;gap:6px;flex-wrap:wrap}.analytics-panel-body{padding:19px;min-width:0}.analytics-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:20px;background:#fff;border:1px solid var(--line)}.analytics-kpi{min-width:0;padding:18px 19px;border-right:1px solid var(--line);position:relative}.analytics-kpi:last-child{border-right:0}.analytics-kpi-label{font-size:var(--admin-font-floor);color:var(--muted);line-height:1.5;min-height:18px;display:block}.analytics-kpi-value{display:block;font-size:27px;font-weight:650;line-height:1.3;letter-spacing:-.04em;margin:10px 0 8px;font-variant-numeric:tabular-nums;max-width:100%;white-space:nowrap;overflow-wrap:normal;word-break:normal;overflow-x:auto;scrollbar-width:thin}.analytics-kpi .analytics-kpi-change{font-size:var(--admin-font-floor);display:flex;gap:6px;align-items:center;color:var(--muted)}.analytics-kpi .analytics-kpi-change[data-direction=up]{color:#196449}.analytics-kpi .analytics-kpi-change[data-direction=down]{color:#a53c3c}.analytics-kpi a{font-size:var(--admin-font-floor);display:inline-flex;align-items:center;gap:5px;margin-top:11px;color:var(--button-purple-deep);text-decoration:none}.analytics-kpi a svg{width:13px;height:13px}.analytics-split{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(240px,1fr);gap:20px}.analytics-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.analytics-chart{min-width:0;width:100%;height:auto;min-height:360px;position:relative}.analytics-chart canvas{display:block;max-width:100%}.analytics-chart-status{min-height:280px;display:flex;align-items:center;justify-content:center;padding:25px;text-align:center;color:var(--muted);font-size:12px}.analytics-chart-toolbar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.analytics-chart-toolbar .button{font-size:var(--admin-font-floor);min-height:30px;padding:5px 10px}.analytics-chart-legend{display:flex;flex-wrap:wrap;gap:8px}.analytics-chart-legend button{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:white;font:inherit;font-size:var(--admin-font-floor);min-height:30px;padding:5px 8px}.analytics-chart-legend button[aria-pressed=false]{opacity:.5}.analytics-coverage{display:flex;align-items:flex-start;gap:11px;border:1px solid var(--line);background:#fff;margin-bottom:20px;padding:14px 17px;min-width:0}.analytics-coverage>svg{width:18px;height:18px;flex:none;color:var(--button-purple-deep);margin-top:2px}.analytics-coverage strong{display:block;font-size:12px;margin:0 0 4px}.analytics-coverage p{margin:0;color:var(--muted);font-size:12px;line-height:1.65}.analytics-coverage .button{flex:none;margin-left:auto}.analytics-table-wrap{position:relative;max-width:100%;overflow:auto;scrollbar-width:thin}.analytics-table{width:100%;border-collapse:collapse;font-size:13px}.analytics-table th{font-size:var(--admin-font-floor);line-height:1.45;text-align:left;background:#f8f7fa;padding:11px 16px;border-bottom:1px solid var(--line);white-space:nowrap}.analytics-table td{padding:12px 16px;border-bottom:1px solid var(--line);font-size:12px;line-height:1.55}.analytics-table tbody tr:last-child td{border-bottom:0}.analytics-table tbody tr:hover{background:#fbfafd}.analytics-table .analytics-number{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.analytics-table .text-link{font-size:12px}.analytics-table-footer{padding:9px 16px 12px;border:0;font-size:var(--admin-font-floor);color:var(--muted);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.analytics-empty{padding:35px 24px;text-align:center;min-height:190px;display:flex;flex-direction:column;align-items:center;justify-content:center}.analytics-empty>svg{height:25px;width:25px;color:var(--muted);margin-bottom:12px}.analytics-empty h3{font-size:14px;margin:0 0 7px}.analytics-empty p{font-size:12px;color:var(--muted);max-width:460px;margin:0;line-height:1.7}.analytics-empty .button{margin-top:17px}.analytics-row-actions{display:flex;gap:6px;flex-wrap:wrap}.analytics-view-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.analytics-view-controls .button[aria-pressed=true]{background:var(--button-purple-light);border-color:var(--button-purple-deep);color:var(--button-purple-deep)}.analytics-metric-picker{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;border:1px solid var(--line);max-height:52dvh;overflow:auto}.analytics-metric-option{display:flex;align-items:flex-start;gap:9px;padding:12px 14px;border-bottom:1px solid var(--line);font-size:12px;line-height:1.5}.analytics-metric-option:nth-child(odd){border-right:1px solid var(--line)}.analytics-metric-option input{width:15px;height:15px;flex:none;margin:2px 0 0;accent-color:var(--button-purple-deep)}.analytics-metric-option strong{display:block;font-weight:550}.analytics-metric-option small{display:block;color:var(--muted);font-size:var(--admin-font-floor);margin-top:4px}.analytics-metric-option[data-supported=false]{background:#fbfafc;color:var(--muted)}.analytics-guide-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.analytics-guide-step{border:1px solid var(--line);background:#fff;padding:21px}.analytics-guide-step small{color:var(--button-purple-deep);font-size:var(--admin-font-floor);font-weight:650}.analytics-guide-step h2{font-size:15px;margin:8px 0 10px}.analytics-guide-step p{font-size:12px;line-height:1.8;color:var(--muted);margin:0 0 14px}.analytics-dictionary-description{min-width:240px;max-width:420px;white-space:normal}.analytics-definition{padding:13px 16px;border-top:1px solid var(--line);font-size:var(--admin-font-floor);color:var(--muted);line-height:1.65}.analytics-import-form .form-grid{padding:0}.analytics-import-form textarea{min-height:180px;font:12px/1.7 ui-monospace,monospace}.analytics-import-preview{padding:18px 0}.analytics-import-file{padding:15px;border:1px dashed var(--line);background:#fbfafc;font-size:12px}.analytics-import-file input{display:block;margin-top:9px;max-width:100%}.analytics-import-step{font-size:var(--admin-font-floor);color:var(--muted);margin:0 0 14px}.analytics-import-errors{max-height:180px;overflow:auto;background:#fff7f7;border:1px solid #e7c4c4;padding:12px 15px;font-size:12px;line-height:1.65}.analytics-import-errors ul{margin:6px 0 0;padding-left:18px}.analytics-board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}.analytics-board .analytics-kpi{border:1px solid var(--line);background:white}.analytics-status{font-size:var(--admin-font-floor);text-transform:uppercase;letter-spacing:.04em;padding:3px 6px;border:1px solid var(--line);display:inline-block}.analytics-chart-data>summary{cursor:pointer;font-size:12px;padding:11px 16px;border-top:1px solid var(--line);color:var(--button-purple-deep)}.analytics-stat-list{margin:0;padding:0;list-style:none}.analytics-stat-list li{display:flex;align-items:center;gap:12px;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--line);font-size:12px}.analytics-stat-list li:last-child{border-bottom:0}.analytics-stat-list strong{font-variant-numeric:tabular-nums;font-weight:600}.analytics-metric-tools{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}.analytics-metric-tools .button{font-size:var(--admin-font-floor);min-height:32px}.analytics-batch-list{margin-top:20px}.analytics-import-meta{display:flex;gap:18px;flex-wrap:wrap;font-size:12px;padding:13px 0}.analytics-import-meta strong{font-variant-numeric:tabular-nums}.analytics-filter-scope{font-size:var(--admin-font-floor);color:var(--muted);margin:0 16px 13px;line-height:1.65}
@media(max-width:1350px){.analytics-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.analytics-kpi:nth-child(2){border-right:0}.analytics-kpi:nth-child(-n+2){border-bottom:1px solid var(--line)}.analytics-board{grid-template-columns:repeat(2,minmax(0,1fr))}.analytics-split{grid-template-columns:minmax(0,1fr)}}
@media(max-width:1100px){.analytics-two{grid-template-columns:minmax(0,1fr)}.analytics-workspace{grid-template-columns:minmax(0,1fr);gap:0;min-height:0}.analytics-navigation{position:static;top:auto;display:block;height:auto;padding:20px 24px 0;background:transparent;border:0;overflow:visible}.analytics-content{padding:24px}.analytics-navigation>h2,.analytics-navigation>.analytics-nav-groups{display:none}.analytics-mobile-navigation{display:block}.analytics-mobile-navigation label{display:block;font-size:var(--admin-font-floor);color:var(--muted);margin-bottom:6px}.analytics-mobile-navigation select{width:100%;min-height:40px;background:white;border:1px solid var(--line);font:inherit;padding:8px 11px}.analytics-chart{height:auto;min-height:360px}.analytics-filter-fields .form-field{min-width:calc(33.333% - 12px)}}
@media(max-width:767px){.analytics-navigation{padding:16px 16px 0}.analytics-content{padding:20px 16px 24px}.analytics-filter-fields{padding:13px;gap:10px}.analytics-filter-fields .form-field{min-width:calc(50% - 10px)}.analytics-periods{padding:10px 12px}.analytics-panel-header{padding:14px;flex-wrap:wrap}.analytics-panel-body{padding:14px}.analytics-guide-grid{grid-template-columns:1fr}.analytics-coverage{flex-wrap:wrap;padding:12px}.analytics-coverage .button{margin-left:29px}.analytics-kpi{padding:14px}.analytics-kpi-value{font-size:24px}.analytics-filter-actions .button,.analytics-periods .button,.analytics-view-controls .button,.analytics-panel-actions .button,.analytics-chart-toolbar .button,.analytics-chart-legend button,.analytics-row-actions .button{min-height:44px}.analytics-chart{height:auto;min-height:360px}.analytics-metric-picker{grid-template-columns:1fr}.analytics-metric-option:nth-child(odd){border-right:0}.analytics-table td,.analytics-table th{padding:11px 13px}.analytics-heading-meta{gap:5px 10px}.analytics-table .analytics-number{font-size:12px}.analytics-board{grid-template-columns:repeat(2,minmax(0,1fr))}.analytics-import-meta{gap:8px 16px}}
@media(max-width:390px){.analytics-kpis,.analytics-board{grid-template-columns:minmax(0,1fr)}.analytics-kpi{border-right:0;border-bottom:1px solid var(--line)}.analytics-kpi:last-child{border-bottom:0}.analytics-filter-fields .form-field{min-width:100%}.analytics-panel-actions{width:100%}.analytics-kpi-value{font-size:26px}.analytics-chart{height:auto;min-height:360px}.analytics-empty{padding:28px 16px}}
@media(prefers-reduced-motion:no-preference){.analytics-nav-group a,.analytics-periods .button,.analytics-view-controls .button{transition:background-color 160ms,border-color 160ms,color 160ms}}
@media(pointer:coarse),(max-width:767px){.analytics-mobile-navigation select,.analytics-filter-fields input,.analytics-filter-fields select,.analytics-import-form select{min-height:44px}.analytics-filter-fields .analytics-filter-check input{min-height:15px}}
@container analytics-content (max-width:1000px){.analytics-kpis,.analytics-board{grid-template-columns:repeat(2,minmax(0,1fr))}.analytics-kpis>.analytics-kpi{border-right:1px solid var(--line);border-bottom:1px solid var(--line)}.analytics-kpis>.analytics-kpi:nth-child(2n),.analytics-kpis>.analytics-kpi:last-child{border-right:0}.analytics-kpis>.analytics-kpi:nth-last-child(2):nth-child(odd),.analytics-kpis>.analytics-kpi:last-child{border-bottom:0}}
@container analytics-content (max-width:480px){.analytics-kpis,.analytics-board{grid-template-columns:minmax(0,1fr)}.analytics-kpis>.analytics-kpi{border-right:0;border-bottom:1px solid var(--line)}.analytics-kpis>.analytics-kpi:last-child{border-bottom:0}}

@media(pointer:coarse){.analytics-nav-group a{height:44px;min-height:44px;max-height:44px}}

/* Compact applied scope and logical indicator families; navigation stays unchanged. */
.analytics-content>.page-heading{margin-bottom:16px;min-height:36px}
.analytics-filters-compact{margin-bottom:10px;position:relative}
.analytics-filter-main{display:flex;align-items:flex-end;gap:8px;padding:10px 12px;min-width:0}
.analytics-filter-main>.form-field{flex:1 1 190px;min-width:140px;max-width:240px;margin:0;font-size:var(--admin-font-floor);line-height:14px;gap:4px}
.analytics-filter-main>.form-field>label{margin:0;font-size:var(--admin-font-floor);line-height:16px}
.analytics-filter-main>.form-field select{min-height:34px;height:34px;padding:6px 25px 6px 9px;font-size:12px;width:100%;min-width:0}
.analytics-filter-main>.form-field:has([name=currency]){flex:0 1 175px;min-width:160px}
.analytics-filter-apply{min-height:34px;flex:none;padding:6px 11px;font-size:12px}
.analytics-filter-detail{position:relative;flex:none;min-width:0}.analytics-date-filter{flex:0 1 224px;min-width:202px}
.analytics-filter-detail>summary{display:flex;align-items:center;gap:6px;min-height:34px;padding:6px 9px;border:1px solid var(--line);background:#fff;font-size:12px;line-height:20px;cursor:pointer;list-style:none;position:relative;white-space:nowrap}
.analytics-filter-detail>summary::-webkit-details-marker,.analytics-currency-details>summary::-webkit-details-marker,.analytics-coverage-compact>summary::-webkit-details-marker,.analytics-review-boundary>summary::-webkit-details-marker{display:none}
.analytics-filter-detail>summary>span:not(.analytics-filter-draft){min-width:0}.analytics-filter-detail>summary>.ui-icon{width:14px;height:14px;flex:none}.analytics-filter-detail>summary>.ui-icon:last-child{margin-left:auto}
.analytics-filter-detail>summary:hover,.analytics-filter-detail[open]>summary{background:#f6f8fa;border-color:var(--line-strong)}
.analytics-filter-detail>summary:focus-visible,.analytics-kpi-selector:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:2px}
.analytics-filter-draft{position:absolute;right:6px;top:-9px;font-size:var(--admin-font-floor);line-height:15px;padding:0 4px;background:#fff;border:1px solid #d9c99d;color:#765716}
.analytics-filter-popover{position:absolute;top:calc(100% + 8px);left:0;width:360px;max-width:calc(100vw - 32px);z-index:30;border:1px solid var(--line-strong);background:#fff;box-shadow:0 8px 24px rgb(36 36 36 / .08);white-space:normal}
.analytics-advanced-filter .analytics-filter-popover{left:auto;right:0;width:460px}
.analytics-filter-popover .analytics-periods{padding:10px;gap:3px}
.analytics-date-fields,.analytics-advanced-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:12px}
.analytics-filter-popover .form-field{min-width:0;margin:0;font-size:var(--admin-font-floor)}
.analytics-filter-popover input,.analytics-filter-popover select{min-width:0;width:100%;min-height:36px;font-size:12px}
.analytics-filter-popover>.analytics-filter-actions{padding:0 12px 12px}.analytics-filter-popover .analytics-filter-actions .button{font-size:12px;min-height:34px}
.analytics-applied-scope{display:flex;align-items:baseline;flex-wrap:wrap;gap:3px 12px;padding:7px 12px;border-top:1px solid var(--line);font-size:var(--admin-font-floor);line-height:16px;color:var(--muted);min-width:0}
.analytics-applied-scope>span{min-width:0;max-width:100%;overflow-wrap:anywhere}.analytics-applied-scope .analytics-scope-label{font-weight:600;color:var(--ink)}.analytics-applied-scope strong{font-weight:500;color:var(--ink)}
.analytics-filters [data-analytics-filter-error]:not([hidden]){margin:0 12px 10px}
.analytics-coverage-line{display:flex;align-items:center;gap:7px;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted);margin:0 0 8px;min-width:0}
.analytics-coverage-line .ui-icon,.analytics-coverage-compact .ui-icon{width:13px;height:13px;flex:none}
.analytics-coverage-compact{margin:0 0 10px;font-size:var(--admin-font-floor);color:var(--muted);min-width:0}
.analytics-coverage-compact>summary{display:flex;align-items:center;gap:8px;flex-wrap:wrap;cursor:pointer;list-style:none;min-height:25px}
.analytics-coverage-compact>summary strong{font-weight:550;color:#6c541d}.analytics-coverage-more{margin-left:auto}
.analytics-coverage-explanation{padding:10px 12px;margin-top:5px;border:1px solid var(--line);background:#fff;line-height:1.6}.analytics-coverage-explanation p{margin:0 0 6px}.analytics-coverage-explanation p:last-child{margin-bottom:0}
.analytics-kpis{margin-bottom:14px}.analytics-kpi{padding:12px 14px;min-width:0}.analytics-kpi[data-chart-active=true]{background:#f4f8fb}
.analytics-kpi-label,.analytics-kpi-selector{font-size:var(--admin-font-floor);line-height:16px;min-height:24px;color:var(--muted)}
.analytics-kpi-selector{display:flex;align-items:flex-start;width:100%;padding:0;border:0;background:transparent;text-align:left;font:inherit;font-size:var(--admin-font-floor);line-height:16px;cursor:pointer}.analytics-kpi-selector:hover{color:var(--ink)}
.analytics-kpi-value{font-size:25px;margin:4px 0 5px;line-height:32px;letter-spacing:-.025em}.analytics-kpi[data-monetary=true] .analytics-kpi-value{font-size:22px}.analytics-kpi a{font-size:var(--admin-font-floor);line-height:16px;margin-top:6px}
.analytics-metric-state{display:inline-block;font-size:var(--admin-font-floor);line-height:15px;color:#725b24;background:#faf7ee;padding:1px 4px;margin:3px 3px 2px 0;max-width:100%;overflow-wrap:anywhere}
.analytics-kpi-change{font-size:var(--admin-font-floor);line-height:var(--leading-micro);flex-wrap:wrap}.analytics-comparison-reason{flex-basis:100%;color:var(--muted)}
.analytics-currency-details>summary{display:block;cursor:pointer;list-style:none;min-width:0}
.analytics-currency-preview{display:flex;flex-direction:column;gap:4px;margin-top:3px;min-width:0}
.analytics-currency-preview-row,.analytics-currency-value{display:grid;grid-template-columns:29px minmax(0,1fr);align-items:baseline;gap:7px;min-width:0;font-size:12px;line-height:19px}
.analytics-currency-preview-row>strong,.analytics-currency-value>strong{font-size:var(--admin-font-floor);color:var(--muted);font-weight:550}
.analytics-currency-preview-row>span,.analytics-currency-value>span{font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap;overflow-x:auto;scrollbar-width:thin;min-width:0}
.analytics-currency-expand{display:flex;align-items:center;gap:5px;font-size:var(--admin-font-floor);line-height:17px;color:var(--button-purple-deep);margin-top:5px}.analytics-currency-expand .ui-icon{height:12px;width:12px}
.analytics-money-family{align-self:start}
.analytics-currency-details{position:relative}
.analytics-currency-details[open] .analytics-currency-preview{display:flex}
.analytics-currency-list{position:absolute;right:0;top:calc(100% + 7px);width:max(100%,270px);max-width:calc(100vw - 32px);max-height:var(--analytics-currency-max-height,420px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;z-index:35;border:1px solid var(--line-strong);background:#fff;box-shadow:0 8px 24px rgb(36 36 36 / .10);margin:0;padding:4px 12px 10px}
.analytics-currency-details[data-currency-placement=above]>.analytics-currency-list{top:auto;bottom:calc(100% + 7px)}
.analytics-currency-row{padding:9px 0;border-bottom:1px solid var(--line);min-width:0}.analytics-currency-row:last-child{border-bottom:0;padding-bottom:0}
.analytics-currency-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:3px}.analytics-currency-actions .button{font-size:var(--admin-font-floor);min-height:25px;padding:2px 6px}.analytics-currency-actions a{margin-top:0}
.analytics-panel{margin-bottom:14px}.analytics-panel-header{padding:12px 15px;align-items:center}.analytics-panel-body{padding:12px 15px}
.analytics-chart-picker{display:flex;align-items:center;gap:8px;min-width:0;font-size:var(--admin-font-floor);color:var(--muted)}.analytics-chart-picker>span{white-space:nowrap}.analytics-chart-picker select{width:auto;max-width:340px;min-width:0;min-height:32px;font-size:12px;padding:5px 28px 5px 9px;background:#fff}
.analytics-chart{min-height:320px}.analytics-chart[data-chart-presentation=period-snapshot]{min-height:0;height:auto}.analytics-chart-status{min-height:240px}.analytics-chart-data>summary{padding:8px 15px;font-size:var(--admin-font-floor)}
.analytics-review-boundary{font-size:var(--admin-font-floor);color:var(--muted);margin:0 0 10px}.analytics-review-boundary>summary{display:flex;align-items:center;gap:7px;min-height:26px;list-style:none;cursor:pointer}.analytics-review-boundary .ui-icon{width:14px;height:14px}.analytics-review-boundary>summary strong{color:var(--ink);font-weight:550}.analytics-review-boundary>p{margin:5px 0 0;padding:10px 12px;background:#fff;border:1px solid var(--line);line-height:1.65}
@container analytics-content (min-width:1040px){.analytics-kpis[data-family-count="5"]{grid-template-columns:repeat(5,minmax(0,1fr))}.analytics-kpis[data-family-count="6"]{grid-template-columns:repeat(6,minmax(0,1fr))}}
@container analytics-content (min-width:740px) and (max-width:1039px){.analytics-kpis[data-family-count="3"],.analytics-kpis[data-family-count="5"],.analytics-kpis[data-family-count="6"]{grid-template-columns:repeat(3,minmax(0,1fr))}.analytics-kpis>.analytics-kpi{border-right:1px solid var(--line)}.analytics-kpis[data-family-count="3"]>.analytics-kpi:nth-child(3n),.analytics-kpis[data-family-count="5"]>.analytics-kpi:nth-child(3n),.analytics-kpis[data-family-count="6"]>.analytics-kpi:nth-child(3n){border-right:0}.analytics-kpis[data-family-count="3"]>.analytics-kpi,.analytics-kpis[data-family-count="6"]>.analytics-kpi:nth-last-child(-n+3),.analytics-kpis[data-family-count="5"]>.analytics-kpi:nth-last-child(-n+2){border-bottom:0}}
@container analytics-content (max-width:850px){.analytics-filter-main{flex-wrap:wrap}.analytics-filter-detail[open]{flex-basis:100%;width:100%}.analytics-filter-popover,.analytics-advanced-filter .analytics-filter-popover{position:static;width:100%;max-width:100%;box-shadow:none;margin-top:7px}}
@media(max-width:767px){.analytics-filter-main{flex-wrap:wrap;padding:10px;gap:10px}.analytics-date-filter{flex-basis:100%;width:100%;min-width:0}.analytics-filter-main>.form-field{flex:1 1 120px;min-width:0;max-width:100%}.analytics-filter-main>.form-field:has([name=currency]){flex:1 1 175px;min-width:160px}.analytics-filter-main select,.analytics-filter-detail>summary,.analytics-filter-apply,.analytics-filter-popover .button{min-height:44px;height:auto}.analytics-filter-main>.form-field select{min-height:44px;height:44px}.analytics-date-fields,.analytics-advanced-fields{gap:10px;padding:11px}.analytics-applied-scope{padding:7px 10px;font-size:var(--admin-font-floor);gap:3px 9px}.analytics-kpi{padding:12px}.analytics-kpi-selector,.analytics-currency-actions .button,.analytics-currency-actions a{min-height:44px;align-items:center}.analytics-currency-preview-row,.analytics-currency-value{font-size:12px}.analytics-chart-picker{width:100%;flex-wrap:wrap;gap:5px}.analytics-chart-picker select{width:100%;max-width:100%;min-height:44px}.analytics-panel-actions{min-width:0;max-width:100%}.analytics-chart[data-chart-presentation=period-snapshot]{min-height:0}}
@media(max-width:390px){.analytics-date-fields,.analytics-advanced-fields{grid-template-columns:minmax(0,1fr)}}
@media(max-width:767px){.analytics-currency-list{position:static;width:100%;max-width:100%;max-height:min(420px,calc(100dvh - 180px));margin-top:7px;box-shadow:none}}
@media(pointer:coarse){.analytics-filter-detail>summary,.analytics-filter-apply,.analytics-kpi-selector,.analytics-currency-actions .button{min-height:44px}}

/* Batch 18: retain the plot at full height and remove duplicated desktop chrome. */
.analytics-main-chart-panel{position:relative}
.analytics-main-chart-panel>.analytics-primary-chart-heading,.analytics-coverage-metadata{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.analytics-heading-chart-picker{min-width:0;max-width:100%}
.analytics-heading-chart-picker select{max-width:280px}
@media(min-width:768px){
 .analytics-content{position:relative;padding-top:20px}
 .analytics-content>.page-heading{margin-bottom:12px}
 .analytics-filter-main{padding-top:8px;padding-bottom:8px}
 .analytics-filter-main>.form-field{position:relative;gap:0}
 .analytics-filter-main>.form-field>label,.analytics-heading-chart-picker>span{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
 .analytics-heading-chart-picker{position:relative;width:auto}
 .analytics-filters-compact{margin-bottom:8px}
 .analytics-applied-scope{padding-top:5px;padding-bottom:5px}
 .analytics-kpis{margin-bottom:10px}
 .analytics-kpi{padding-top:10px;padding-bottom:10px}
 .analytics-main-chart-panel>.analytics-panel-body{padding-top:6px;padding-bottom:10px}
}
@media(max-width:767px){
 .analytics-heading-chart-picker{width:100%;flex-basis:100%}
 .analytics-heading-chart-picker select{max-width:100%;width:100%;min-height:44px}
}
@media(max-width:767px){
 .analytics-workspace button:not(.record-link),.analytics-workspace select,.analytics-workspace summary{min-height:44px!important;box-sizing:border-box}
 .analytics-workspace button:not(.record-link){min-width:44px}
 .analytics-chart-data>summary,.analytics-review-boundary>summary,.analytics-coverage-compact>summary{display:flex;align-items:center}
}



/* One report surface, with boundaries reserved for controls and data relationships. */
.analytics-content>.page-heading{margin-bottom:18px}
.analytics-filters-compact{border:0;background:#fff;margin-bottom:0;padding:16px 20px 0}
.analytics-filter-main{padding:0;gap:10px;flex-wrap:wrap}
.analytics-applied-scope{border:0;padding:9px 0 14px;gap:3px 12px;color:var(--muted)}
.analytics-applied-scope .analytics-scope-label{color:#68717d;font-weight:500}
.analytics-coverage-line:not([hidden]),.analytics-coverage-compact{background:#fff;margin-bottom:0;padding:0 20px 12px}
.analytics-kpis{border:0;margin-bottom:0;padding:0 20px;background:#fff}
.analytics-kpis>.analytics-kpi{padding:16px 18px;border-color:#ebeff2}
.analytics-kpi[data-chart-active=true]{box-shadow:none;background:#f6f8fa}
.analytics-kpi-selector[aria-pressed=true]{color:var(--ink);font-weight:600}
.analytics-kpi-label,.analytics-kpi-selector{font-size:12px;line-height:18px}
.analytics-kpi-value{font-size:26px;line-height:34px;font-weight:600;margin:6px 0}
.analytics-main-chart-panel{border:0;margin-bottom:20px}
.analytics-main-chart-panel>.analytics-panel-body{padding:18px 20px 12px}
.analytics-main-chart-panel .analytics-chart-data{border-color:#ebeff2}
.analytics-main-chart-panel .analytics-chart-data>summary{padding:11px 20px;color:var(--muted)}
@media(max-width:767px){
 .analytics-filters-compact{padding:14px 16px 0}
 .analytics-filter-main{padding:0;gap:10px}
 .analytics-applied-scope{padding:9px 0 12px}
 .analytics-coverage-line:not([hidden]),.analytics-coverage-compact{padding:0 16px 12px}
 .analytics-kpis{padding:0 16px}
 .analytics-kpis>.analytics-kpi{padding:14px 12px}
 .analytics-main-chart-panel>.analytics-panel-body{padding:14px 16px 12px}
 .analytics-main-chart-panel .analytics-chart-data>summary{padding:11px 16px}
}
/* Primary chart/history views share the applied data scope, not the visual zoom. */
.analytics-chart-view-controls{display:inline-flex;flex:none;align-items:stretch;gap:0;border:1px solid var(--line);background:#fff;min-width:0}
.analytics-chart-view-controls>.button{border:0;box-shadow:none;min-height:32px;padding:6px 10px;font-size:12px;white-space:nowrap}
.analytics-chart-view-controls>.button+.button{border-left:1px solid var(--line);margin-left:0}
.analytics-chart-view-controls>.button[aria-pressed=true]{background:#eef2f5;color:var(--ink);font-weight:600}
.analytics-chart-view-controls>.button:focus-visible{position:relative;z-index:1;outline:2px solid var(--button-purple-deep);outline-offset:2px}
.analytics-history-panel{background:#fff;min-width:0}
.analytics-history-scope{padding:13px 20px 11px;margin:0;color:var(--muted);font-size:var(--admin-font-floor);line-height:18px}
.analytics-history-scope>span{display:inline-block;margin-left:8px;white-space:nowrap}
.analytics-history-scope>[data-history-comparison]{display:block;margin:4px 0 0;white-space:normal}
.analytics-history-scroll{max-height:480px;max-height:min(60dvh,480px);overflow:auto;overscroll-behavior-inline:contain;scrollbar-width:thin}
.analytics-history-table{width:100%;min-width:0}
.analytics-history-table thead th{position:sticky;top:0;z-index:1;background:#f6f8fa}
.analytics-history-table tbody th{font-size:12px;font-weight:500;text-align:left;white-space:nowrap;color:var(--ink);padding:11px 16px;border-bottom:1px solid var(--line)}
.analytics-history-table td{vertical-align:top}
.analytics-history-cell{display:flex;align-items:baseline;justify-content:flex-end;gap:10px;min-height:24px;white-space:nowrap}
.analytics-history-cell>span{font-variant-numeric:tabular-nums}
.analytics-history-drill{display:inline-flex;align-items:center;gap:3px;font-size:var(--admin-font-floor);min-height:24px;flex:none}
.analytics-history-drill .ui-icon{width:12px;height:12px}
.analytics-history-currency{font-size:var(--admin-font-floor);color:var(--muted);font-weight:500}
.analytics-history-table [data-value-status=not_collected]{color:var(--muted)}
@media(prefers-reduced-motion:no-preference){.analytics-chart-view-controls>.button{transition:background-color 160ms,color 160ms}}
@media(max-width:767px),(pointer:coarse){.analytics-chart-view-controls>.button,.analytics-history-drill{min-height:44px}.analytics-history-drill{padding:0 3px}.analytics-history-cell{align-items:center}}
@media(max-width:767px){.analytics-chart-view-controls{max-width:100%}.analytics-chart-view-controls>.button{flex:1 1 auto}.analytics-history-scope{padding:12px 16px}.analytics-history-table tbody th{padding:11px 13px;white-space:normal}.analytics-history-cell{gap:8px}.analytics-history-scroll{max-height:60dvh}}
/* Indicator candidates and the chosen order stay independent while searching. */
.analytics-indicator-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,.9fr);gap:20px;align-items:start;min-width:0}
.analytics-indicator-layout h3{margin:0 0 10px;font-size:12px;line-height:18px;font-weight:600;color:var(--ink)}
.analytics-indicator-candidates,.analytics-indicator-preview{min-width:0}
.analytics-indicator-candidates .analytics-metric-search{margin-bottom:7px}
.analytics-candidate-count{font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);margin:0 0 8px}
.analytics-indicator-candidates .analytics-metric-picker{display:block;max-height:380px;max-height:min(52dvh,380px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
.analytics-indicator-candidates .analytics-metric-option{padding:0;border:0;border-bottom:1px solid var(--line)}
.analytics-indicator-candidates .analytics-metric-option:last-child{border-bottom:0}
.analytics-indicator-candidates .analytics-metric-option:nth-child(odd){border-right:0}
.analytics-indicator-candidates .analytics-metric-option>label{padding:11px 12px;width:100%;min-height:44px;cursor:pointer}
.analytics-indicator-candidates .analytics-metric-option[data-selected=true]{background:#f5f7f9}
.analytics-indicator-candidates .analytics-metric-option:focus-within{outline:2px solid var(--button-purple-deep);outline-offset:-2px}
.analytics-indicator-candidates .analytics-metric-option small{line-height:17px}
.analytics-indicator-preview{border:1px solid var(--line);background:#fbfafc}
.analytics-indicator-preview-heading{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:11px 12px;border-bottom:1px solid var(--line)}
.analytics-indicator-preview-heading h3{margin:0}
.analytics-metric-reset-actions{display:flex;align-items:center;flex-wrap:wrap;gap:5px}
.analytics-metric-reset-actions>.button{font-size:var(--admin-font-floor);min-height:30px;padding:5px 7px}
.analytics-chosen-list{list-style:none;padding:0;margin:0;min-height:80px;max-height:400px;max-height:min(55dvh,400px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;background:#fff}
.analytics-chosen-list>li{display:grid;grid-template-columns:20px minmax(0,1fr);align-items:start;gap:5px 8px;padding:11px 12px;border-bottom:1px solid var(--line)}
.analytics-chosen-list>li:last-child{border-bottom:0}
.analytics-chosen-index{font-size:var(--admin-font-floor);line-height:20px;font-variant-numeric:tabular-nums;color:var(--muted)}
.analytics-chosen-identity{min-width:0}
.analytics-chosen-identity strong{display:block;font-size:12px;line-height:20px;font-weight:550;overflow-wrap:anywhere}
.analytics-chosen-identity small{display:block;font-size:var(--admin-font-floor);line-height:16px;color:var(--muted)}
.analytics-chosen-list .analytics-metric-order{grid-column:2;flex-wrap:wrap;gap:5px}
.analytics-chosen-list .analytics-metric-order .button{font-size:var(--admin-font-floor);min-height:28px;padding:4px 7px}
.analytics-picker-guidance{border-top:1px solid var(--line);padding:10px 12px;margin:0;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.analytics-picker-empty{padding:13px 0 0;margin:0;font-size:12px;line-height:19px;color:var(--muted)}
.analytics-indicator-config .analytics-metric-tools{margin:16px 0 0}
.analytics-indicator-config [data-analytics-config-error]:not(:empty){margin-top:10px;font-size:12px;color:#9d3232}
@media(max-width:850px){.analytics-indicator-layout{grid-template-columns:minmax(0,1fr);gap:16px}.analytics-indicator-preview{grid-row:1}.analytics-chosen-list{max-height:240px}.analytics-indicator-candidates .analytics-metric-picker{max-height:300px}}
@media(max-width:767px),(pointer:coarse){.analytics-metric-reset-actions>.button,.analytics-chosen-list .analytics-metric-order .button,.analytics-indicator-config .analytics-metric-tools>.button{min-height:44px}.analytics-chosen-list .analytics-metric-order .button{padding:7px 10px}.analytics-indicator-candidates .analytics-metric-option input{margin-top:3px}}
/* Reported observations are source records, never person-level visit histories. */
.analytics-observation-scope{margin:0;padding:12px 16px 5px;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.analytics-observation-boundary{padding:0 16px 10px;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.analytics-observation-boundary>summary{display:flex;align-items:center;gap:6px;cursor:pointer;list-style:none;min-height:28px;width:max-content;max-width:100%}
.analytics-observation-boundary>summary::-webkit-details-marker{display:none}
.analytics-observation-boundary>summary>.ui-icon{width:13px;height:13px;flex:none}
.analytics-observation-boundary>p{margin:5px 0 0;padding:10px 12px;border:1px solid var(--line);background:#fbfafc;max-width:800px}
.analytics-observation-table{width:100%;table-layout:fixed}
.analytics-observation-table th:first-child{width:35%}
.analytics-observation-table .analytics-observation-segment-column{width:29%}
.analytics-observation-table .analytics-observation-source-column{width:25%}
.analytics-observation-table th:last-child{width:11%}
.analytics-observation-table td{vertical-align:top;white-space:normal;overflow-wrap:anywhere;font-size:12px;line-height:19px}
.analytics-observation-metric{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}
.analytics-observation-metric>strong{font-size:12px;font-weight:550;line-height:19px}
.analytics-observation-metric>[data-observation-value]{font-size:14px;line-height:20px;font-weight:600;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.analytics-observation-metric>[data-value-status=not_collected]{font-size:var(--admin-font-floor);color:var(--muted);font-weight:400}
.analytics-observation-period{font-size:var(--admin-font-floor);color:var(--muted);line-height:18px;margin-top:3px}
.analytics-observation-source-column small{display:block;font-size:var(--admin-font-floor);color:var(--muted);line-height:18px;margin-top:3px}
.analytics-observation-action{text-align:right}
.analytics-observation-action .button{position:relative;min-height:32px;max-width:100%;padding:5px 8px;white-space:nowrap;font-size:var(--admin-font-floor)}
.analytics-observation-action .button>.ui-icon{height:14px;width:14px}
.analytics-observation-mobile-scope{display:none}
.analytics-observation-detail-note{padding:10px 12px;margin:0 0 16px;border:1px solid var(--line);background:#fbfafc;font-size:12px;line-height:20px;color:var(--muted)}
.analytics-observation-properties dd{overflow-wrap:anywhere}
@media(max-width:767px){
 .analytics-observation-table{min-width:0;table-layout:fixed}
 .analytics-observation-table .analytics-observation-segment-column,.analytics-observation-table .analytics-observation-source-column{display:none}
 .analytics-observation-table th:first-child{width:auto}
 .analytics-observation-table th:last-child{width:58px}
 .analytics-observation-table th,.analytics-observation-table td{padding:11px 10px}
 .analytics-observation-table td.analytics-observation-action{padding:8px 7px}
 .analytics-observation-action .button{min-width:44px;min-height:44px;padding:10px}
 .analytics-observation-action .button>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
 .analytics-observation-mobile-scope{display:block;font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);margin-top:4px}
 .analytics-observation-boundary>summary{min-height:44px}
}
@media(pointer:coarse){.analytics-observation-boundary>summary,.analytics-observation-action .button{min-height:44px}}
/* Channel rows use only explicitly reported source/channel values. */
.analytics-traffic-caption{margin:0;padding:10px 15px 12px;color:var(--muted);font-size:var(--admin-font-floor);line-height:18px}
[data-analytics-traffic-count]{font-size:var(--admin-font-floor);line-height:18px;color:var(--muted);white-space:nowrap}
.analytics-traffic-scroll{position:relative;max-width:100%;overflow:auto}
.analytics-traffic-table{width:100%;min-width:640px;table-layout:fixed}
.analytics-traffic-table th:first-child{width:180px}
.analytics-traffic-table th:last-child{width:92px}
.analytics-traffic-table th,.analytics-traffic-table td{vertical-align:top;white-space:normal;overflow-wrap:anywhere}
.analytics-traffic-table tbody>tr[data-expanded=true]>th,.analytics-traffic-table tbody>tr[data-expanded=true]>td{background:#f6f8fa}
.analytics-traffic-table tbody th{font-size:12px;line-height:19px;font-weight:400;text-align:left;padding:11px 14px;border-bottom:1px solid var(--line)}
.analytics-traffic-channel-name{display:block;font-size:12px;line-height:20px;font-weight:550;overflow-wrap:anywhere}
.analytics-traffic-table tbody th>small{display:block;font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);margin-top:3px;overflow-wrap:anywhere}
.analytics-traffic-table .analytics-number{font-size:12px;line-height:20px;white-space:nowrap;font-variant-numeric:tabular-nums;overflow-x:auto}
.analytics-traffic-table [data-value-status=not_collected]{font-size:var(--admin-font-floor);color:var(--muted)}
.analytics-traffic-row-action{text-align:right}
.analytics-traffic-row-action>.button{min-height:32px;padding:5px 8px;font-size:var(--admin-font-floor)}
.analytics-traffic-mobile-values{display:none}
.analytics-traffic-table tr.analytics-traffic-expanded>td{padding:0;background:#fff}
.analytics-traffic-trend{padding:14px 15px 12px;border-bottom:1px solid var(--line);background:#fff;min-width:0}
.analytics-traffic-trend-heading{display:flex;justify-content:space-between;align-items:end;gap:10px;min-width:0}
.analytics-traffic-trend-heading>label{display:flex;align-items:center;gap:8px;min-width:0;flex:1;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.analytics-traffic-trend-heading select{min-width:0;max-width:320px;min-height:34px;font-size:12px;padding:6px 28px 6px 9px}
.analytics-traffic-trend-heading>.button{flex:none;font-size:var(--admin-font-floor);min-height:34px}
.analytics-traffic-provenance{margin:10px 0 4px;font-size:var(--admin-font-floor);line-height:18px;color:var(--ink);overflow-wrap:anywhere}
.analytics-traffic-hint{margin:0 0 9px;font-size:var(--admin-font-floor);line-height:17px;color:var(--muted)}
.analytics-traffic-loading{display:flex;align-items:center;gap:12px;min-height:100px;font-size:12px;color:var(--muted)}
.analytics-traffic-chart{height:auto;min-height:320px;max-width:100%}
.analytics-traffic-chart[data-chart-presentation=period-snapshot]{min-height:0}
.analytics-traffic-scope-state{font-size:var(--admin-font-floor);line-height:18px;color:#725b24;margin:5px 0}
.analytics-traffic-unavailable{font-size:12px;line-height:20px;color:var(--muted);padding:16px 0;margin:0}
.analytics-traffic-period-value{display:flex;align-items:baseline;gap:8px 14px;flex-wrap:wrap;padding:15px 0;font-size:12px}
.analytics-traffic-period-value>strong{font-size:20px;line-height:28px;font-weight:600;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.analytics-traffic-period-value>p{margin:0;flex-basis:100%;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.analytics-traffic-trend .analytics-chart-data>summary{padding-left:0;padding-right:0}
@media(max-width:767px){
 .analytics-traffic-table{min-width:0}
 .analytics-traffic-table th:first-child{width:auto}.analytics-traffic-table th:last-child{width:84px}
 .analytics-traffic-table .analytics-traffic-metric-column{display:none}
 .analytics-traffic-table th,.analytics-traffic-table td{padding:11px 10px}
 .analytics-traffic-table tr.analytics-traffic-expanded>td{padding:0}
 .analytics-traffic-mobile-values{display:flex;flex-wrap:wrap;gap:3px 10px;margin-top:6px;font-size:var(--admin-font-floor);line-height:17px;color:var(--muted)}
 .analytics-traffic-mobile-values strong{font-weight:500;font-variant-numeric:tabular-nums;color:var(--ink)}
 .analytics-traffic-row-action>.button{min-height:44px;min-width:44px;padding:9px 7px}
 .analytics-traffic-trend{padding:12px 10px}
 .analytics-traffic-trend-heading{align-items:start;flex-wrap:wrap}
 .analytics-traffic-trend-heading>label{flex-basis:100%;flex-wrap:wrap;gap:5px}
 .analytics-traffic-trend-heading select{width:100%;max-width:100%;min-height:44px}
 .analytics-traffic-trend-heading>.button{min-height:44px}
 .analytics-traffic-trend .analytics-chart-data>summary{min-height:44px;display:flex;align-items:center}
 .analytics-traffic-trend .button{min-height:44px}
}
@media(pointer:coarse){.analytics-traffic-row-action>.button,.analytics-traffic-trend-heading select,.analytics-traffic-trend .button{min-height:44px}}

/* Local metric lookup keeps the loaded registry and business scope separate. */
.analytics-definition-link{display:inline-flex;align-items:center;gap:5px;min-height:32px;padding:4px 2px;font-size:12px;line-height:20px;color:var(--muted);text-decoration:none;white-space:nowrap}
.analytics-definition-link:hover{color:var(--button-purple-deep)}.analytics-definition-link>svg{width:16px;height:16px;flex:none}
.analytics-definition-link:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:2px}
.analytics-dictionary-search{padding:16px 18px 10px;margin:0;max-width:680px}
.analytics-dictionary-search>label{display:block;font-size:12px;font-weight:550;margin-bottom:6px}
.analytics-dictionary-search>div{display:flex;gap:7px;align-items:center;min-width:0}
.analytics-dictionary-search input{min-width:0;flex:1;min-height:36px;border:1px solid var(--line);background:#fff;padding:7px 10px;font:inherit;font-size:13px;border-radius:0}
.analytics-dictionary-search input:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:1px}
.analytics-dictionary-search .button{flex:none;min-height:36px}.analytics-dictionary-search [hidden]{display:none!important}
.analytics-dictionary-search>p{margin:6px 0 0;color:var(--muted);font-size:var(--admin-font-floor);line-height:18px}
.analytics-dictionary-count{margin:0;padding:0 18px 12px;color:var(--muted);font-size:var(--admin-font-floor);line-height:18px}
.analytics-dictionary-table{min-width:740px}.analytics-dictionary-table tbody th{background:transparent;white-space:normal;min-width:180px;max-width:240px;font-size:12px;font-weight:400;padding:12px 16px;border-bottom:1px solid var(--line);vertical-align:top}
.analytics-dictionary-table tbody th strong{font-weight:600}.analytics-dictionary-table tbody th .cell-sub{font-size:var(--admin-font-floor);font-weight:400;overflow-wrap:anywhere}
.analytics-dictionary-table td{vertical-align:top}.analytics-dictionary-table tr[data-definition-current=true]{background:var(--button-purple-light)}
.analytics-dictionary-table tr:focus{outline:2px solid var(--button-purple-deep);outline-offset:-2px}
.analytics-dictionary-table mark{color:inherit;background:var(--button-purple-light);padding:0 1px;border-bottom:1px solid var(--button-purple-deep);border-radius:0}
.analytics-dictionary-match{margin-top:7px;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.analytics-dictionary-empty{min-height:150px;border-top:1px solid var(--line)}
@media(max-width:767px){.analytics-definition-link{min-height:44px}.analytics-dictionary-search{padding:14px 13px 10px}.analytics-dictionary-search input,.analytics-dictionary-search .button{min-height:44px}.analytics-dictionary-count{padding-left:13px;padding-right:13px}.analytics-dictionary-table tbody th{padding:11px 13px}}
@media(max-width:767px){
 .analytics-dictionary-table{display:block;min-width:0;width:100%}
 .analytics-dictionary-table thead{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
 .analytics-dictionary-table tbody{display:block;min-width:0}
 .analytics-dictionary-table tbody tr{display:block;min-width:0;padding:15px 13px;border-bottom:1px solid var(--line)}
 .analytics-dictionary-table tbody tr:last-child{border-bottom:0}
 .analytics-dictionary-table tbody th{display:block;min-width:0;max-width:none;width:100%;padding:0;border:0;font-size:13px;line-height:20px}
 .analytics-dictionary-table .analytics-dictionary-description{display:block;min-width:0;max-width:none;padding:7px 0 10px;border:0;white-space:normal;overflow-wrap:anywhere}
 .analytics-dictionary-table td[data-label]{display:grid;grid-template-columns:84px minmax(0,1fr);gap:10px;min-width:0;padding:3px 0;border:0;white-space:normal;overflow-wrap:anywhere;font-size:var(--admin-font-floor);line-height:18px}
 .analytics-dictionary-table td[data-label]::before{content:attr(data-label);color:var(--muted);font-weight:500}
}
@media(pointer:coarse){.analytics-definition-link,.analytics-dictionary-search input,.analytics-dictionary-search .button{min-height:44px}}

/* Shop performance puts the metric choices and the selected view on the same surface. */
.analytics-content[data-analytics-page-view=shop]{--shop-inset:clamp(18px,2.35cqi,30px)}
.analytics-shop-performance{--shop-plot-height:clamp(310px,33vw,398px);background:var(--surface);min-width:0;margin:0 0 24px}
.analytics-content[data-analytics-page-view=shop]>.page-heading h1{font-size:clamp(23px,2.6vw,30px);font-weight:650;line-height:1.2;letter-spacing:-.035em}
.analytics-content[data-analytics-page-view=shop]>.analytics-filters-compact{padding-inline:var(--shop-inset);margin-bottom:14px}
.analytics-shop-data-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-inline:var(--shop-inset)}
.analytics-shop-data-nav a{display:flex;align-items:center;justify-content:center;min-height:44px;text-decoration:none;font-size:15px;font-weight:500;color:var(--muted);border-bottom:2px solid var(--line)}
.analytics-shop-data-nav a[aria-current=page]{border-color:var(--button-purple-deep);color:var(--button-purple-deep);font-weight:650}
.analytics-shop-data-nav a:hover,.analytics-shop-data-nav a:focus-visible{background:var(--surface-soft,#f5f6f7);color:var(--ink)}
.analytics-shop-performance>.analytics-panel{margin:0;border:0}
.analytics-shop-product-list{min-width:0}
.analytics-shop-product-list table{width:100%;min-width:0;table-layout:fixed}
.analytics-shop-product-list th,.analytics-shop-product-list td{overflow-wrap:anywhere;white-space:normal}
.analytics-shop-product-list th[scope=row]{font-weight:600;text-align:start;background:transparent}
.shop-event-label::before{content:'';display:inline-block;width:6px;height:6px;background:var(--muted);margin-inline-end:8px;vertical-align:middle}
.shop-event-label[data-event=product_views]::before{background:#1675ae}
.shop-event-label[data-event=cart_additions]::before{background:#258065}
.shop-event-label[data-event=quote_requests]::before{background:#916510}
.shop-event-action{text-align:end}
.analytics-shop-product-list .shop-event-action .button{border:0;background:transparent;color:var(--button-purple-deep);padding-inline:4px;box-shadow:none;white-space:nowrap}
.analytics-shop-product-list .shop-event-action .button:hover{text-decoration:underline}
@container (max-width:520px){
 .analytics-shop-product-list table,.analytics-shop-product-list tbody{display:block}
 .analytics-shop-product-list thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
 .analytics-shop-product-list tr{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;padding:8px 12px;border-bottom:1px solid var(--line)}
 .analytics-shop-product-list tr>th,.analytics-shop-product-list tr>td{display:block;padding:2px 4px;border:0}
 .analytics-shop-product-list .shop-event-label{grid-row:2;grid-column:1;font-size:12px}
 .analytics-shop-product-list .analytics-number{grid-row:1;grid-column:2;font-weight:600;text-align:end}
 .analytics-shop-product-list .shop-event-action{grid-row:2;grid-column:2}
}
.analytics-shop-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;padding:19px var(--shop-inset) 14px;min-width:0}
.analytics-shop-toolbar h2{margin:0;font-size:17px;font-weight:650;line-height:24px;letter-spacing:-.02em}
.analytics-shop-chart-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;min-width:0;max-width:100%}
.analytics-shop-chart-actions .analytics-chart-picker{justify-content:flex-start;gap:8px}
.analytics-shop-chart-actions .analytics-chart-picker select{min-height:34px;margin:0;color:var(--ink)}
.analytics-shop-chart-actions .analytics-chart-view-controls{border-color:transparent;background:#f0f3f5;padding:2px}
.analytics-shop-chart-actions .analytics-chart-view-controls>.button{color:var(--muted);min-height:30px;background:transparent}
.analytics-shop-chart-actions .analytics-chart-view-controls>.button+.button{border:0}
.analytics-shop-chart-actions .analytics-chart-view-controls>.button>.ui-icon{display:none}
.analytics-shop-chart-actions .analytics-chart-view-controls>.button[aria-pressed=true]{background:#fff;color:var(--button-purple-deep)}
.analytics-shop-performance .analytics-kpis{padding-inline:var(--shop-inset);margin:0}
.analytics-shop-performance .analytics-kpis>.analytics-kpi{background:#f6f8fa;border-color:#e7edf1;padding:14px clamp(12px,1.55cqi,20px) 15px}
.analytics-shop-performance .analytics-kpis>.analytics-kpi[data-chart-active=true]{background:#eaf4fb}
.analytics-shop-performance .analytics-kpi-label,.analytics-shop-performance .analytics-kpi-selector{color:#495968;font-size:12px;font-weight:500;line-height:18px}
.analytics-shop-performance .analytics-kpi-selector:hover,.analytics-shop-performance .analytics-kpi-selector[aria-pressed=true]{color:var(--button-purple-deep)}
.analytics-shop-performance .analytics-kpi-selector[aria-pressed=true]{font-weight:650}
.analytics-shop-performance .analytics-kpi-value{margin:4px 0;font-size:clamp(24px,3.1cqi,33px);font-weight:650;line-height:1.16;letter-spacing:-.04em;overflow:visible;white-space:normal;overflow-wrap:anywhere}
.analytics-shop-performance .analytics-kpi a{margin-top:7px;line-height:17px;font-size:var(--admin-font-floor)}
.analytics-shop-performance .analytics-kpi .analytics-kpi-change{margin-top:5px;font-variant-numeric:tabular-nums}
.analytics-shop-performance .analytics-main-chart-panel{margin:0}
.analytics-shop-performance .analytics-main-chart-panel>.analytics-panel-body{padding:12px var(--shop-inset) 10px}
.analytics-shop-performance .analytics-main-chart-panel .analytics-chart-data>summary{padding:12px var(--shop-inset)}
.analytics-shop-performance .analytics-chart-status{min-height:var(--shop-plot-height)}
@container analytics-content (min-width:740px){
 .analytics-shop-performance .analytics-kpis[data-family-count="4"]{grid-template-columns:repeat(4,minmax(0,1fr))}
 .analytics-shop-performance .analytics-kpis[data-family-count="4"]>.analytics-kpi{border-bottom:0;border-inline-end:1px solid #e7edf1}
 .analytics-shop-performance .analytics-kpis[data-family-count="4"]>.analytics-kpi:last-child{border-inline-end:0}
}
@container analytics-content (min-width:345px) and (max-width:480px){
 .analytics-shop-performance .analytics-kpis[data-family-count="4"]{grid-template-columns:repeat(2,minmax(0,1fr))}
 .analytics-shop-performance .analytics-kpis[data-family-count="4"]>.analytics-kpi:nth-child(odd){border-inline-end:1px solid #e7edf1}
 .analytics-shop-performance .analytics-kpis[data-family-count="4"]>.analytics-kpi:nth-last-child(-n+2){border-bottom:0}
}
@media(max-width:767px){
 .analytics-content[data-analytics-page-view=shop]{--shop-inset:13px}
 .analytics-shop-performance{--shop-plot-height:286px}
 .analytics-shop-toolbar{padding-block:14px 12px;gap:9px}
 .analytics-shop-chart-actions{width:100%;gap:7px}
 .analytics-shop-chart-actions .analytics-chart-picker{flex-wrap:nowrap;min-width:0;flex:1 1 160px}
 .analytics-shop-chart-actions .analytics-chart-picker>span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 .analytics-shop-chart-actions .analytics-chart-picker select,.analytics-shop-chart-actions .analytics-chart-view-controls>.button{min-height:44px}
 .analytics-shop-performance .analytics-kpis>.analytics-kpi{padding:10px 12px 13px}
 .analytics-shop-performance .analytics-kpi-selector{min-height:44px;align-items:center}
}
@media(pointer:coarse){.analytics-shop-chart-actions .analytics-chart-picker select,.analytics-shop-chart-actions .analytics-chart-view-controls>.button{min-height:44px}}

/* Data Map matches the authorized comparison dashboard within the GYUTRON shell. */
.analytics-workspace:has(>.analytics-content[data-analytics-page-view=map]){background:#f3f3f3}
.analytics-content[data-analytics-page-view=map]{
 --map-accent:var(--workspace-action,var(--button-purple-deep));--map-wash:#f1eaff;--map-text:#242c34;--map-muted:#586573;--map-line:#dfe4e9;--map-panel:#fff;
 --map-gutter:clamp(15px,1.55cqi,24px);
 color:var(--map-text)
}
.analytics-content[data-analytics-page-view=map]>.page-heading{margin-bottom:20px}
.analytics-content[data-analytics-page-view=map]>.page-heading .page-title-block{display:block}
.analytics-content[data-analytics-page-view=map]>.page-heading h1{font-size:24px;font-weight:650;line-height:31px;letter-spacing:-.025em;color:#151515}
.analytics-content[data-analytics-page-view=map]>.page-heading .page-title-icon{display:none}
.analytics-map-notice{
 display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;min-height:39px;margin:0 0 19px;padding:4px 10px;
 border:1px solid #d9e4eb;background:#f0f6fa;color:#344b5d;font-size:12px;line-height:18px
}
.analytics-map-notice>.ui-icon{width:15px;height:15px;flex:none;color:#1474be}
.analytics-map-notice .analytics-definition-link{color:#5c20cb}
.analytics-map-toolbar{
 position:sticky;top:56px;z-index:22;min-width:0;min-height:64px;margin:0 0 22px;padding:0;
 border:0;background:var(--map-panel);border-radius:var(--radius-md)!important
}
.analytics-map-toolbar-inner{display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-height:64px;padding:12px var(--map-gutter);min-width:0}


.analytics-map-view-switch{display:inline-flex;align-items:stretch;flex-wrap:wrap;gap:0;max-width:100%;min-width:0}
.analytics-map-view-switch>.button{
 display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:32px;padding:5px 7px;
 margin:0;border:1px solid var(--map-line);background:#fff;box-shadow:none;color:var(--map-text);font-size:12px;line-height:20px;
 font-weight:450;white-space:nowrap
}
.analytics-map-view-switch>.button+.button{margin-inline-start:-1px}
.analytics-map-view-switch>.button[aria-pressed=true]{
 position:relative;z-index:1;background:var(--map-wash);border-color:var(--map-accent);color:#4e15b7
}
.analytics-map-view-switch>.button:hover{background:#f7f2ff}



.analytics-map-view-switch>.button .ui-icon,.analytics-map-download .ui-icon{height:13px;width:13px}
.analytics-map-toolbar [data-analytics-action=map-peer]{
 position:relative;min-height:32px;margin:0;padding:5px 36px 5px 0;background:transparent;border:0;box-shadow:none;
 color:var(--map-muted);font-size:12px;line-height:20px;font-weight:450;white-space:nowrap
}
.analytics-map-toolbar [data-analytics-action=map-peer]::before,.analytics-map-toolbar [data-analytics-action=map-peer]::after{
 position:absolute;top:50%;transform:translateY(-50%);content:'';border-radius:0!important
}
.analytics-map-toolbar [data-analytics-action=map-peer]::after{inset-inline-end:2px;width:31px;height:16px;background:#bfc8d2}
.analytics-map-toolbar [data-analytics-action=map-peer]::before{inset-inline-end:18px;z-index:1;width:12px;height:12px;background:#fff}
.analytics-map-toolbar [data-analytics-action=map-peer][aria-checked=true]::after{background:#874ef2}
.analytics-map-toolbar [data-analytics-action=map-peer][aria-checked=true]::before{inset-inline-end:4px}
.analytics-map-scope{display:flex;align-items:center;gap:7px;min-width:0;max-width:100%;font-size:12px;color:var(--map-muted)}
.analytics-map-scope>.form-field{min-width:0;margin:0}
.analytics-map-scope>.form-field label{margin:0}
.analytics-map-scope select{
 max-width:100%;min-width:0;min-height:32px;padding:5px 9px;background:#fff;border:1px solid var(--map-line);
 color:var(--map-text);font-size:12px;line-height:20px;text-overflow:ellipsis
}
.analytics-map-scope>summary{
 display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:32px;min-width:134px;max-width:185px;padding:5px 7px;
 border:1px solid var(--map-line);background:#fff;color:var(--map-text);line-height:20px;list-style:none;cursor:pointer
}
.analytics-map-scope>summary::-webkit-details-marker{display:none}
.analytics-map-scope>summary>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.analytics-map-scope>summary .ui-icon{width:12px;height:12px;flex:none}
.analytics-map-scope[open]>summary,.analytics-map-scope>summary:hover{border-color:#a27fe4;background:#f9f6ff}
.analytics-map-scope-popover{
 position:absolute;z-index:5;inset-inline-end:var(--map-gutter);top:calc(100% + 6px);width:min(355px,calc(100vw - 32px));
 background:#fff;border:1px solid var(--map-line);border-radius:var(--radius-md)!important;padding:13px;box-shadow:0 4px 18px rgb(36 36 36 / .09)
}
.analytics-map-scope-popover .form-field{min-width:0;margin:0 0 9px}
.analytics-map-scope-popover .form-field select{width:100%}
.analytics-map-download{margin-inline-start:auto;min-width:0}
.analytics-map-download:is(.button,a),.analytics-map-download .button{
 border:0;background:transparent;box-shadow:none;color:#5416c7;padding:5px 2px;min-height:32px;font-size:var(--admin-font-floor);white-space:nowrap
}
.analytics-map-toolbar .analytics-applied-scope{padding:0 var(--map-gutter) 9px;font-size:var(--admin-font-floor);line-height:16px;color:var(--map-muted)}
.analytics-map-toolbar .analytics-applied-scope .analytics-scope-label{color:var(--map-muted)}
.analytics-map-toolbar .analytics-map-scope-popover .analytics-applied-scope{padding:6px 0 0;margin-top:4px}
.analytics-map-toolbar .analytics-filter-apply,.analytics-map-scope-popover .button-primary{background:var(--map-accent);border-color:var(--map-accent);color:#fff}
.analytics-map-toolbar div[data-analytics-filter-error]:not([hidden]){margin:0 var(--map-gutter) 9px}
.analytics-content[data-analytics-page-view=map] :is(.analytics-map-toolbar,.analytics-map-board,.analytics-indicator-config) :is(button,a,summary,select,input):focus-visible{
 outline:2px solid var(--map-accent);outline-offset:2px
}
.analytics-content[data-analytics-page-view=map]>.analytics-coverage-compact{
 padding-inline:var(--map-gutter);padding-block:6px;margin:0 0 16px;background:#fcf8ef;border:1px solid #e8deca
}
.analytics-map-overview{margin:0 0 15px;min-width:0}
.analytics-map-overview h2,.analytics-map-board>header h2{margin:0;color:#161616;font-size:18px;line-height:25px;font-weight:580;letter-spacing:-.015em}
.analytics-map-overview h2{margin-bottom:13px}
.analytics-map-groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:19px;min-width:0}
.analytics-map-group{
 display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;min-width:0;background:var(--map-panel);
 border-radius:var(--radius-md)!important
}
.analytics-map-metric{min-width:0;min-height:143px;padding:13px 16px 8px}
.analytics-map-group>.analytics-map-metric:not(.analytics-map-metric-leading)+.analytics-map-metric:not(.analytics-map-metric-leading){border-inline-start:1px solid #f0f0f0}
.analytics-map-metric-leading{
 grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:12px;min-height:130px;padding-block:13px 7px
}
.analytics-map-metric-data,.analytics-map-metric-plot,.analytics-map-sparkline{min-width:0}
.analytics-map-metric-label{
 display:flex;align-items:center;gap:4px;min-width:0;margin:0 0 5px;padding:0;border:0;background:transparent;
 color:#282828;font-size:14px;line-height:19px;font-weight:520;text-align:start;overflow-wrap:anywhere
}
.analytics-map-metric-label:is(a,button):hover{color:var(--map-accent)}
.analytics-map-metric-label .ui-icon{height:13px;width:13px;flex:none}
.analytics-map-metric-number{
 color:#111;font-family:var(--font-ui,Arial,"Microsoft YaHei",sans-serif);font-size:clamp(22px,2.95cqi,30px);line-height:1.16;
 font-weight:650;font-variant-numeric:tabular-nums lining-nums;letter-spacing:-.02em;overflow-wrap:anywhere
}
.analytics-map-metric-number>small{margin-inline-start:6px;font-size:var(--admin-font-floor);line-height:16px;font-weight:500;color:var(--map-muted)}
.overview-adviser{min-width:0;margin-block:20px 24px;scroll-margin-block-start:calc(var(--workspace-header-height,56px) + 12px)}
.overview-adviser>[data-overview-analytics]{container-type:inline-size;min-width:0;padding:0;background:transparent;overflow:visible}
.overview-adviser-heading{scroll-margin-block-start:calc(var(--workspace-header-height,60px) + 8px);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 10px}
.overview-adviser-heading h2{display:flex;align-items:center;gap:8px;margin:0;font-size:18px;line-height:25px;color:var(--ink);font-weight:650}
.overview-adviser-heading h2 svg{width:19px;height:19px;color:#495968}
.overview-adviser-heading .heading-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.overview-adviser .analytics-map-board-heading h3{margin:0;font-size:15px;font-weight:650;line-height:22px;color:var(--map-text)}
.overview-adviser .analytics-map-trend:last-of-type{margin-bottom:0}
@media(max-width:767px){.overview-adviser{margin-block:16px 20px}.overview-adviser-heading{gap:8px}.overview-adviser-heading h2{font-size:16px}.overview-adviser-heading .heading-actions{flex:0 1 auto;width:auto}}
.analytics-map-metric-comparison{display:grid;gap:1px;margin:3px 0 0;font-size:var(--admin-font-floor);line-height:16px;color:var(--map-muted)}
.analytics-map-metric-comparison .analytics-kpi-change{display:flex;align-items:baseline;gap:0 4px}
.analytics-map-metric-comparison [data-direction=up]>strong{color:#16734f}
.analytics-map-metric-comparison [data-direction=down]>strong{color:#925604}
.analytics-map-sparkline{display:block;width:100%;margin:3px 0 0;min-height:0}
.analytics-map-spark-legend{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:2px 7px;margin:4px 0 0;color:#676767;font-size:var(--admin-font-floor);line-height:15px}
.analytics-map-spark-legend>span{display:inline-flex;align-items:center;gap:4px}
.analytics-map-spark-legend>span::before{content:'';width:15px;height:0;border-top:2px solid #1c83da}
.analytics-map-spark-legend>[data-map-series=peer_average]::before{border-top:2px dashed #24994f}
.analytics-map-spark-legend>[data-map-series=peer_leader]::before{border:0;height:2px;background:repeating-linear-gradient(to right,#dfa809 0 7px,transparent 7px 9px,#dfa809 9px 11px,transparent 11px 13px)}
.analytics-map-board{min-width:0;background:transparent;border:0;margin:14px 0 18px}
.analytics-map-board-heading{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:7px 14px;margin:0 0 11px}
.analytics-map-board>header [data-analytics-action=choose-metrics]{
 background:#fff;border:1px solid #6127cd;border-radius:var(--radius-sm)!important;color:#5416c7;box-shadow:none;
 min-height:32px;padding:5px 13px;font-size:12px;line-height:20px;white-space:nowrap
}
.analytics-map-board>header [data-analytics-action=choose-metrics]:hover{background:var(--map-wash)}
.analytics-map-board .analytics-board{
 grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;min-width:0;margin:0;background:#f0f0f0;
 border-radius:var(--radius-md)!important
}
.overview-adviser .analytics-board[data-family-count="1"]{grid-template-columns:minmax(0,1fr)}
@media(min-width:768px){.overview-adviser .analytics-board[data-family-count="2"]{grid-template-columns:repeat(2,minmax(0,1fr))}}
.analytics-map-board .analytics-board>.analytics-kpi{align-self:stretch;border:0;box-shadow:none;min-width:0;padding:14px 16px;background:#fff}
.analytics-map-board .analytics-kpi:has(.analytics-kpi-selector[aria-pressed=true]){background:#f4f8fb}
.analytics-map-board .analytics-kpi-label,.analytics-map-board .analytics-kpi-selector{font-size:13px;line-height:18px;color:var(--map-text);overflow-wrap:anywhere}
.analytics-map-board .analytics-kpi-value{font-variant-numeric:tabular-nums;white-space:normal;overflow:visible;overflow-wrap:anywhere}
.analytics-map-board .analytics-kpi a,.analytics-map-board .analytics-currency-expand{color:#5416c7}
.analytics-map-board .analytics-currency-preview-row>span,.analytics-map-board .analytics-currency-value>span{white-space:normal;overflow:visible;overflow-wrap:anywhere}
.analytics-map-board .analytics-currency-list{inset-inline-start:0;inset-inline-end:auto}
.analytics-map-board>.analytics-empty{background:var(--map-panel);border-radius:var(--radius-md)!important}
.analytics-map-trend{min-width:0;margin:0 0 22px;background:var(--map-panel);border-radius:var(--radius-md)!important}
.analytics-map-trend>.analytics-panel{margin:0;border:0;border-radius:var(--radius-md)!important}
.analytics-refund-summary{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:0;padding:8px 18px 18px}
.analytics-refund-summary dt{color:var(--muted,#606772);font-size:.88rem}
.analytics-refund-summary dd{margin:4px 0;font-size:1.65rem;font-weight:600;font-variant-numeric:tabular-nums}
.analytics-refund-summary .text-link{display:flex;width:fit-content;align-items:center;gap:4px;margin-top:4px;font-size:max(var(--admin-font-floor), .82rem);font-weight:500}
.analytics-map-trend .analytics-panel-header{padding:15px var(--map-gutter) 0;border:0}
.analytics-map-trend .analytics-panel-header h2{font-size:17px;line-height:23px}
.analytics-map-trend .analytics-panel-body{padding:10px var(--map-gutter) 12px}
.analytics-map-trend .analytics-chart-data>summary{padding-inline:var(--map-gutter)}
.analytics-map-date-scroll{
 overflow:auto;padding:22px var(--map-gutter);min-width:0;max-width:100%;scrollbar-width:thin;overscroll-behavior-inline:contain;
 background:#fff;border-radius:var(--radius-md)!important
}
.analytics-map-date-scroll:focus-visible{outline:2px solid var(--map-accent);outline-offset:2px}
.analytics-map-date-table{width:100%;min-width:max-content;border-collapse:separate;border-spacing:0;background:#fff}
.analytics-map-date-table th,.analytics-map-date-table td{
 padding:12px 15px;border:0;border-inline-end:1px solid #e4e4e4;border-bottom:1px solid #e4e4e4;
 min-width:150px;text-align:start;vertical-align:middle;font-size:13px;line-height:20px;color:#2b2b2b
}
.analytics-map-date-table th{background:#f7f7f7;font-weight:550}
.analytics-map-date-table thead th{height:45px;white-space:normal;vertical-align:middle}
.analytics-map-date-table :is(th[rowspan],tbody th:first-child){
 position:sticky;inset-inline-start:0;z-index:2;width:190px;min-width:175px;max-width:220px;
 white-space:normal;overflow-wrap:anywhere
}
.analytics-map-date-table tbody th:first-child{background:#fff;font-weight:450}
.analytics-map-date-table td{height:49px;white-space:nowrap;font-variant-numeric:tabular-nums}
.analytics-map-date-table td>.button{min-height:24px;padding:0;border:0;background:transparent;box-shadow:none;color:#292929;font-weight:450;text-decoration:none}
.analytics-map-date-table td>.button:hover{color:var(--map-accent);text-decoration:underline}
.analytics-map-date-table tbody tr:hover :is(td,th){background:#f5f8fa}
.analytics-map-date-table .analytics-map-date-missing{color:#747474}
.analytics-map-date-empty,.analytics-map-totals{background:#fff;border-radius:var(--radius-md)!important}
.analytics-map-totals{margin-top:12px;padding:7px var(--map-gutter)}
.analytics-map-totals>summary{min-height:28px;color:#5c20cb;cursor:pointer}
.analytics-map-date-pages{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:5px 8px;margin-top:8px;color:var(--map-muted);font-size:12px}
.analytics-content[data-analytics-page-view=map] dialog.analytics-indicator-config{
 width:min(620px,calc(100vw - 28px));max-width:none;max-height:min(650px,calc(100dvh - 24px));margin:auto;padding:0;
 color:var(--map-text);border:0;border-radius:var(--radius-lg)!important;background:var(--map-panel);
 box-shadow:0 3px 12px #15151522
}
.analytics-content[data-analytics-page-view=map] dialog.analytics-indicator-config::backdrop{background:rgba(0,0,0,.22);backdrop-filter:none}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config>.analytics-panel-header{
 position:relative;padding:22px 30px 12px;border:0
}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config>.analytics-panel-header h2{
 margin:0;color:#242424;font-size:24px;line-height:31px;font-weight:530;letter-spacing:-.025em
}
.analytics-map-picker-close{
 position:absolute;top:6px;inset-inline-end:6px;display:grid;place-items:center;width:36px;height:36px;
 padding:0;border:0;background:#fff;color:#676767;cursor:pointer
}
.analytics-map-picker-close:hover{background:#f4f4f4;color:#222}
.analytics-map-picker-close .ui-icon{width:16px;height:16px}
.analytics-map-picker-bar{
 display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px 12px;
 color:#3d3d3d;font-size:13px;line-height:18px
}
.analytics-map-picker-bar>[data-analytics-action=metric-fill]{min-height:28px;padding:4px 5px;border:0;box-shadow:none;background:transparent;color:#333;font-weight:450}
.analytics-map-picker-bar>[data-analytics-action=metric-fill]:hover{color:var(--map-accent);background:var(--map-wash)}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-panel-body{padding:0 30px 20px}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-indicator-layout{
 grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;align-items:stretch;margin-top:10px
}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config :is(.analytics-indicator-candidates,.analytics-indicator-preview){
 position:relative;display:flex;flex-direction:column;grid-row:auto;min-height:0;height:292px;padding:10px 12px;
 border:1px solid #ececec;border-radius:var(--radius-md)!important;background:#fff
}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-search{
 margin:0 0 6px;border-radius:var(--radius-sm)!important
}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-picker{
 flex:1 1 auto;min-height:0;max-height:none;border:0;background:#fff
}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-option{border:0}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-option>label{position:relative;min-height:35px;padding:7px 4px}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-option input{accent-color:var(--map-accent)}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-option[data-selected=true]{background:#fff}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-option:hover{background:#f7f3fd}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-option small,
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-indicator-candidates:not(:has(input[type=search]:not(:placeholder-shown))) .analytics-candidate-count{
 position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0
}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-chosen-list{flex:1;min-height:0;max-height:none}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-indicator-preview-heading{
 margin:0 0 5px;padding:0 0 5px;border-bottom-color:#ededed
}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-picker-guidance{padding:5px 0 0;border:0;line-height:16px}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-tools{justify-content:center;margin:13px 0 0;gap:10px}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-tools .button{
 order:1;min-width:116px;min-height:36px;background:#fff;border:1px solid var(--map-accent);
 border-radius:var(--radius-sm)!important;color:#5315c5;box-shadow:none
}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-tools .button-primary{order:2;background:var(--map-accent);color:#fff}
.analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-tools .button:disabled{opacity:.55}
@container analytics-content (max-width:840px){
 .analytics-map-groups{gap:12px}
 .analytics-map-metric{padding-inline:13px}
 .analytics-map-board .analytics-board{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@container analytics-content (max-width:550px){
 .analytics-map-groups{grid-template-columns:minmax(0,1fr)}
}
@container analytics-content (max-width:345px){
 .analytics-map-board .analytics-board{grid-template-columns:minmax(0,1fr)}
 .analytics-map-metric-leading{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:767px){
 .analytics-content[data-analytics-page-view=map]{--map-gutter:13px}
 .analytics-content[data-analytics-page-view=map]>.page-heading{display:flex;flex-direction:row;align-items:center;flex-wrap:nowrap;gap:8px;margin-bottom:14px}
 .analytics-content[data-analytics-page-view=map]>.page-heading .page-title-block{flex:1 1 0%;width:auto;min-height:0}
 .analytics-content[data-analytics-page-view=map]>.page-heading h1{font-size:21px;line-height:27px;text-align:start}
 .analytics-content[data-analytics-page-view=map]>.page-heading .heading-actions{width:auto;flex:0 0 auto}
 .analytics-map-notice{margin-bottom:12px}
 .analytics-map-toolbar{position:relative;top:auto}
 .analytics-map-toolbar-inner{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 8px}

 .analytics-map-download{grid-column:2;justify-self:end}
 .analytics-map-scope{grid-column:1/-1}





 .analytics-map-view-switch{grid-column:1;flex-wrap:nowrap}
 .analytics-map-view-switch>.button{flex:1;padding-inline:5px}
 .analytics-map-toolbar [data-analytics-action=map-peer]{grid-column:2;text-align:start;white-space:normal;font-size:var(--admin-font-floor)}
 .analytics-map-view-switch{gap:4px}
 .analytics-map-view-switch>.button+.button{margin-inline-start:0}
 .analytics-map-scope-popover{position:static;width:100%;margin-top:5px;box-shadow:none}
 .analytics-map-scope>summary{flex:1;max-width:none}
 .analytics-map-scope[open]{flex-wrap:wrap}
 .analytics-map-scope-popover{max-width:100%}
 .analytics-map-date-scroll{padding:11px 0}
 .analytics-map-date-table th,.analytics-map-date-table td{padding-inline:10px;min-width:116px}
 .analytics-map-date-table :is(th[rowspan],tbody th:first-child){width:126px;min-width:126px}
}
@media(max-width:375px){.analytics-map-view-switch>.button .ui-icon{display:none}}
@media(max-width:560px){
 .analytics-content[data-analytics-page-view=map] .analytics-indicator-config>.analytics-panel-header{padding:14px 15px 9px}
 .analytics-content[data-analytics-page-view=map] .analytics-indicator-config>.analytics-panel-header h2{font-size:20px;line-height:26px;padding-inline-end:32px}
 .analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-panel-body{padding:0 15px 13px}
 .analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-indicator-layout{grid-template-columns:minmax(0,1fr);gap:9px}
 .analytics-content[data-analytics-page-view=map] .analytics-indicator-config :is(.analytics-indicator-candidates,.analytics-indicator-preview){height:210px}
 .analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-tools{position:sticky;bottom:0;background:#fff;padding:6px 0}
}
@media(max-width:767px),(pointer:coarse){
 .analytics-map-scope select,.analytics-map-picker-close,.analytics-map-board>header [data-analytics-action=choose-metrics]{min-height:44px}
 .analytics-map-picker-close{width:44px}
 .analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-option>label,
 .analytics-content[data-analytics-page-view=map] .analytics-indicator-config .analytics-metric-tools .button{min-height:44px}
}

.analytics-content{
 --analytics-surface-muted:#f5f7f9;--analytics-divider:#e6ebef;--analytics-heading:#222c36;
 --analytics-data:#1474be;--analytics-reference:#16756a;--analytics-caution:#a16315;
}
.analytics-content .analytics-panel-header h2{color:var(--analytics-heading)}
.analytics-content .analytics-kpi{box-shadow:none;border-color:var(--analytics-divider)}
.analytics-content .analytics-kpi[data-chart-active=true]{background:#f1f7fb}
.analytics-content .analytics-kpi-selector[aria-pressed=true]{color:#185e94;font-weight:650}
.analytics-content .analytics-kpi-value{font-variant-numeric:tabular-nums;overflow:visible;overflow-wrap:anywhere;white-space:normal}
.analytics-content .analytics-kpi-change[data-direction=up]>strong{color:#16734f}
.analytics-content .analytics-kpi-change[data-direction=down]>strong{color:#925604}
.analytics-content .analytics-chart-data{border-color:var(--analytics-divider)}
.analytics-content .analytics-traffic-table tbody>tr[data-expanded=true]>:is(th,td){background:var(--analytics-surface-muted)}
.analytics-map-spark-legend>[data-map-series=previous_period]::before{border-top:2px dashed #7356b1}

.overview-adviser .analytics-map-toolbar{top:var(--workspace-header-height,60px);margin-block-end:var(--group-row-gap);min-height:0}
.overview-adviser .analytics-map-toolbar-inner{align-items:start;gap:var(--group-row-gap) 12px;min-height:0;padding-block:0}
.overview-adviser .analytics-map-board{margin-block-start:0}
.overview-adviser .analytics-map-board .analytics-map-indicator-grid{
 grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;background:transparent
}
.overview-adviser .analytics-map-indicator-grid:is([data-family-count="1"],[data-family-count="2"],[data-family-count="3"]){grid-template-columns:minmax(0,1fr)}
.analytics-map-indicator-group{
 display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;min-width:0;background:#fff
}
.analytics-map-indicator-group>.analytics-kpi{
 display:block;min-height:104px;min-width:0;padding:13px 17px 15px;background:#fff;border:0
}
.analytics-map-indicator-group>.analytics-kpi:first-child{
 grid-column:1/-1;min-height:104px;padding:15px 17px 12px;color:var(--analytics-heading)
}
.analytics-map-indicator-group>.analytics-kpi:first-child:has(.analytics-map-metric-plot){
 display:grid;grid-template-columns:minmax(0,1fr) minmax(94px,1fr);align-items:center;gap:10px 14px
}
.analytics-map-indicator-group>.analytics-kpi[data-chart-active=true]{background:#f1f7fb}
.analytics-map-indicator-group>.analytics-kpi:nth-child(n+2){border-top:1px solid var(--analytics-divider)}
.analytics-map-indicator-group>.analytics-kpi:nth-child(n+3){border-inline-start:1px solid var(--analytics-divider)}
.analytics-map-indicator-group>.analytics-kpi:nth-child(2):last-child{grid-column:1/-1}
.analytics-map-indicator-group>.analytics-kpi:first-child .analytics-kpi-value{font-size:clamp(26px,3.2cqi,34px);line-height:1.18}
.analytics-map-indicator-group>.analytics-kpi .analytics-kpi-label,
.analytics-map-indicator-group>.analytics-kpi .analytics-kpi-selector{min-height:20px}
.analytics-map-indicator-group .analytics-map-spark-legend{justify-content:flex-start}
@container analytics-content (max-width:670px){
 .overview-adviser .analytics-map-board .analytics-map-indicator-grid{grid-template-columns:minmax(0,1fr);gap:10px}
}
@media(max-width:767px){
 .overview-adviser .analytics-map-toolbar{top:auto}
 .overview-adviser .analytics-map-toolbar-inner{column-gap:8px}
 .analytics-map-indicator-group>.analytics-kpi,.analytics-map-indicator-group>.analytics-kpi:first-child{padding-inline:12px}
}
.analytics-detail-trends{background:#fff;margin-bottom:18px;min-width:0}
.analytics-detail-trends>.analytics-panel-header{gap:10px 14px;flex-wrap:wrap;align-items:center;padding-bottom:5px;border:0}
.analytics-detail-trends>.analytics-panel-header h2{scroll-margin-block-start:calc(var(--workspace-header-height,60px) + 16px)}
.analytics-detail-trends>.analytics-panel-header .analytics-panel-actions{min-width:0;max-width:100%;flex-wrap:wrap;gap:7px}
.analytics-detail-trends .analytics-main-chart-panel{margin:0}
.analytics-content[data-analytics-page-view=products] .analytics-kpis>.analytics-kpi:has(.analytics-map-metric-plot){
 display:grid;grid-template-columns:minmax(0,1fr) minmax(80px,1fr);align-items:center;gap:8px
}
.analytics-content[data-analytics-page-view=products] .analytics-map-spark-legend{justify-content:flex-start}
@container analytics-content (min-width:481px) and (max-width:740px){
 .analytics-content[data-analytics-page-view=products] .analytics-kpis>.analytics-kpi:has(.analytics-map-metric-plot){grid-template-columns:minmax(0,1fr)}
}
@media(max-width:767px){
 .analytics-detail-trends>.analytics-panel-header .analytics-panel-actions{justify-content:flex-start}
 .analytics-detail-trends .analytics-heading-chart-picker{flex-wrap:wrap}
}
.analytics-content .analytics-dictionary-search>.analytics-dictionary-sources{
 display:flex;gap:4px;max-width:100%;min-width:0;flex-wrap:wrap;margin:8px 0 0
}
.analytics-dictionary-sources>.button{
 min-height:28px;padding:4px 8px;box-shadow:none;background:var(--analytics-surface-muted);
 border-color:transparent;color:#445465;font-size:12px
}
.analytics-dictionary-sources>.button[aria-pressed=true]{
 background:var(--button-purple-light);color:var(--button-purple-deep);font-weight:600
}
.analytics-content .analytics-guide-step{border-color:var(--analytics-divider);box-shadow:none}
.analytics-content .analytics-guide-step small{color:var(--analytics-data);font-weight:700;font-variant-numeric:tabular-nums}
.analytics-content .analytics-guide-step h2{color:var(--analytics-heading)}
@container analytics-content (min-width:850px){.analytics-content .analytics-guide-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:767px),(pointer:coarse){.analytics-dictionary-sources>.button{min-height:44px}}

/* Shop analysis keeps the range, selectable figures and their plot together. */
.analytics-shop-scope-bar{display:grid;align-items:center;gap:0 24px;background:var(--surface);padding:0 var(--shop-inset);margin-bottom:8px}
.analytics-shop-scope-bar>.analytics-shop-range,.analytics-shop-scope-bar>.analytics-coverage-compact{min-width:0;margin:0;padding:0}
.analytics-shop-range .analytics-filter-main{padding:6px 0;align-items:center;gap:10px;flex-wrap:wrap}
@container analytics-content (min-width:850px){
 .analytics-shop-scope-bar{grid-template-columns:minmax(0,1fr) auto}
 .analytics-shop-scope-bar:has(>.analytics-coverage-compact[open]){grid-template-columns:minmax(0,1fr)}
 .analytics-shop-scope-bar .analytics-shop-scope-text{margin-inline-start:3px}
}
.analytics-shop-range .analytics-shop-scope .analytics-filter-popover{left:0;right:auto}
.analytics-shop-range .analytics-filter-detail>summary{background:#f7f7f8;border-color:transparent}
.analytics-shop-range .analytics-filter-detail[open]>summary,.analytics-shop-range .analytics-filter-detail>summary:hover{background:#eeeaf9}
.analytics-shop-scope-text{margin-inline-start:auto;max-width:55%;overflow-wrap:anywhere;color:#606576;font-size:12px}
.analytics-shop-range .analytics-applied-scope{padding:8px 12px;font-size:var(--admin-font-floor)}
.analytics-shop-toolbar{padding-block:6px}
.analytics-shop-performance .analytics-kpis>.analytics-kpi{position:relative;min-width:0;border:0;background:#f6f6f8;padding:9px clamp(12px,1.55cqi,22px)}
.analytics-shop-performance .analytics-kpis>.analytics-kpi[data-chart-active=true]{background:#f0ecfa}
.analytics-shop-performance .analytics-kpi-selector,.analytics-shop-performance .analytics-kpi-label{margin-right:23px;color:#545567}
.analytics-shop-glyph{position:absolute;inset-block-start:16px;inset-inline-end:12px;display:grid;place-items:center;color:#397caa;pointer-events:none}
.analytics-shop-glyph>.ui-icon{height:17px;width:17px}
.analytics-shop-performance [data-metric-key=cart_additions] .analytics-shop-glyph{color:#29755c}
.analytics-shop-performance [data-metric-key=quote_requests] .analytics-shop-glyph{color:#986324}
.analytics-shop-performance [data-metric-key=orders] .analytics-shop-glyph{color:#7250a0}
.analytics-shop-performance .analytics-kpi a{color:#535968;font-size:12px}
.analytics-shop-performance .analytics-kpi a:hover{color:var(--workspace-action);text-decoration:underline}
.analytics-shop-performance .analytics-kpi-value{margin-block:6px 2px;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
.analytics-shop-performance .analytics-main-chart-panel>.analytics-panel-body{padding-top:8px}
@container analytics-content (min-width:700px){
 .analytics-shop-performance .analytics-kpis[data-family-count="4"]>.analytics-kpi{border:0}
 .analytics-shop-performance .analytics-kpis{gap:2px}
}
@container analytics-content (max-width:560px){
 .analytics-shop-range .analytics-filter-main{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 6px;padding:4px 0}
 .analytics-shop-range .analytics-date-filter,.analytics-shop-range .analytics-shop-scope{position:static;min-width:0}
 .analytics-shop-range .analytics-filter-detail>summary{padding:6px;gap:4px;min-height:44px}
 .analytics-shop-range .analytics-filter-detail>summary .ui-icon{width:12px;height:12px}
 .analytics-shop-range .analytics-shop-scope-text{grid-column:1/-1;max-width:100%;margin:1px 0 0;font-size:var(--admin-font-floor)}
 .analytics-shop-range .analytics-filter-detail .analytics-filter-popover{position:absolute;inset-inline:0;top:100%;z-index:35;width:100%;max-width:none}
 .analytics-shop-range .analytics-advanced-fields{grid-template-columns:1fr 1fr}
 .analytics-shop-range .analytics-filter-popover select{min-height:44px}
 .analytics-shop-toolbar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 6px;align-items:center;padding:3px var(--shop-inset) 6px}
 .analytics-shop-toolbar h2{grid-column:1/-1;grid-row:1;padding-inline-end:44px}
 .analytics-shop-chart-actions{display:contents}
 .analytics-shop-chart-actions .analytics-definition-link{grid-column:2;grid-row:1;justify-self:end;display:grid;place-items:center;min-width:44px;min-height:44px}
 .analytics-shop-chart-actions .analytics-definition-link>span,.analytics-shop-scope-bar .analytics-coverage-more{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 .analytics-shop-chart-actions .analytics-chart-picker{grid-column:1;grid-row:2;min-width:0}
 .analytics-shop-chart-actions .analytics-chart-picker select{min-width:0;width:100%}
 .analytics-shop-chart-actions .analytics-chart-view-controls{grid-column:2;grid-row:2}
 .analytics-shop-performance .analytics-kpis,.analytics-shop-performance .analytics-kpis[data-family-count="4"]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px}
 .analytics-shop-performance .analytics-kpis[data-family-count="4"]>.analytics-kpi{border:0;padding:9px 10px}
 .analytics-shop-performance .analytics-kpi .analytics-kpi-selector,.analytics-shop-performance .analytics-kpi-label{margin-right:17px;min-height:32px;line-height:16px}
 .analytics-shop-glyph{inset-block-start:15px;inset-inline-end:7px}
 .analytics-shop-glyph>.ui-icon{width:14px;height:14px}
 .analytics-shop-performance .analytics-kpi-value{font-size:25px;margin-block:1px}
 .analytics-shop-performance .analytics-kpi a{min-height:34px;margin:0}
 .analytics-shop-performance .analytics-main-chart-panel>.analytics-panel-body{padding-top:8px}
}
.analytics-shop-performance .analytics-kpis.analytics-shop-metric-strip{
 display:grid;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(140px,1fr);
 overflow-x:auto;gap:2px;scrollbar-width:thin;scrollbar-color:#c5c0cd transparent;scroll-snap-type:x proximity;
}
.analytics-shop-metric-strip>.analytics-kpi{scroll-snap-align:start}
.analytics-shop-metric-strip:focus-visible{outline:2px solid var(--workspace-action);outline-offset:-2px}
.analytics-shop-performance [data-metric-key=visitors] .analytics-shop-glyph{color:#246756}
.analytics-shop-performance [data-metric-key=page_views] .analytics-shop-glyph{color:#4c60a0}
.analytics-shop-performance [data-metric-key=inquiries] .analytics-shop-glyph{color:#975b32}
@media(max-width:767px){
 .analytics-shop-performance .analytics-kpis.analytics-shop-metric-strip{grid-auto-columns:minmax(122px,44%);padding-bottom:3px}
 .analytics-shop-performance .analytics-shop-metric-strip>.analytics-kpi{padding:8px 10px 0}
 .analytics-shop-performance .analytics-shop-metric-strip .analytics-kpi a{min-height:44px}
}
.analytics-shop-dates time{white-space:nowrap}
@container analytics-content (max-width:360px){
 .analytics-content[data-analytics-page-view=shop]>.page-heading .heading-actions{display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px}
 .analytics-content[data-analytics-page-view=shop]>.page-heading .heading-actions>.button{display:inline-flex;flex:0 1 auto;min-width:0;width:auto;min-height:44px;padding:4px 2px;text-align:start;line-height:16px;font-size:12px;white-space:normal}
 .analytics-shop-chart-actions .analytics-chart-view-controls>.button{min-width:44px;min-height:44px;justify-content:center}
 .analytics-shop-chart-actions .analytics-chart-view-controls>.button>.ui-icon{display:block;width:16px;height:16px}
 .analytics-shop-chart-actions .analytics-chart-view-controls>.button>span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 .analytics-shop-range .analytics-date-filter>summary{justify-content:flex-start}
 .analytics-date-filter>summary .analytics-shop-dates{display:grid;min-width:0;gap:1px;white-space:normal;text-align:left;line-height:14px}
 .analytics-shop-dates>span{white-space:nowrap}
}
/* Data Adviser metrics share a band with the graph. The selected measure opens
   onto the white plot, while record and currency actions remain independent. */
.analytics-content .analytics-indicator-band{
 gap:2px;padding:0 clamp(10px,1.5cqi,22px);align-items:stretch;background:#fff
}
.analytics-content .analytics-indicator-band>.analytics-kpi{
 position:relative;align-self:stretch;border:0;background:#f4f4f6;
 padding:13px clamp(12px,1.3cqi,20px) 15px;min-width:0
}
.analytics-content .analytics-indicator-band>.analytics-kpi[data-chart-active=true]{
 background:#fbf9ff
}
.analytics-indicator-band .analytics-kpi-label,.analytics-indicator-band .analytics-kpi-selector{
 display:block;color:#525563;min-height:0;font-size:13px;line-height:1.4;overflow-wrap:anywhere
}
.analytics-content .analytics-indicator-band .analytics-kpi-selector[aria-pressed=true]{color:#292431;font-weight:650}
.analytics-indicator-band .analytics-kpi-selector::after{content:"";position:absolute;inset:0}
.analytics-indicator-band .analytics-kpi-selector:focus-visible{outline:0}
.analytics-indicator-band .analytics-kpi-selector:focus-visible::after{
 outline:2px solid var(--button-purple-deep);outline-offset:-2px
}
.analytics-indicator-band .analytics-kpi-value{
 display:block;margin:8px 0 1px;padding-inline-end:24px;color:#232329;
 font-size:clamp(24px,2.4cqi,32px);line-height:1.12;letter-spacing:-.025em
}
.analytics-indicator-band .analytics-kpi[data-monetary=true] .analytics-kpi-value{font-size:clamp(18px,1.85cqi,24px)}
.analytics-indicator-band .analytics-currency-details{z-index:1;margin-top:7px}
.analytics-indicator-band .analytics-currency-details[open]{z-index:4}
.analytics-indicator-band .analytics-currency-preview{gap:1px}
.analytics-indicator-band .analytics-currency-expand{color:#5b5366;font-size:var(--admin-font-floor)}
.analytics-indicator-band .analytics-currency-expand:hover{color:var(--button-purple-deep)}
.analytics-content .analytics-indicator-band a.analytics-metric-record-link{
 display:grid;place-items:center;position:absolute;inset-inline-end:4px;bottom:3px;margin:0;
 width:32px;height:32px;color:#65636e;text-decoration:none;z-index:1
}
.analytics-content .analytics-indicator-band a.analytics-metric-record-link:hover,
.analytics-content .analytics-indicator-band a.analytics-metric-record-link:focus-visible{
 background:var(--button-purple-light);color:var(--button-purple-deep)
}
.analytics-indicator-band .analytics-metric-record-link .ui-icon{width:15px;height:15px}
.analytics-content .analytics-indicator-band .analytics-kpi:has(.analytics-map-metric-plot) .analytics-kpi-selector::after{content:none}
.analytics-content .analytics-indicator-band .analytics-kpi:has(.analytics-map-metric-plot) .analytics-kpi-selector:focus-visible{outline:2px solid var(--button-purple-deep)}
.analytics-indicator-band .analytics-map-metric-plot{position:relative;margin-inline-end:12px}
@media(hover:hover){
 .analytics-indicator-band .analytics-kpi:has(.analytics-kpi-selector:hover){background:#f0eef3}
}
@media(max-width:767px),(pointer:coarse){
 .analytics-content .analytics-indicator-band a.analytics-metric-record-link{width:44px;height:44px;inset-inline-end:0;bottom:0}
 .analytics-indicator-band .analytics-kpi-value{padding-inline-end:32px}
}
@container analytics-content (max-width:600px){
 .analytics-content .analytics-kpis.analytics-indicator-band{grid-template-columns:repeat(2,minmax(0,1fr));gap:2px;padding:0 8px}
 .analytics-content .analytics-indicator-band>.analytics-kpi{padding:11px 10px;min-height:76px}
 .analytics-indicator-band .analytics-kpi-selector,.analytics-indicator-band .analytics-kpi-label{font-size:12px;line-height:1.4}
 .analytics-indicator-band .analytics-currency-preview-row{grid-template-columns:auto minmax(0,1fr);gap:4px}
 .analytics-indicator-band .analytics-money-family:has(details[open]){grid-column:1/-1}
}
/* A report section separates by its surface; row rules follow the data. */
.analytics-content>.analytics-panel:has(>.analytics-table-wrap){background:transparent}
.analytics-content>.analytics-panel:has(>.analytics-table-wrap)>.analytics-panel-header{
 padding:15px 0 9px;background:transparent
}
.analytics-content>.analytics-panel:has(>.analytics-table-wrap)>.analytics-panel-header h2{line-height:1.45}
.analytics-content>.analytics-panel>.analytics-table-wrap,
.analytics-content>.analytics-panel>.analytics-table-footer{background:var(--surface)}
.analytics-content .analytics-table thead th{background:#f7f7f8;border-block-end:1px solid #e8e8eb}
.analytics-content .analytics-table tbody td{border-block-end-color:#eeeef0}
.analytics-content .analytics-table tbody tr:hover>td{background:#f6f5f9}
.analytics-content .analytics-chart-data{border:0}
.analytics-content .analytics-chart-data>summary{border:0;background:#faf9fb}
.analytics-content .analytics-chart-data[open]>summary{background:#f5f4f7;color:var(--ink)}
.analytics-content .analytics-chart-data .analytics-table-wrap{padding:0 clamp(8px,1.3cqi,18px) 8px}
.analytics-content .analytics-chart-data .analytics-table th{background:var(--surface)}
.analytics-content .analytics-chart-data .analytics-table td{border-block-end-color:#eeeef0}
.analytics-content .analytics-definition{border:0;padding-inline:0}
.analytics-content .analytics-filters-compact .analytics-filter-main>:is(.form-field,.analytics-filter-detail)>:is(select,summary){
 border:1px solid transparent;background:#f5f5f7;box-shadow:none
}
.analytics-content .analytics-filters-compact .analytics-filter-main>:is(.form-field,.analytics-filter-detail)>:is(select,summary):hover{
 border-color:#d7d5dc
}
.analytics-content .analytics-filters-compact .analytics-filter-detail[open]>summary{
 border-color:#c6bdd9;background:#f2eff8
}
.analytics-content .analytics-filters-compact .analytics-filter-popover{
 border-color:#d3d0d8;background:var(--surface)
}
.analytics-content .analytics-filter-main :is(select,summary,.button):focus-visible,
.analytics-content .analytics-chart-data>summary:focus-visible{
 outline:2px solid var(--button-purple-deep);outline-offset:2px
}
.analytics-content .analytics-indicator-band>.analytics-kpi[data-chart-active=true],
.analytics-shop-performance .analytics-kpis>.analytics-kpi[data-chart-active=true]{
 background:#fbf9ff;box-shadow:none
}
.analytics-content .analytics-two:has(>.analytics-panel:only-child){grid-template-columns:minmax(0,1fr)}
/* Team and trade each contain a short two-column ledger and its complementary chart. */
@media(min-width:1280px){
 .analytics-content[data-analytics-page-view=team]:has(>.analytics-panel>.analytics-table-wrap .analytics-table thead th:nth-child(2):last-child),
 .analytics-content[data-analytics-page-view=trade]:has(>.analytics-two>.analytics-panel:only-child):has(>.analytics-panel>.analytics-table-wrap .analytics-table thead th:nth-child(2):last-child){
  display:grid;grid-template-columns:minmax(275px,.85fr) minmax(0,1.6fr);align-items:start;column-gap:18px
 }
 .analytics-content:is([data-analytics-page-view=team],[data-analytics-page-view=trade])>*{grid-column:1/-1}
 .analytics-content[data-analytics-page-view=team]:has(>.analytics-detail-trends)>.analytics-panel:has(>.analytics-table-wrap .analytics-table thead th:nth-child(2):last-child){grid-column:1}
 .analytics-content[data-analytics-page-view=team]>.analytics-panel:has(>.analytics-table-wrap .analytics-table thead th:nth-child(2):last-child)+.analytics-detail-trends{grid-column:2}
 .analytics-content[data-analytics-page-view=trade]:has(>.analytics-two>.analytics-panel:only-child):has(>.analytics-panel>.analytics-table-wrap .analytics-table thead th:nth-child(2):last-child){
  grid-template-columns:minmax(0,1.6fr) minmax(275px,.85fr)
 }
 .analytics-content[data-analytics-page-view=trade]>.analytics-two:has(>.analytics-panel:only-child):has(+.analytics-panel>.analytics-table-wrap .analytics-table thead th:nth-child(2):last-child){grid-column:1}
 .analytics-content[data-analytics-page-view=trade]>.analytics-two:has(>.analytics-panel:only-child)+.analytics-panel:has(>.analytics-table-wrap .analytics-table thead th:nth-child(2):last-child){grid-column:2}
}
.analytics-content .analytics-table-wrap>.analytics-table:has(thead th:nth-child(2):last-child.analytics-number){
 max-width:54rem;table-layout:fixed
}
.analytics-content .analytics-table-wrap>.analytics-table:has(thead th:nth-child(2):last-child.analytics-number) :is(th,td){
 white-space:normal;overflow-wrap:anywhere
}
.analytics-content .analytics-table-wrap>.analytics-table:has(thead th:nth-child(2):last-child.analytics-number) :is(th,td):last-child{width:30%}
/* Keep data columns close while painting the entire table row. */
.analytics-content .analytics-panel>.analytics-table-wrap:has(>.analytics-table>thead th:nth-child(2):last-child){
 container-type:inline-size
}
.analytics-content .analytics-panel>.analytics-table-wrap>.analytics-table:has(>thead th:nth-child(2):last-child){
 width:100%;max-width:none;table-layout:fixed
}
.analytics-content .analytics-panel>.analytics-table-wrap>.analytics-table:has(>thead th:nth-child(2):last-child) :is(th,td){
 white-space:normal;overflow-wrap:anywhere
}
.analytics-content .analytics-panel>.analytics-table-wrap>.analytics-table:has(>thead th:nth-child(2):last-child) thead th:first-child{
 width:min(52cqi,14rem)
}
.analytics-content .analytics-panel>.analytics-table-wrap>.analytics-table:has(>thead th:nth-child(2):last-child) thead th:nth-child(2){
 width:min(43cqi,9rem)
}
.analytics-content .analytics-panel>.analytics-table-wrap>.analytics-table:has(>thead th:nth-child(2):last-child) tr::after{
 content:"";display:table-cell
}
.analytics-content .analytics-panel>.analytics-table-wrap>.analytics-table:has(>thead th:nth-child(2):last-child) thead tr::after{
 background:#f7f7f8;border-block-end:1px solid #e8e8eb
}
.analytics-content .analytics-panel>.analytics-table-wrap>.analytics-table:has(>thead th:nth-child(2):last-child) tbody tr:not(:last-child)::after{
 border-block-end:1px solid #eeeef0
}
.analytics-content .analytics-panel>.analytics-table-wrap>.analytics-table:has(>thead th:nth-child(2):last-child) tbody tr:hover::after{
 background:#f6f5f9
}
/* The matrix uses rules between dates, while a category table runs horizontally. */
.analytics-map-date-table :is(th,td){border-inline-end-color:#ecebee;border-block-end-color:#ecebee}
.analytics-map-date-table :is(th[rowspan],tbody th:first-child){border-inline-end-color:#d4d3d9}
.analytics-map-date-table thead th[colspan]{border-inline-end-color:#d4d3d9}
.analytics-map-date-table tbody tr:last-child>:is(th,td){border-block-end:0}
.analytics-map-board .analytics-map-indicator-group>.analytics-kpi:nth-child(n+2){border:0}
.analytics-map-board .analytics-map-indicator-group>.analytics-kpi:nth-child(n+3){border-inline-start:1px solid #eeeef0}
.analytics-map-board .analytics-map-indicator-group>.analytics-kpi[data-chart-active=true]{position:relative;background:#f9f7fc}
.analytics-content .analytics-map-toolbar-inner>.analytics-date-filter>summary,.analytics-content .analytics-map-view-switch>.button{border-color:transparent;background:#f5f5f7}
.analytics-content .analytics-map-view-switch>.button[aria-pressed=true],.analytics-content .analytics-map-toolbar-inner>.analytics-date-filter[open]>summary{
 border-color:#d4cae6;background:#ece7f8;color:#522ea2
}
.analytics-content .analytics-map-view-switch>.button:hover,.analytics-content .analytics-map-toolbar-inner>.analytics-date-filter>summary:hover{background:#eeedf1}
.dialog-body>.analytics-panel:has(>.analytics-table-wrap){border:0}
.dialog-body>.analytics-panel:has(>.analytics-table-wrap)>.analytics-panel-header{padding-inline:0;border:0}
.analytics-export-short{display:none}
@media(max-width:767px){
 .analytics-content>.analytics-panel:has(>.analytics-table-wrap)>.analytics-panel-header{padding:13px 0 7px}
 .analytics-content .analytics-chart-data .analytics-table-wrap{padding-inline:0}
 .analytics-content>.page-heading .analytics-export-label{display:none}
 .analytics-content>.page-heading .analytics-export-short{display:inline}
 .analytics-content>.page-heading:has([data-analytics-action=view-trends]){gap:4px;margin-bottom:8px}
 .analytics-content>.page-heading .heading-actions:has(>[data-analytics-action=view-trends]){
  display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-start;gap:0 8px;width:100%
 }
 .analytics-content>.page-heading .heading-actions:has(>[data-analytics-action=view-trends])>.button{
  flex:0 0 auto;width:auto;max-width:100%;min-height:44px;padding:4px 1px;gap:4px;white-space:normal
 }
 .analytics-content>.page-heading .heading-actions:has(>[data-analytics-action=view-trends])>.button .ui-icon{width:15px;height:15px}
 .analytics-content>.analytics-filters-compact:not(.analytics-shop-range) .analytics-filter-main{
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:end;gap:7px 8px
 }
 .analytics-content>.analytics-filters-compact:not(.analytics-shop-range) .analytics-filter-main>:is(.form-field,.analytics-filter-detail,.analytics-filter-apply){
  min-width:0;max-width:100%;width:100%;margin:0
 }
 .analytics-content>.analytics-filters-compact:not(.analytics-shop-range) .analytics-filter-main>:is(.analytics-date-filter,.form-field:has([name=source_id]),.analytics-filter-detail[open]){grid-column:1/-1}
 .analytics-content>.analytics-filters-compact:not(.analytics-shop-range) .analytics-filter-main>.form-field>select{width:100%;min-width:0;padding-inline:5px 2px}
}
@media(forced-colors:active){
 .analytics-content[data-analytics-page-view=map] dialog.analytics-indicator-config,
 .analytics-content .analytics-filter-popover,.analytics-content .analytics-currency-list{border:1px solid CanvasText}
 .analytics-content .analytics-filters-compact .analytics-filter-main>:is(.form-field,.analytics-filter-detail)>:is(select,summary),
 .analytics-content .analytics-map-view-switch>.button,.analytics-content .analytics-map-toolbar-inner>.analytics-date-filter>summary{border-color:ButtonText}
 .analytics-content .analytics-kpi[data-chart-active=true],
 .analytics-map-board .analytics-kpi[data-chart-active=true]{outline:1px solid Highlight;outline-offset:-1px}
 .analytics-content .analytics-filter-main :is(select,summary,.button):focus-visible,.analytics-content .analytics-chart-data>summary:focus-visible{outline-color:Highlight}
}
/* Order management */
.order-more{min-width:0;align-self:end}
.order-more summary{width:fit-content;cursor:pointer;min-height:36px;align-content:center;color:#554867;font-size:13px}
.order-more[open],.order-more[open]+.order-filter-actions{grid-column:1/-1}
.order-advanced{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:end;gap:13px;padding-top:8px}
.order-advanced:where(:not(:has([name=fulfillment_status]))){grid-template-columns:repeat(4,minmax(0,1fr))}
.order-table td small:only-of-type:not(:first-child){display:inline-block}.order-table td:nth-child(2)>small{display:block!important}
.order-queue{background:#fff;color:#242331;padding:0 24px 18px;min-width:0}
.order-stages{display:flex;flex-wrap:wrap;gap:0 25px;border-bottom:1px solid #e8e7eb}
.order-stages a{padding:18px 0 13px;color:#514f5b;text-decoration:none;font-size:14px;border-bottom:2px solid transparent}
.order-stages a[aria-current]{color:#5725b5;border-color:#6732c6;font-weight:650}
.order-stages a:hover,.order-record:hover,.order-back:hover,.order-reset:hover{text-decoration:underline}
.order-filters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto auto;align-items:end;gap:13px;padding:20px 0}
.order-filters:has(>.order-more[open]){grid-template-columns:repeat(3,minmax(0,1fr))}
.order-filters label{display:grid;gap:5px;min-width:0}
.order-filters label>span,.order-summary dt{font-size:12px;color:#595764}
.order-filters input,.order-filters select{width:100%;min-width:0;box-sizing:border-box;background:#fff;color:#262133;border:1px solid #c9c7d0;border-radius:0;padding:7px 8px;height:36px;font:inherit;font-size:13px}
.order-filter-actions,.order-pagination,.order-results{display:flex;align-items:center;gap:12px}
.order-filter-actions{min-height:36px;flex-wrap:wrap}
.order-results{padding:10px 0 14px}
.order-results strong,.order-detail-section h3{font-size:17px;font-weight:650}
.order-results span,.order-table small,.order-summary small,.order-pagination span{color:#6b6775;font-size:12px}
.order-table{width:100%;border-collapse:collapse;font-size:13px;table-layout:auto}
.order-table th{background:#f5f4f7;color:#504c59;font-weight:550;text-align:start;font-size:12px}
.order-table :is(th,td){padding:12px 10px;border:0;border-bottom:1px solid #eeedf0;overflow-wrap:anywhere;vertical-align:middle}
.order-table tr:hover td{background:#faf9fc}
.order-table td:first-child>small{display:block;margin-top:3px}
.order-record,.order-back,.order-reset,.order-pagination a{color:#5825ad;text-decoration:none;font-weight:550}
.order-status{display:inline-block;padding:3px 6px;font-size:12px;border-radius:0;line-height:1.3}
.order-status-amber{background:#fff2d8;color:#78500b}.order-status-green{background:#e4f5ee;color:#246348}
.order-status-gray{background:#eeedf3;color:#565063}.order-status-red{background:#ffedec;color:#913a39}
.order-pagination{justify-content:flex-end;padding-top:18px}.order-pagination a{padding:6px}
.order-empty{display:grid;justify-items:center;gap:8px;padding:48px 12px;color:#645e71}
.order-back{display:inline-block;padding:16px 0}.order-queue h2{margin:2px 0 16px;font-size:24px;font-weight:650;overflow-wrap:anywhere}
.order-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;padding:16px;background:#f7f6fa;margin:0}
.order-summary dd{margin:6px 0 0;overflow-wrap:anywhere;font-size:15px;font-weight:550}
.order-detail-section{padding-top:20px}.order-detail-section h3{margin:0 0 12px}.order-detail-section p{color:#696571}
@media(max-width:800px){
 .order-queue{padding-inline:14px}.order-stages{gap:0 14px}.order-stages a{padding:10px 0 8px}
 .order-summary{grid-template-columns:repeat(2,minmax(0,1fr))}
 .order-table,.order-table tbody,.order-table tr,.order-table td{display:block}.order-table thead{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%)}
 .order-table tbody tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px;padding:13px 0;border-top:1px solid #e8e7ec}
 .order-queue .order-table td{padding:0;border:0;min-width:0;height:auto;min-height:0;white-space:normal}.order-table td:before{display:block;content:attr(data-col);font-size:var(--admin-font-floor);color:#625e6d;margin:0 0 3px}
 .order-filters,.order-filters:has(>.order-more[open]),.order-advanced{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 .order-filters>label:first-child,.order-filter-actions:has(.order-reset),.order-advanced>label:has([data-date-shortcut]),
 .order-advanced:not(:has([name=fulfillment_status]))>label:has([name=currency]){grid-column:1/-1}
 .order-filters input,.order-filters select{min-height:44px}
}

/* One range applies to the chart, history and exports. Keep the calendar local to its trigger. */
.analytics-date-filter .analytics-range-popover{width:408px;max-width:calc(100vw - 32px);text-align:start;color:var(--ink)}
.analytics-range-body{display:grid;grid-template-columns:104px minmax(0,1fr)}
.analytics-range-body>.analytics-periods{display:flex;flex-direction:column;align-items:stretch;gap:2px;padding:8px 6px;background:#f7f7f9}
.analytics-range-body>.analytics-periods>.button{min-width:0;min-height:31px;padding:4px 8px;justify-content:flex-start;border:0;background:transparent;box-shadow:none;color:var(--ink);font-weight:400;white-space:normal;text-align:start}
.analytics-range-body>.analytics-periods>.button[aria-pressed=true]{background:var(--button-purple-light);color:var(--button-purple-deep);font-weight:600}
.analytics-range-body>.analytics-periods>.button:hover,.analytics-calendar-day:hover{background:#f1edf9;color:var(--button-purple-deep)}
.analytics-calendar{min-width:0;padding:0 6px 5px}
.analytics-calendar-month{display:flex;justify-content:space-between;align-items:center;padding:0 2px;color:#fff;background:var(--button-purple-deep);margin:0 -6px 3px}
.analytics-calendar-month strong{font-size:13px;font-weight:600}
.analytics-month-arrow,.analytics-calendar-day{display:grid;place-items:center;min-width:0;margin:0;padding:0;box-shadow:none;border:0;background:transparent;color:inherit}
.analytics-month-arrow{width:34px;height:34px}
.analytics-month-arrow:hover{background:rgb(255 255 255 / .16)}
.analytics-month-arrow .ui-icon{width:16px;height:16px}
.analytics-calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));row-gap:2px;text-align:center;font-variant-numeric:tabular-nums}
.analytics-calendar-grid>span{color:var(--muted);font-size:var(--admin-font-floor);line-height:24px}
.analytics-calendar-day{min-height:30px;font-size:12px;line-height:1.1}
.analytics-calendar-day[aria-pressed=true]{background:#f2eefb}
.analytics-calendar-day[data-endpoint=true]{background:var(--button-purple-deep);color:#fff;font-weight:600}
.analytics-calendar-day:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:-2px;box-shadow:inset 0 0 0 4px #fff}
.analytics-month-arrow:focus-visible{outline:2px solid #fff;outline-offset:-3px}
.analytics-range-popover .analytics-date-fields{grid-template-columns:repeat(2,minmax(0,1fr));padding:10px 12px;gap:8px;border-top:1px solid var(--row-rule,#eee)}
.analytics-date-error{color:var(--danger);padding:0 12px 8px;font-size:12px}
.analytics-date-instruction{font-size:var(--admin-font-floor);line-height:15px;color:var(--muted);margin-inline-end:auto}
.analytics-range-popover .analytics-filter-actions{display:flex;justify-content:space-between;align-items:center;gap:8px}
.analytics-map-toolbar-inner>.analytics-date-filter{flex:0 0 auto;min-width:210px}
.analytics-map-toolbar-inner>.analytics-date-filter>summary{font-size:12px}
.analytics-inline-range{margin:0;min-width:0;max-width:100%}
.analytics-traffic-trend .analytics-inline-range .analytics-date-filter{position:static;min-width:0}
.analytics-traffic-trend .analytics-inline-range .analytics-range-popover{position:static;margin-top:4px;max-width:100%}
@media(max-width:767px){
 .analytics-map-toolbar-inner>.analytics-date-filter{grid-column:1/-1;min-width:0}
 .analytics-date-filter .analytics-range-popover{position:static;max-width:100%;width:100%;margin:4px 0 0}
 .analytics-range-body{grid-template-columns:minmax(0,1fr)}
 .analytics-range-body>.analytics-periods{display:flex;flex-direction:row;align-items:stretch;flex-wrap:wrap;gap:2px;padding:4px}
 .analytics-range-body>.analytics-periods>.button{min-height:40px;flex:1 0 auto;justify-content:center;padding:3px 6px}
 .analytics-calendar-day{min-height:36px}
 .analytics-month-arrow,.analytics-filter-popover .analytics-filter-actions .button{min-height:44px}
 .analytics-range-popover .analytics-date-fields{padding:8px;gap:6px}
 .analytics-range-popover input[type=date]{min-width:0;max-width:100%;padding-inline:3px}
 .analytics-traffic-trend-heading .analytics-inline-range{width:100%;order:3}
}

/* Chart-local controls apply the same workspace range as the main filter. */
.analytics-metric-context{display:flex;align-items:baseline;flex-wrap:wrap;gap:1px 6px;margin-block-start:5px;color:#646775;font-size:12px;line-height:1.4}
.analytics-metric-context strong{color:#353641;font-weight:600;font-variant-numeric:tabular-nums}
.analytics-indicator-band .analytics-metric-context{padding-inline-end:22px}
@container analytics-content (max-width:600px){
 .analytics-indicator-band .analytics-metric-context{padding-inline-end:23px;font-size:var(--admin-font-floor);gap:0 4px}
}
[data-chart-date-picker] .analytics-date-filter>summary{border:0;background:var(--surface-inset,#f5f5f7);font-size:12px;scroll-margin-block-start:72px}
[data-chart-date-picker] .analytics-range-popover{inset-inline:auto 0}
.analytics-main-chart-panel>.analytics-panel-header:has([data-chart-date-picker]){border:0;gap:8px 16px}
.analytics-shop-chart-actions:has([data-chart-date-picker]),.analytics-panel-actions:has([data-chart-date-picker]){flex-wrap:wrap}
@media(max-width:767px){
 .analytics-panel-header:has([data-chart-date-picker]),.analytics-map-board-heading:has([data-chart-date-picker]){flex-wrap:wrap}
 .analytics-shop-toolbar:has([data-chart-date-picker]){grid-template-columns:minmax(0,1fr)}
 :is(.analytics-shop-chart-actions,.analytics-panel-actions,.analytics-map-actions):has([data-chart-date-picker]){width:100%;display:flex;flex-wrap:wrap;justify-content:flex-start;min-width:0}
 [data-chart-date-picker]{width:100%}
 [data-chart-date-picker] .analytics-date-filter>summary{min-height:44px}
 [data-chart-date-picker] .analytics-date-filter>summary .analytics-shop-dates{display:flex;flex-wrap:wrap;gap:0 .25em;line-height:1.4}
 [data-chart-date-picker] .analytics-range-popover{width:100%;position:static}
}
/* Keep the exact-value disclosure discoverable by keyboard and assistive technology. */
:is(.analytics-panel-body,.analytics-traffic-chart):not(:has(.adviser-chart-error,.analytics-traffic-unavailable,[data-chart-fallback],.adviser-chart-canvas:focus-visible))+.analytics-chart-data:not([open],:focus-within){
 position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0;
}
@media(forced-colors:active){
 .analytics-calendar-day[aria-pressed=true],.analytics-range-body .button[aria-pressed=true]{outline:1px solid Highlight;outline-offset:-1px}
 .analytics-calendar-day[data-endpoint=true]{background:Highlight;color:HighlightText;forced-color-adjust:none}
}
`;
