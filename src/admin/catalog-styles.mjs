/** Product catalogue surfaces; every selector is scoped to the independent workspace. */
export const CATALOG_STYLES = String.raw`
.catalog-workspace{min-width:0;background:#fff;border:1px solid var(--line);border-radius:0}
.catalog-toolbar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 18px;border-bottom:1px solid var(--line)}
.catalog-search-form{display:flex;align-items:center;gap:6px;flex:1;min-width:0;max-width:580px}
.catalog-search{display:flex;align-items:center;gap:8px;min-width:0;flex:1;border:1px solid var(--line-strong);padding:0 11px;background:#fff}
.catalog-search>.ui-icon{width:17px;height:17px;color:var(--muted);flex:none}
.catalog-search input{min-width:0;min-height:38px;width:100%;padding:8px 0;border:0;background:transparent;box-shadow:none;font-size:13px}
.catalog-search:focus-within{outline:2px solid var(--button-purple-deep);outline-offset:1px}
.catalog-search input:focus{outline:none;box-shadow:none}
.catalog-toolbar-actions,.catalog-view-toggle{display:flex;align-items:center;gap:6px;flex:none}
.catalog-toolbar .button{min-height:38px;font-size:12px}
.catalog-view-toggle .button[aria-pressed=true]{background:var(--button-purple-light);color:var(--button-purple-deep);border-color:var(--button-purple-deep)}
.catalog-mobile-category{display:none}
.catalog-context{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:49px;padding:9px 18px;border-bottom:1px solid var(--line);font-size:12px;color:var(--muted)}
.catalog-context p{margin:0}.catalog-context strong{font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}
.catalog-content-language{margin-left:12px;font-size:var(--admin-font-floor)}
.catalog-selection-summary{display:flex;align-items:center;gap:9px;color:var(--button-purple-deep);font-size:12px}
.catalog-selection-summary[hidden]{display:none}.catalog-selection-summary .button{min-height:30px;padding:4px 7px;font-size:var(--admin-font-floor)}
.catalog-layout{display:grid;grid-template-columns:196px minmax(0,1fr);min-width:0}
.catalog-category-panel{padding:18px 10px;border-right:1px solid var(--line);min-width:0}
.catalog-category-panel h2{font-size:13px;line-height:20px;font-weight:600;margin:0 8px 10px}
.catalog-category-links{display:flex;flex-direction:column;gap:3px}
.catalog-category-links a{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:38px;padding:9px 8px;font-size:12px;line-height:20px;color:var(--muted);text-decoration:none}
.catalog-category-links a>span{min-width:0;overflow-wrap:anywhere}.catalog-category-links small{flex:none;font-size:var(--admin-font-floor);font-variant-numeric:tabular-nums;color:var(--muted)}
.catalog-category-links a:hover{background:hsl(220 19.9999999999999% 97.0588235294118%);color:var(--ink)}
.catalog-category-links a[aria-current=page]{background:hsl(220 15.3846153846154% 94.9019607843137%);color:var(--ink);font-weight:600}
.catalog-category-note{font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);padding:12px 8px 0;margin:0}
.catalog-results{min-width:0;position:relative}
.catalog-table-scroll{width:100%;max-height:min(680px,calc(100dvh - 290px));min-height:240px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;position:relative}
.catalog-table{border-collapse:separate;border-spacing:0;width:100%;min-width:730px;table-layout:auto}
.catalog-table th{position:sticky;top:0;z-index:3;background:hsl(220 25.0000000000004% 98.4313725490196%);border-bottom:1px solid var(--line);font-size:var(--admin-font-floor);font-weight:500;line-height:18px;text-align:left;padding:11px 14px;color:var(--muted);white-space:nowrap}
.catalog-table td{border-bottom:1px solid var(--line);padding:15px 14px;vertical-align:middle;font-size:13px;line-height:20px;color:var(--ink);background:#fff}
.catalog-table tbody tr:last-child td{border-bottom:0}
.catalog-table tbody tr:hover td{background:hsl(220 25.0000000000004% 98.4313725490196%)}
.catalog-table tbody tr[data-selected=true] td{background:#f4f2f8}
.catalog-table .catalog-selection-cell{width:44px;min-width:44px;padding:0;background:#fff}
.catalog-table th.catalog-selection-cell{background:hsl(220 25.0000000000004% 98.4313725490196%)}
.catalog-select-target{display:flex;align-items:center;justify-content:center;width:44px;min-height:44px;margin:0;cursor:pointer;flex:none}
.catalog-select-target input{width:16px;height:16px;min-height:16px;padding:0;margin:0;accent-color:var(--button-purple-deep)}
.catalog-product-cell{min-width:320px;max-width:600px}.catalog-product-identity{display:flex;align-items:center;gap:14px;min-width:0}
.catalog-preview-link{padding:0;border:0;background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer;min-width:0}
.catalog-preview-link:hover{color:var(--button-purple-deep)}
.catalog-thumbnail-button{display:block;flex:none}.catalog-image{display:flex;align-items:center;justify-content:center;position:relative;width:72px;height:72px;background:hsl(220 27.2727272727271% 97.843137254902%);border:1px solid hsl(220 19.9999999999999% 94.1176470588235%);overflow:hidden}
.catalog-image img{display:block;max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain;padding:5px}
.catalog-image img[hidden],.catalog-image-missing[hidden]{display:none}
.catalog-image-missing{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;max-width:100%;padding:6px;font-size:var(--admin-font-floor);line-height:15px;color:var(--muted);text-align:center}
.catalog-image-missing .ui-icon{width:22px;height:22px;opacity:.65}
.catalog-product-category{display:none}
.catalog-product-copy{flex:1;min-width:0}.catalog-product-title{display:block;max-width:100%;font-size:15px;line-height:22px;font-weight:600;overflow-wrap:anywhere}
.catalog-model{display:block;margin:4px 0 0;font:var(--admin-font-floor)/18px var(--font-mono);color:var(--muted);overflow-wrap:anywhere}
.catalog-row-description{max-width:480px;margin:5px 0 0;font-size:12px;line-height:19px;color:var(--muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.catalog-category-cell{min-width:150px;max-width:190px;color:var(--muted)!important}
.catalog-spec-cell{min-width:190px;max-width:280px}.catalog-spec-summary{margin:0;font-size:var(--admin-font-floor);line-height:18px}
.catalog-spec-summary>div{margin-bottom:5px}.catalog-spec-summary>div:last-child{margin-bottom:0}.catalog-spec-summary dt{color:var(--muted);font-weight:400}.catalog-spec-summary dd{color:var(--ink);margin:0;overflow-wrap:anywhere}
.catalog-table .catalog-action-cell{position:sticky;right:0;z-index:2;width:44px;min-width:44px;padding:0;border-left:1px solid var(--line)}
.catalog-table th.catalog-action-cell{z-index:4;background:hsl(220 25.0000000000004% 98.4313725490196%)}
.catalog-open-button{display:flex;align-items:center;justify-content:center;width:44px;min-height:44px;text-align:center;color:var(--muted)}
.catalog-open-button>.ui-icon{width:18px;height:18px}
.catalog-product-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding:18px;min-width:0}
.catalog-product-card{position:relative;min-width:0;border:1px solid var(--line);background:#fff}
.catalog-product-card>.catalog-select-target{position:absolute;z-index:2;top:2px;left:2px;background:#ffffffeb}
.catalog-product-card[data-selected=true]{border-color:var(--button-purple-deep);box-shadow:inset 0 0 0 1px var(--button-purple-deep)}
.catalog-card-image{display:block;width:100%}.catalog-card-image .catalog-image{width:100%;height:190px;border:0;border-bottom:1px solid var(--line);background:hsl(220 25.0000000000004% 98.4313725490196%)}.catalog-card-image img{padding:18px}
.catalog-card-copy{padding:15px 16px 10px}.catalog-card-category{font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);margin:0 0 7px}.catalog-card-copy .catalog-product-title{font-size:15px;line-height:22px;min-height:44px}
.catalog-card-description{font-size:12px;line-height:20px;color:var(--muted);margin:8px 0 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:40px}
.catalog-card-footer{display:flex;align-items:center;justify-content:flex-end;gap:10px;padding:3px 6px 3px 16px;font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);border-top:1px solid var(--line)}
.catalog-card-preview{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:36px;padding:8px 10px;font-size:12px;color:var(--button-purple-deep)}.catalog-card-preview>.ui-icon{width:16px;height:16px}
.catalog-pagination{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:62px;padding:12px 16px;border-top:1px solid var(--line);font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}
.catalog-pagination>div{display:flex;align-items:center;gap:9px}.catalog-pagination .button{min-height:34px;font-size:var(--admin-font-floor)}.catalog-pagination .button>span{display:none}
.catalog-capability-note{padding:12px 18px;margin:0;border-top:1px solid var(--line);font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.catalog-loading,.catalog-empty{min-height:280px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:32px;text-align:center}.catalog-loading p,.catalog-empty p{margin:0;font-size:13px;line-height:21px;color:var(--muted)}
.catalog-empty h2{font-size:18px;line-height:26px}.catalog-empty .button{margin-top:4px}
.catalog-loading-tail{display:flex;align-items:center;justify-content:center;gap:14px;padding:18px;font-size:12px;color:var(--muted);border-top:1px solid var(--line)}
.catalog-update-note{margin:0;padding:9px 16px;background:hsl(220 25.0000000000004% 98.4313725490196%);color:var(--muted);font-size:var(--admin-font-floor);line-height:18px;border-bottom:1px solid var(--line)}
.catalog-error{margin:14px 16px;padding:14px;border:1px solid #e7c9ce;background:#fffafb;color:var(--danger);font-size:13px;line-height:21px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}.catalog-error p{flex:1 1 100%;margin:0}
.catalog-inline-error{font-size:var(--admin-font-floor);line-height:18px;color:var(--danger);padding:0 8px}.catalog-muted{font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.catalog-preview{width:min(920px,calc(100vw - 48px));max-width:calc(100vw - 24px);max-height:calc(100dvh - 64px);margin:auto;padding:0;border:1px solid var(--line);border-radius:var(--radius-lg);color:var(--ink);background:#fff;overflow:hidden;box-shadow:var(--shadow-dialog)}
.catalog-preview[open]{display:flex;flex-direction:column;animation:workspace-dialog-enter var(--motion-fast) var(--ease)}
.catalog-preview::backdrop{background:hsl(220 28.8888888888889% 8.8235294117647% / .22);backdrop-filter:none}
.catalog-preview-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;padding:20px 24px;border-bottom:1px solid var(--line);flex:none}.catalog-preview-heading>div{min-width:0}.catalog-preview-heading p{font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);margin:0 0 5px}.catalog-preview-heading h2{font-size:21px;line-height:28px;font-weight:600;margin:0;overflow-wrap:anywhere}.catalog-preview-heading>.icon-button{flex:none}
.catalog-preview-body{flex:1 1 auto;padding:24px;min-height:0;overflow:auto;overscroll-behavior:contain}.catalog-preview-product{display:grid;grid-template-columns:minmax(180px,280px) minmax(0,1fr);gap:28px;align-items:start}.catalog-preview-product .catalog-image{width:100%;height:240px}.catalog-preview-product img{padding:20px}.catalog-preview-category{font-size:12px;line-height:20px;color:var(--muted);margin:0 0 10px}.catalog-preview-description{font-size:14px;line-height:24px;margin:0;white-space:pre-line;overflow-wrap:anywhere}
.catalog-product-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}.catalog-product-tags>span{font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);border:1px solid var(--line);padding:3px 6px}
.catalog-preview-specs{margin-top:24px}.catalog-preview-specs h3{font-size:14px;line-height:22px;margin:0 0 12px;font-weight:600}.catalog-preview-specs dl{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;border-top:1px solid var(--line);border-left:1px solid var(--line)}.catalog-preview-specs dl>div{padding:12px 14px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);min-width:0}.catalog-preview-specs dt{font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}.catalog-preview-specs dd{font-size:13px;line-height:21px;margin:4px 0 0;overflow-wrap:anywhere}.catalog-preview-body>.catalog-capability-note{padding:16px 0 0;margin-top:20px}
.catalog-preview-footer{display:flex;align-items:center;justify-content:space-between;gap:14px;flex:none;padding:12px 24px;border-top:1px solid var(--line);font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}.catalog-preview-footer>div{display:flex;gap:6px}.catalog-preview-footer .button{min-height:36px;font-size:12px}.catalog-preview-loading{display:flex;min-height:260px;align-items:center;justify-content:center;flex-direction:column;gap:14px;font-size:13px;color:var(--muted)}
.catalog-workspace :focus-visible,.catalog-preview :focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:2px}
@media(max-width:1200px){.catalog-product-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.catalog-toolbar{gap:10px;flex-wrap:wrap}.catalog-search-form{max-width:none}.catalog-layout{grid-template-columns:170px minmax(0,1fr)}}
@media(max-width:900px){.catalog-layout{display:block}.catalog-category-panel{display:none}.catalog-mobile-category{display:block;min-width:0;flex:1}.catalog-mobile-category select{width:100%;min-width:0;max-width:100%;min-height:40px;font-size:12px}.catalog-toolbar-actions{margin-left:auto}.catalog-search-form{flex-basis:100%}.catalog-context{align-items:flex-start;flex-wrap:wrap}.catalog-context p{display:flex;align-items:baseline;flex-wrap:wrap;gap:5px}.catalog-content-language{margin-left:8px}.catalog-product-cell{min-width:300px}.catalog-table-scroll{max-height:65dvh}.catalog-preview-product{grid-template-columns:220px minmax(0,1fr);gap:20px}}
@media(max-width:767px){.catalog-toolbar{padding:12px;gap:8px}.catalog-toolbar .button,.catalog-toolbar select,.catalog-search input{min-height:44px}.catalog-search-form{width:100%;gap:6px}.catalog-search-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}.catalog-search-form>.button{position:relative;width:44px;min-width:44px;height:44px;padding:12px}.catalog-mobile-category{flex:1 1 100%;width:100%}.catalog-toolbar-actions{width:100%;justify-content:space-between}.catalog-view-toggle .button{min-width:80px}.catalog-context{padding:10px 12px;font-size:var(--admin-font-floor);gap:8px}.catalog-content-language{font-size:var(--admin-font-floor);line-height:17px;margin-left:0;flex-basis:100%}.catalog-selection-summary{width:100%;justify-content:space-between;font-size:var(--admin-font-floor)}.catalog-selection-summary .button{min-height:44px}.catalog-table{min-width:0;width:100%;table-layout:fixed}.catalog-category-heading,.catalog-spec-heading,.catalog-table .catalog-category-cell,.catalog-table .catalog-spec-cell{display:none}.catalog-table th{padding:10px 12px}.catalog-table td{padding:12px}.catalog-table .catalog-selection-cell{padding:0}.catalog-product-cell{position:sticky;left:44px;z-index:2;width:auto;min-width:0;max-width:none}.catalog-product-heading{left:44px;z-index:4!important}.catalog-product-identity{gap:9px}.catalog-image{width:52px;height:52px}.catalog-image img{padding:3px}.catalog-product-title{font-size:13px;line-height:20px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.catalog-model{font-size:var(--admin-font-floor);line-height:16px;margin-top:3px}.catalog-product-category{display:block;max-width:100%;margin:3px 0 0;font-size:var(--admin-font-floor);line-height:16px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.catalog-row-description{display:none}.catalog-table .catalog-action-cell{padding:0;z-index:3}.catalog-table th.catalog-action-cell{z-index:5}.catalog-product-grid{padding:12px;gap:12px}.catalog-card-image .catalog-image{height:155px}.catalog-card-copy{padding:12px 12px 9px}.catalog-card-copy .catalog-product-title{font-size:14px;line-height:21px;min-height:42px}.catalog-card-description{font-size:var(--admin-font-floor);line-height:18px;min-height:36px}.catalog-card-footer{padding-left:12px}.catalog-pagination{padding:10px 12px;gap:8px;font-size:var(--admin-font-floor);flex-wrap:wrap}.catalog-pagination .button{width:44px;height:44px;min-height:44px;padding:12px}.catalog-capability-note{padding:10px 12px;font-size:var(--admin-font-floor);line-height:17px}.catalog-empty,.catalog-loading{padding:28px 18px;min-height:240px}.catalog-preview{width:calc(100vw - 24px);max-height:calc(100dvh - 24px)}.catalog-preview-heading{padding:16px;gap:12px}.catalog-preview-heading h2{font-size:18px;line-height:25px}.catalog-preview-heading .icon-button{width:44px;min-height:44px}.catalog-preview-body{padding:16px}.catalog-preview-product{grid-template-columns:1fr;gap:16px}.catalog-preview-product .catalog-image{height:210px;max-width:320px;margin:auto}.catalog-preview-description{font-size:13px;line-height:22px}.catalog-preview-specs{margin-top:20px}.catalog-preview-specs dl{grid-template-columns:1fr}.catalog-preview-footer{padding:10px 16px;flex-wrap:wrap;gap:8px}.catalog-preview-footer>div{width:100%;justify-content:space-between}.catalog-preview-footer .button{min-height:44px;font-size:var(--admin-font-floor)}.catalog-preview-loading{min-height:230px}}
@media(max-width:480px){.catalog-product-grid{grid-template-columns:1fr}.catalog-card-image .catalog-image{height:210px}.catalog-card-copy .catalog-product-title{-webkit-line-clamp:3;min-height:0}.catalog-card-description{min-height:0}}
@media(pointer:coarse){.catalog-workspace button:not(.catalog-product-title):not(.catalog-thumbnail-button):not(.catalog-card-image),.catalog-workspace select,.catalog-search input,.catalog-preview button{min-height:44px}.catalog-category-links a{min-height:44px}.catalog-open-button{min-width:44px}}
@media(prefers-reduced-motion:reduce){.catalog-workspace *,.catalog-workspace *::before,.catalog-workspace *::after,.catalog-preview,.catalog-preview *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
.catalog-comparison-limit{font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);max-width:280px}
.catalog-selection-summary{flex-wrap:wrap}
.catalog-compare{width:min(1240px,calc(100vw - 48px));max-width:calc(100vw - 24px);max-height:calc(100dvh - 48px);padding:0;margin:auto;border:1px solid var(--line);border-radius:var(--radius-lg);background:#fff;color:var(--ink);overflow:hidden;box-shadow:var(--shadow-dialog)}
.catalog-compare[data-count="1"]{width:min(620px,calc(100vw - 48px))}
.catalog-compare[data-count="2"]{width:min(900px,calc(100vw - 48px))}
.catalog-compare[open]{display:flex;flex-direction:column}
.catalog-compare::backdrop{background:hsl(220 28.8888888888889% 8.8235294117647% / .20);backdrop-filter:none}
.catalog-compare-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex:none;padding:18px 22px;border-bottom:1px solid var(--line)}
.catalog-compare-heading>div{min-width:0}
.catalog-compare-heading p{font-size:var(--admin-font-floor);line-height:17px;color:var(--muted);margin:0 0 4px}
.catalog-compare-heading h2{font-size:21px;line-height:28px;font-weight:600;margin:0;overflow-wrap:anywhere}
.catalog-compare-heading>.icon-button{flex:none}
.catalog-compare-scroll{flex:1 1 auto;position:relative;min-width:0;min-height:0;max-width:100%;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;background:#fff}
.catalog-compare-table{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0;font-size:12px;line-height:20px}
.catalog-compare-table[data-count="1"]{min-width:380px}.catalog-compare-table[data-count="2"]{min-width:610px}.catalog-compare-table[data-count="3"]{min-width:840px}.catalog-compare-table[data-count="4"]{min-width:1070px}.catalog-compare-table[data-count="5"]{min-width:1300px}.catalog-compare-table[data-count="6"]{min-width:1530px}
.catalog-compare-table th,.catalog-compare-table td{padding:12px 15px;vertical-align:top;text-align:left;font-weight:400;white-space:normal;overflow-wrap:anywhere;border-right:1px solid var(--line);border-bottom:1px solid var(--line);background:#fff}
.catalog-compare-table tr>*:last-child{border-right:0}
.catalog-compare-table .catalog-compare-property{width:150px;min-width:150px;position:sticky;left:0;z-index:1;font-size:var(--admin-font-floor);line-height:19px;font-weight:550;background:hsl(220 23.076923076923% 97.4509803921569%)}
.catalog-compare-table thead .catalog-compare-property{vertical-align:bottom}
.catalog-compare-product{display:flex;flex-direction:column;gap:4px;align-items:flex-start;min-width:0}
.catalog-compare-product .catalog-image{width:100%;height:150px;max-width:240px;margin-bottom:5px}
.catalog-compare-product img{padding:10px}
.catalog-compare-product>strong{font-size:13px;line-height:20px;font-weight:600;overflow-wrap:anywhere}
.catalog-compare-product .catalog-model{font-size:var(--admin-font-floor);line-height:17px}
.catalog-compare-product>small{font-size:var(--admin-font-floor);line-height:16px;color:var(--muted);overflow-wrap:anywhere}
.catalog-compare-progress{display:flex;flex-direction:column;gap:8px;align-items:flex-start;font-size:var(--admin-font-floor);color:var(--muted)}
.catalog-compare-progress .loading-bar{width:70px;max-width:100%}
.catalog-compare-muted,.catalog-compare-missing{color:var(--muted);font-size:var(--admin-font-floor)}
.catalog-compare-error{font-size:var(--admin-font-floor);line-height:18px;color:var(--danger)}.catalog-compare-error p{margin:0 0 7px}
.catalog-compare-table [data-catalog-compare-retry]{font-size:var(--admin-font-floor);min-height:32px;max-width:100%;padding:5px 8px;margin-top:7px}
.catalog-compare-table [data-catalog-compare-retry][aria-disabled=true]{opacity:.6;cursor:progress}
.catalog-compare-footer{display:flex;align-items:center;justify-content:space-between;gap:16px;flex:none;padding:12px 22px;border-top:1px solid var(--line);background:#fff}
.catalog-compare-footer>div{min-width:0;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.catalog-compare-footer [data-catalog-compare-progress]{font-variant-numeric:tabular-nums;color:var(--ink)}
.catalog-compare-footer p{margin:3px 0 0;overflow-wrap:anywhere}
.catalog-compare-footer>.button{flex:none;min-height:36px;font-size:12px}
.catalog-compare :focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:2px}
.catalog-compare-scroll:focus-visible{outline-offset:-2px}
@media(max-width:767px){
 .catalog-selection-summary>.button{min-height:44px}
 .catalog-comparison-limit{max-width:none;flex-basis:100%}
 .catalog-compare,.catalog-compare[data-count="1"],.catalog-compare[data-count="2"]{width:calc(100vw - 24px);max-height:calc(100dvh - 24px)}
 .catalog-compare-heading{padding:14px 16px;gap:10px}.catalog-compare-heading h2{font-size:18px;line-height:25px}.catalog-compare-heading>.icon-button{width:44px;min-height:44px}
 .catalog-compare-table th,.catalog-compare-table td{padding:10px 11px}
 .catalog-compare-table .catalog-compare-property{width:110px;min-width:110px;font-size:var(--admin-font-floor);line-height:18px}
 .catalog-compare-table[data-count="1"]{min-width:330px}.catalog-compare-table[data-count="2"]{min-width:550px}.catalog-compare-table[data-count="3"]{min-width:770px}.catalog-compare-table[data-count="4"]{min-width:990px}.catalog-compare-table[data-count="5"]{min-width:1210px}.catalog-compare-table[data-count="6"]{min-width:1430px}
 .catalog-compare-product .catalog-image{height:120px}.catalog-compare-product>strong{font-size:12px;line-height:19px}
 .catalog-compare-table [data-catalog-compare-retry]{min-height:44px}
 .catalog-compare-footer{padding:10px 16px;gap:10px;flex-wrap:wrap}.catalog-compare-footer>.button{min-height:44px}
}
@media(max-height:600px){.catalog-compare-product .catalog-image{height:90px}}
@media(pointer:coarse){.catalog-compare button{min-height:44px}}
@media(prefers-reduced-motion:reduce){.catalog-compare,.catalog-compare *,.catalog-compare *::before,.catalog-compare *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

/* Original-image inspection stays inside the existing product dialog. */
.catalog-preview-image{min-width:0}.catalog-preview-image>.button{margin-top:9px;min-height:36px;font-size:12px}
.catalog-photo-absent{font-size:var(--admin-font-floor);line-height:18px;margin:8px 0 0;color:var(--muted)}
.catalog-preview[data-catalog-photo-mode=true]{width:min(1100px,calc(100vw - 48px));height:min(800px,calc(100dvh - 48px));max-height:calc(100dvh - 48px)}
.catalog-photo-body{display:flex;flex:1 1 auto;flex-direction:column;min-width:0;min-height:0;overflow:hidden}
.catalog-photo-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px 18px;flex:none;padding:10px 18px;border-bottom:1px solid var(--line)}
.catalog-photo-size-options{display:flex;gap:6px;flex:none}.catalog-photo-size-options .button{min-height:36px;font-size:12px}
.catalog-photo-size-options [aria-pressed=true]{background:var(--button-purple-light);color:var(--button-purple-deep);border-color:var(--button-purple-deep)}
.catalog-photo-metadata{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:flex-end;gap:4px 14px;min-width:0;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.catalog-photo-metadata>span{overflow-wrap:anywhere}.catalog-photo-metadata>strong{font-weight:550;color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}
.catalog-photo-viewport{display:flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;min-height:100px;position:relative;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;background:hsl(220 15.7894736842105% 96.2745098039216%)}
.catalog-photo-viewport>img{display:block;flex:none;width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain;padding:0;border:0}
.catalog-photo-viewport[data-size=actual]{display:block}.catalog-photo-viewport[data-size=actual]>img{width:auto;height:auto;max-width:none;max-height:none;margin:0}
.catalog-photo-feedback{max-width:440px;margin:auto;padding:18px;text-align:center;font-size:12px;line-height:20px;color:var(--muted)}
.catalog-photo-feedback p{margin:0}.catalog-photo-feedback .button{margin-top:10px;min-height:36px;font-size:12px}
.catalog-photo-viewport [hidden],.catalog-photo-footer [hidden],.catalog-photo-body [hidden]{display:none!important}
.catalog-photo-address-fallback{flex:none;padding:10px 18px;border-top:1px solid var(--line);background:#fff}
.catalog-photo-address-fallback label{display:block;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted);margin-bottom:5px}
.catalog-photo-address-fallback input{display:block;width:100%;min-width:0;min-height:36px;font-size:12px;padding:7px 9px;border:1px solid var(--line);background:#fff;border-radius:var(--radius-sm)}
.catalog-photo-footer{display:flex;align-items:center;justify-content:space-between;gap:10px 18px;flex:none;min-width:0;padding:12px 18px;border-top:1px solid var(--line);background:#fff}
.catalog-photo-footer>div:first-child{min-width:0;font-size:var(--admin-font-floor);line-height:18px;color:var(--muted)}
.catalog-photo-footer [data-catalog-photo-copy-status]{margin:3px 0 0;overflow-wrap:anywhere}.catalog-photo-footer [data-catalog-photo-copy-status]:empty{display:none}
.catalog-photo-actions{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:6px;min-width:0;flex:none}
.catalog-photo-actions .button{font-size:12px;min-height:36px}.catalog-photo-actions a.button{text-decoration:none}
.catalog-photo-viewport:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:-2px}
.catalog-photo-address-fallback input:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:1px}
@media(max-width:767px){
 .catalog-preview-image>.button{min-height:44px}
 .catalog-preview[data-catalog-photo-mode=true]{width:calc(100vw - 24px);height:calc(100dvh - 24px);max-height:calc(100dvh - 24px)}
 .catalog-photo-toolbar{align-items:flex-start;flex-wrap:wrap;padding:9px 12px;gap:8px}
 .catalog-photo-size-options .button{min-height:44px}.catalog-photo-metadata{flex-basis:100%;justify-content:space-between;gap:3px 9px;font-size:var(--admin-font-floor)}
 .catalog-photo-footer{align-items:stretch;flex-direction:column;padding:10px 12px;gap:7px}
 .catalog-photo-actions{justify-content:flex-start;flex-wrap:wrap;flex:none}.catalog-photo-actions .button{min-height:44px;font-size:var(--admin-font-floor);padding:9px 10px}
 .catalog-photo-address-fallback{padding:9px 12px}.catalog-photo-address-fallback input,.catalog-photo-feedback .button{min-height:44px}
}
@media(pointer:coarse){.catalog-preview-image>.button,.catalog-photo-size-options .button,.catalog-photo-actions .button,.catalog-photo-address-fallback input,.catalog-photo-feedback .button{min-height:44px}}

/* Catalogue management: full-width filters, result tools, and recorded product rows. */
.catalog-page-top{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:20px;min-width:0}
.catalog-page-top>.page-heading{margin:0;min-width:0;padding:0}.catalog-page-actions{flex:none}.catalog-page-actions .button{min-height:38px;font-size:12px}
.catalog-workspace{border:0;background:transparent}
.catalog-filter-panel{background:#fff;border:1px solid var(--line);margin-bottom:20px;min-width:0}
.catalog-scope-tabs{display:flex;align-items:center;gap:24px;min-height:58px;padding:0 22px;border-bottom:1px solid var(--line);font-size:13px;line-height:20px;flex-wrap:wrap}
.catalog-scope-tabs>a{display:inline-flex;align-items:center;gap:7px;min-height:58px;color:var(--muted);text-decoration:none;border-bottom:2px solid transparent;padding:17px 0 15px}
.catalog-scope-tabs>a[aria-current=page]{border-bottom-color:var(--button-purple-deep);color:var(--button-purple-deep);font-weight:600}
.catalog-scope-tabs>a>span{font-size:12px;font-variant-numeric:tabular-nums}.catalog-filtered-scope{color:var(--ink)}.catalog-filtered-scope>strong{font-weight:600;font-variant-numeric:tabular-nums}
.catalog-readonly-label{margin-left:auto;color:var(--muted);font-size:var(--admin-font-floor);white-space:nowrap}
.catalog-filter-panel .catalog-toolbar{padding:18px 22px 16px;border:0;gap:14px;align-items:flex-end;flex-wrap:wrap}
.catalog-filter-panel .catalog-search-form{flex:1 1 440px;max-width:none;gap:8px}.catalog-filter-panel .catalog-search{min-height:40px;border-color:var(--line-strong)}
.catalog-filter-panel .catalog-search input{min-height:38px;font-size:13px}.catalog-filter-panel .catalog-search-form>.button{min-height:40px;font-size:12px;padding:8px 15px;flex:none}
.catalog-filter-category{display:flex;flex-direction:column;gap:5px;flex:0 1 280px;min-width:170px;font-size:var(--admin-font-floor);line-height:17px;color:var(--muted)}
.catalog-filter-category select{width:100%;min-width:0;min-height:40px;max-width:100%;border:1px solid var(--line-strong);background:#fff;padding:8px 10px;font:inherit;font-size:12px;color:var(--ink)}
.catalog-breakdown{border-top:1px solid var(--line);font-size:12px;min-width:0}.catalog-breakdown>summary{display:flex;align-items:center;gap:7px;min-height:38px;padding:9px 22px;color:var(--muted);cursor:pointer;list-style:none}
.catalog-breakdown>summary::-webkit-details-marker{display:none}.catalog-breakdown>summary>.ui-icon{width:14px;height:14px;flex:none}.catalog-breakdown>summary>small{font-size:var(--admin-font-floor);margin-left:3px;font-variant-numeric:tabular-nums}
.catalog-breakdown[open]>summary{color:var(--ink);background:hsl(220 25.0000000000004% 98.4313725490196%)}.catalog-breakdown:not([open])>.catalog-category-panel{display:none}
.catalog-breakdown .catalog-category-panel{border:0;border-top:1px solid var(--line);padding:14px 18px;max-height:280px;overflow:auto;overscroll-behavior:contain}
.catalog-breakdown .catalog-category-panel h2{font-size:12px;margin:0 8px 8px}.catalog-breakdown .catalog-category-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px 18px}
.catalog-breakdown .catalog-category-links a{min-height:34px;padding:6px 8px;font-size:12px}.catalog-breakdown .catalog-category-note{padding-top:10px;font-size:var(--admin-font-floor)}
.catalog-result-panel{background:#fff;border:1px solid var(--line);min-width:0}
.catalog-result-controls{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:14px 20px;min-height:70px;border-bottom:1px solid var(--line)}
.catalog-result-count{display:flex;align-items:baseline;gap:6px;font-size:12px;line-height:19px;color:var(--muted);white-space:nowrap}.catalog-result-count>strong{font-size:14px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}
.catalog-result-controls>.catalog-toolbar-actions{display:flex;align-items:flex-end;flex-wrap:wrap;gap:9px;margin-left:auto;min-width:0;flex:0 1 auto}
.catalog-sort-label,.catalog-limit-label{display:flex;flex-direction:column;gap:4px;font-size:var(--admin-font-floor);line-height:15px;color:var(--muted);min-width:0}
.catalog-sort-label select,.catalog-limit-label select{font:inherit;font-size:12px;color:var(--ink);min-height:34px;max-width:100%;padding:6px 8px;border:1px solid var(--line);background:#fff}
.catalog-sort-label{width:170px}.catalog-limit-label{width:64px}
.catalog-result-controls .catalog-view-toggle .button{min-height:34px;min-width:0;padding:6px 9px;font-size:var(--admin-font-floor)}.catalog-view-toggle .ui-icon{width:15px;height:15px}
.catalog-result-controls .catalog-selection-summary{order:3;flex-basis:100%;padding-top:10px;border-top:1px solid var(--line);justify-content:flex-start;gap:9px}
.catalog-result-controls .catalog-selection-summary[hidden]{display:none}.catalog-result-controls .catalog-selection-summary .button{min-height:34px;font-size:var(--admin-font-floor)}
.catalog-result-controls .catalog-selection-summary [data-catalog-selection-count]{font-size:12px}.catalog-comparison-limit{font-size:var(--admin-font-floor);color:var(--muted)}
.catalog-fields-dialog{width:min(580px,calc(100vw - 32px));max-height:calc(100dvh - 48px);padding:0;margin:auto;background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:var(--radius-lg);overflow:hidden;box-shadow:var(--shadow-dialog)}
.catalog-fields-dialog[open]{display:flex;flex-direction:column}.catalog-fields-dialog::backdrop{background:hsl(220 28.8888888888889% 8.8235294117647% / .20);backdrop-filter:none}
.catalog-fields-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 24px;border-bottom:1px solid var(--line);flex:none}
.catalog-fields-heading h2{font-size:18px;line-height:26px;font-weight:600;margin:0}.catalog-fields-heading>.icon-button{flex:none}
.catalog-fields-form{display:flex;flex:1;flex-direction:column;min-height:0}.catalog-fields-body{padding:20px 24px;min-height:0;overflow:auto}
.catalog-fields-body>p{font-size:12px;line-height:20px;color:var(--muted);margin:0 0 16px}.catalog-fields-body fieldset{margin:0;padding:0;border:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 20px}
.catalog-fields-body label{display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-height:42px;cursor:pointer;font-size:13px;line-height:20px}
.catalog-fields-body input{width:16px;height:16px;min-height:16px;accent-color:var(--button-purple-deep)}.catalog-fields-body label:has(input[disabled]){color:var(--muted);cursor:default}
.catalog-fields-body label small{font-size:var(--admin-font-floor);line-height:16px;color:var(--muted);margin-left:24px;flex-basis:100%;margin-top:-7px}
.catalog-fields-body .catalog-fields-mobile-note{display:none}.catalog-fields-footer{display:flex;justify-content:flex-end;gap:8px;padding:14px 24px;border-top:1px solid var(--line);flex:none}
.catalog-fields-footer>.button{min-height:36px;font-size:12px}.catalog-fields-dialog :focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:2px}
.catalog-table-scroll{padding:0 18px 12px;background:hsl(220 23.076923076923% 97.4509803921569%);max-height:min(720px,calc(100dvh - 320px));min-height:240px}
.catalog-table{border-collapse:separate;border-spacing:0 8px;background:hsl(220 23.076923076923% 97.4509803921569%)}
.catalog-table th{padding:11px 14px;background:hsl(220 23.076923076923% 97.4509803921569%);border-bottom:0;font-size:var(--admin-font-floor);color:hsl(220 10.8910891089109% 39.6078431372549%)}
.catalog-table td{padding:16px 14px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:#fff}
.catalog-table tbody tr:last-child td{border-bottom:1px solid var(--line)}.catalog-table tbody tr>td:first-child{border-left:1px solid var(--line)}.catalog-table tbody tr>td:last-child{border-right:1px solid var(--line)}
.catalog-table th.catalog-selection-cell,.catalog-table th.catalog-action-cell{background:hsl(220 23.076923076923% 97.4509803921569%)}
.catalog-product-cell{min-width:320px;max-width:660px}.catalog-image{width:64px;height:64px;background:#fff;border-color:var(--line)}
.catalog-product-identity{gap:13px}.catalog-product-title{font-size:14px;line-height:21px;font-weight:550;color:var(--button-purple-deep)}
.catalog-model{margin-top:4px;font-size:var(--admin-font-floor);line-height:17px}.catalog-product-id{font:var(--admin-font-floor)/16px var(--font-mono);color:var(--muted);margin:1px 0 0;overflow-wrap:anywhere}
.catalog-row-description{-webkit-line-clamp:1;font-size:var(--admin-font-floor);line-height:18px;margin-top:4px}
.catalog-table .catalog-action-cell{width:96px;min-width:96px;border-left:0}.catalog-open-button{width:96px;gap:5px;font-size:12px;color:var(--button-purple-deep)}
.catalog-open-button>.ui-icon{width:15px;height:15px}.catalog-workspace:not([data-columns*="category"]) .catalog-category-heading,.catalog-workspace:not([data-columns*="category"]) .catalog-category-cell,.catalog-workspace:not([data-columns*="specs"]) .catalog-spec-heading,.catalog-workspace:not([data-columns*="specs"]) .catalog-spec-cell{display:none}
.catalog-product-grid{padding:20px;gap:18px;background:hsl(220 23.076923076923% 97.4509803921569%)}.catalog-product-card{border-color:var(--line)}
.catalog-card-image .catalog-image{background:#fff;height:200px}.catalog-card-copy .catalog-product-title{font-size:14px;line-height:21px;font-weight:550}
.catalog-card-copy{padding:15px 16px 12px}.catalog-card-description{font-size:var(--admin-font-floor);line-height:19px}.catalog-card-footer{background:#fff;padding:5px 8px}
.catalog-workspace>.catalog-capability-note{padding:10px 2px;border:0;font-size:var(--admin-font-floor);line-height:17px;color:var(--muted)}
.catalog-pagination{min-height:56px;padding:10px 20px;background:#fff;font-size:var(--admin-font-floor)}.catalog-pagination>div{gap:7px}
.catalog-workspace summary:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:2px}
@media(max-width:1200px){.catalog-result-controls>.catalog-toolbar-actions{gap:7px}.catalog-breakdown .catalog-category-links{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:900px){.catalog-filter-panel .catalog-toolbar{gap:12px}.catalog-filter-panel .catalog-search-form{flex-basis:100%}.catalog-filter-category{flex:1 1 100%;width:100%;min-width:0}.catalog-result-controls>.catalog-toolbar-actions{margin-left:0;flex-basis:100%;justify-content:flex-start}.catalog-breakdown .catalog-category-panel{display:block}}
@media(max-width:767px){
 .catalog-page-top{align-items:flex-start;margin-bottom:15px;gap:10px}.catalog-page-actions .button{min-height:44px;width:44px;padding:11px}.catalog-page-actions .button>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
 .catalog-filter-panel{margin-bottom:14px}.catalog-scope-tabs{min-height:48px;gap:10px;padding:0 12px;font-size:12px}.catalog-scope-tabs>a{min-height:48px;padding:13px 0 11px}.catalog-readonly-label{font-size:var(--admin-font-floor)}.catalog-filtered-scope{font-size:var(--admin-font-floor)}
 .catalog-filter-panel .catalog-toolbar{padding:12px;gap:10px}.catalog-filter-panel .catalog-search-form{gap:6px;flex:1 1 100%}.catalog-filter-panel .catalog-search-form>.button{min-height:44px;padding:10px;width:44px}.catalog-filter-panel .catalog-search-form>[data-catalog-action=clear-filters]{width:auto;font-size:var(--admin-font-floor);padding:9px}
 .catalog-filter-panel .catalog-search{min-height:44px}.catalog-filter-panel .catalog-search input{min-height:42px;font-size:12px}.catalog-filter-category select{min-height:44px}.catalog-filter-category{gap:4px;font-size:var(--admin-font-floor)}
 .catalog-breakdown>summary{min-height:44px;padding:10px 12px;font-size:var(--admin-font-floor)}.catalog-breakdown .catalog-category-panel{padding:10px 8px;max-height:260px}.catalog-breakdown .catalog-category-links{grid-template-columns:1fr}.catalog-breakdown .catalog-category-links a{min-height:44px}
 .catalog-result-controls{padding:12px;gap:10px;min-height:0}.catalog-result-count{font-size:var(--admin-font-floor)}.catalog-result-count>strong{font-size:13px}
 .catalog-result-controls>.catalog-toolbar-actions{gap:8px;width:100%;flex-basis:100%;align-items:end;margin-left:0}
 .catalog-sort-label{flex:1 1 150px;width:auto}.catalog-limit-label{flex:0 0 64px}.catalog-sort-label select,.catalog-limit-label select{min-height:44px;font-size:var(--admin-font-floor)}
 .catalog-result-controls .catalog-view-toggle{margin-left:auto;gap:4px}.catalog-result-controls .catalog-view-toggle .button{min-height:44px;width:44px;min-width:44px;padding:10px}.catalog-result-controls .catalog-view-toggle .button>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
 .catalog-result-controls .catalog-selection-summary{gap:8px;justify-content:flex-start}.catalog-result-controls .catalog-selection-summary .button{min-height:44px}.catalog-result-controls .catalog-selection-summary [data-catalog-selection-count]{font-size:var(--admin-font-floor)}.catalog-result-controls .catalog-comparison-limit{flex-basis:100%;max-width:none}
 .catalog-table-scroll{padding:0 8px 8px;max-height:65dvh}.catalog-table{min-width:0;table-layout:fixed;border-spacing:0 6px}.catalog-table th{padding:10px 9px}.catalog-table td{padding:12px 8px}
 .catalog-table .catalog-selection-cell{width:44px;min-width:44px;padding:0}.catalog-table .catalog-action-cell{width:44px;min-width:44px;padding:0}.catalog-open-button{width:44px;min-height:44px}.catalog-action-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
 .catalog-product-cell{min-width:0;max-width:none}.catalog-product-identity{gap:8px}.catalog-image{width:48px;height:48px}.catalog-product-title{font-size:12px;line-height:18px}.catalog-model{font-size:var(--admin-font-floor);line-height:15px}.catalog-product-id{display:none}.catalog-product-category{font-size:var(--admin-font-floor);line-height:16px}.catalog-row-description{display:none}
 .catalog-product-grid{padding:12px;gap:12px}.catalog-card-image .catalog-image{height:190px}.catalog-card-copy .catalog-product-title{font-size:14px;line-height:21px}.catalog-pagination{padding:10px 12px;min-height:56px}
}
@media(pointer:coarse){.catalog-scope-tabs>a,.catalog-breakdown>summary,.catalog-breakdown .catalog-category-links a,.catalog-sort-label select,.catalog-limit-label select,.catalog-result-controls .catalog-view-toggle .button,.catalog-fields-body label,.catalog-fields-footer>.button,.catalog-fields-heading>.icon-button{min-height:44px}}
@media(max-width:767px){.catalog-fields-dialog{width:calc(100vw - 24px);max-height:calc(100dvh - 24px)}.catalog-fields-heading{padding:15px 16px}.catalog-fields-heading h2{font-size:17px;line-height:24px}.catalog-fields-body{padding:16px}.catalog-fields-body fieldset{grid-template-columns:1fr;gap:6px}.catalog-fields-body label,.catalog-fields-footer>.button,.catalog-fields-heading>.icon-button{min-height:44px}.catalog-fields-body .catalog-fields-mobile-note{display:block;margin:15px 0 0;font-size:var(--admin-font-floor)}.catalog-fields-footer{padding:12px 16px}.catalog-result-controls [data-catalog-action=display-fields]{min-height:44px;max-width:100%;font-size:var(--admin-font-floor)}}
@media(prefers-reduced-motion:reduce){.catalog-fields-dialog,.catalog-fields-dialog *{animation:none!important;transition:none!important}}

.catalog-result-controls{min-height:64px;background:#fff}.catalog-result-count>strong{font-variant-numeric:tabular-nums;color:var(--ink)}
.catalog-table-scroll,.catalog-table,.catalog-table th,.catalog-table th.catalog-selection-cell,.catalog-table th.catalog-action-cell{background:#f5f6f8}
.catalog-table td{border-top-color:#e8ebef;border-bottom-color:#e8ebef}.catalog-table tbody tr>td:first-child{border-left-color:#e8ebef}.catalog-table tbody tr>td:last-child{border-right-color:#e8ebef}
.catalog-table tbody tr:hover td{background:#fafbfc}.catalog-table tbody tr[data-selected=true] td{background:#f3f1fa}
.catalog-product-title{color:#344054}.catalog-product-title:hover,.catalog-product-title:focus-visible{color:var(--button-purple-deep)}
.catalog-product-grid{background:#f5f6f8}.catalog-card-category,.catalog-product-category{color:#667085}.catalog-card-footer{border-top:1px solid #edf0f3}
.catalog-selection-summary{background:#f7f8fa}.catalog-result-controls .catalog-selection-summary{margin:0 -20px -14px;padding:10px 20px;flex-basis:calc(100% + 40px);border-top-color:#e4e7ec}


.catalog-scope-tabs>a[aria-current=page]{color:#344054;border-bottom-color:#475467}.catalog-view-toggle .button[aria-pressed=true]{background:#f2f4f7;color:#344054;border-color:#d0d5dd}.catalog-category-links a[aria-current=page]{background:#f2f4f7;color:#344054}
@media(max-width:767px){.catalog-result-controls{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center}.catalog-result-count{grid-column:1;grid-row:1}.catalog-result-controls>.catalog-toolbar-actions{display:contents}.catalog-sort-label{grid-column:1;grid-row:2;width:auto;min-width:0}.catalog-limit-label{grid-column:2;grid-row:2;width:92px}.catalog-result-controls .catalog-view-toggle{grid-column:2;grid-row:1;margin:0;justify-content:flex-end}.catalog-result-controls .catalog-selection-summary{grid-column:1/-1;grid-row:3;display:flex;margin:0 -12px -12px}.catalog-result-controls .catalog-selection-summary[hidden]{display:none}}


/* Genuine catalogue shortcuts, separate from query and list display controls. */
.catalog-workflow-tools{position:relative;z-index:3;display:grid;padding:0;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:12px;margin-bottom:16px;min-width:0}
.catalog-workflow-tools .catalog-tool-entry{min-width:0;min-height:84px;padding:12px 16px;border:1px solid var(--line);background:#fff;box-sizing:border-box}
.catalog-workflow-tools .catalog-breakdown{position:static;flex:none;font-size:12px}.catalog-workflow-tools .catalog-breakdown>summary{display:flex;align-items:center;gap:10px;min-height:58px;padding:0;color:#344054}.catalog-workflow-tools .catalog-breakdown[open]>summary{background:transparent;color:#1d2939}
.catalog-workflow-tools .catalog-breakdown>summary>.ui-icon{width:20px;height:20px;flex:none}.catalog-tool-copy{min-width:0}.catalog-tool-copy strong{display:block;font-size:13px;line-height:20px;font-weight:550}.catalog-tool-copy small{display:block;font-size:var(--admin-font-floor);line-height:18px;color:#667085}
.catalog-workflow-tools .catalog-tool-entry>.button{display:flex;align-items:center;justify-content:flex-start;gap:10px;padding:0;border:0;background:transparent;min-height:32px;color:#344054;font-size:13px;font-weight:550;width:100%;white-space:normal;text-align:left}.catalog-workflow-tools .catalog-tool-entry>.button>.ui-icon{width:20px;height:20px;flex:none}
.catalog-workflow-tools .catalog-tool-entry>.button:disabled{opacity:1;color:var(--micro-ink);cursor:not-allowed}
.catalog-workflow-tools .catalog-tool-entry>.button:disabled>.ui-icon{color:var(--rule-strong)}
.catalog-workflow-tools .catalog-tool-entry>small{display:block;margin-left:30px;font-size:var(--admin-font-floor);line-height:18px;color:#667085}.catalog-workflow-tools .catalog-comparison-limit{font-size:var(--admin-font-floor)}
.catalog-workflow-tools .catalog-breakdown .catalog-category-panel{position:absolute;left:0;top:calc(100% + 6px);z-index:10;width:min(720px,100%);max-height:280px;overflow:auto;margin:0;border:1px solid var(--line);padding:14px;background:#fff;box-shadow:0 8px 24px rgb(36 36 36 / .08);box-sizing:border-box}
.catalog-workflow-tools :is(summary,.button):focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:3px}
@media(max-width:767px){.catalog-workflow-tools{gap:6px;margin-bottom:12px;align-items:stretch}.catalog-workflow-tools .catalog-tool-entry{padding:9px 8px;min-height:94px}.catalog-workflow-tools .catalog-breakdown>summary{flex-direction:column;align-items:flex-start;gap:4px;min-height:74px}.catalog-tool-copy strong{font-size:var(--admin-font-floor);line-height:16px}.catalog-tool-copy small{font-size:var(--admin-font-floor);line-height:16px}.catalog-workflow-tools .catalog-tool-entry>.button{min-height:52px;align-items:flex-start;flex-direction:column;gap:4px;font-size:var(--admin-font-floor);line-height:16px}.catalog-workflow-tools .catalog-tool-entry>small{margin-left:0;margin-top:4px;font-size:var(--admin-font-floor);line-height:15px}.catalog-workflow-tools .catalog-tool-entry:not(.catalog-breakdown):not(.catalog-compare-tool)>small{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}.catalog-workflow-tools .catalog-comparison-limit{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}.catalog-workflow-tools .catalog-breakdown .catalog-category-panel{width:100%;max-height:min(320px,60dvh);padding:8px}}

.catalog-compare-tool[data-over-limit=true]>small{color:#b54708}

/* Dedicated field filters are combined with AND by the catalogue reader. */
.catalog-filter-panel .catalog-toolbar{display:block}.catalog-filter-panel .catalog-search-form{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;min-width:0;width:100%}
.catalog-primary-filters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.catalog-secondary-filters{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,1fr) auto;gap:16px;align-items:end;min-width:0}
.catalog-filter-field{display:flex;flex-direction:column;gap:6px;min-width:0}.catalog-filter-field>span{font-size:12px;line-height:18px;color:#667085}.catalog-filter-field input{width:100%;min-width:0;min-height:38px;box-sizing:border-box;padding:8px 11px;border:1px solid var(--line);background:#fff;color:var(--ink);font:inherit;font-size:13px;line-height:20px}
.catalog-secondary-filters .catalog-filter-category{display:flex;flex-direction:column;gap:6px;width:auto;min-width:0;margin:0}.catalog-secondary-filters .catalog-filter-category>span{font-size:12px;line-height:18px;color:#667085}.catalog-secondary-filters .catalog-filter-category select{min-height:38px;width:100%;font-size:13px;line-height:20px}
.catalog-search-actions{display:flex;align-items:center;gap:8px}.catalog-search-actions>.button{min-height:38px;white-space:nowrap}
@media(max-width:900px) and (min-width:768px){.catalog-primary-filters{gap:10px}.catalog-secondary-filters{gap:10px;grid-template-columns:minmax(0,1fr) minmax(150px,1fr) auto}}
@media(max-width:767px){.catalog-filter-panel .catalog-search-form{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 8px}.catalog-primary-filters,.catalog-secondary-filters{display:contents}.catalog-filter-field{gap:4px}.catalog-filter-field>span,.catalog-secondary-filters .catalog-filter-category>span{font-size:var(--admin-font-floor);line-height:16px}.catalog-filter-field input,.catalog-secondary-filters .catalog-filter-category select{min-height:44px;font-size:12px;padding:9px 8px}.catalog-secondary-filters .catalog-filter-category{grid-column:1;gap:4px}.catalog-search-actions{grid-column:2;gap:6px;align-self:end;justify-content:flex-end}.catalog-search-actions>.button{min-height:44px;padding:10px}.catalog-search-actions>button[type=submit]{width:44px;flex:none}.catalog-search-actions .catalog-search-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}.catalog-search-actions>[data-catalog-action=clear-filters]{min-width:0;font-size:var(--admin-font-floor);padding:9px 8px}}

.catalog-scope-tabs,.catalog-review-tabs{flex-wrap:wrap}
.catalog-review-workspace,.catalog-review-panel{min-width:0}
.catalog-review-workspace .catalog-review-tabs{background:#fff;padding:0 clamp(12px,2vw,24px)}
.catalog-review-panel{background:#fff;padding:clamp(14px,2vw,28px);margin-top:12px}
.catalog-review-panel h2{font-size:19px;margin:12px 0 16px}.catalog-review-panel h2 small{font-size:13px;color:var(--muted)}
.catalog-review-heading{display:flex;align-items:center;flex-wrap:wrap;gap:12px}.catalog-review-heading>a{flex-basis:100%}
.catalog-review-state{display:inline-block;font-size:12px;padding:3px 8px;background:#ecedf1;color:#474950}
.catalog-review-state[data-state=in_review]{background:#fff0ce;color:#714d04}.catalog-review-state[data-state=approved]{background:#e2f3e8;color:#216244}
.catalog-review-search,.catalog-review-actions{display:flex;gap:10px;align-items:end;flex-wrap:wrap}
.catalog-review-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 24px;max-width:840px;margin:14px 0 24px}
.catalog-review-fields label,.catalog-review-search label{display:grid;gap:5px;color:var(--muted);font-size:13px;min-width:0}
.catalog-review-fields label:last-child,.catalog-review-read:last-child{grid-column:1/-1}
.catalog-review-panel :is(input,textarea){font:inherit;color:var(--ink);width:100%;min-width:0;border:1px solid var(--line);padding:9px;background:#fff;box-sizing:border-box}
.catalog-review-panel textarea{resize:vertical}.catalog-review-read dt,.catalog-review-list small{color:var(--muted);font-size:12px;font-weight:400}.catalog-review-read dd{margin:6px 0;white-space:pre-wrap;overflow-wrap:anywhere}
.catalog-review-list{width:100%;border-collapse:collapse;table-layout:fixed}.catalog-review-list :is(td,th){text-align:left;padding:12px 8px;border-bottom:1px solid var(--line);overflow-wrap:anywhere}
.catalog-review-list thead th{font-weight:500;font-size:12px;background:#f5f6f8}.catalog-review-list small{display:block;margin-top:5px}
.catalog-review-list a{color:var(--ink);font-weight:600}.catalog-review-list a:hover{color:var(--button-purple-deep)}
.catalog-review-panel [role=alert]:not(:empty){background:#fff2ec;color:#873a24;padding:10px;margin:12px 0}
.catalog-review-panel [data-queue-title]{width:fit-content;max-width:100%;overflow-wrap:anywhere}
.catalog-review-fields label b{color:#a43736}
.catalog-review-list tbody th{background:transparent;text-transform:none;letter-spacing:normal;white-space:normal}
.catalog-review-panel [data-queue-title]:focus-visible{outline:0;text-decoration:underline;text-decoration-color:var(--workspace-action,#6033bb);text-underline-offset:4px}
.catalog-review-list tbody a{color:var(--workspace-action,#6033bb)}
.catalog-page-actions .button[data-product-new]{width:auto;padding-inline:14px;white-space:nowrap}
@media(max-width:600px){.catalog-review-fields{grid-template-columns:1fr}.catalog-review-list tr{display:grid;grid-template-columns:minmax(0,1fr) auto;border-bottom:1px solid var(--line);padding:9px 0;gap:4px}.catalog-review-list tbody,.catalog-review-list{display:block}.catalog-review-list thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}.catalog-review-list :is(th,td){padding:2px 4px;border:0}.catalog-review-list tr>:nth-child(2){grid-row:2;font-size:12px}.catalog-review-list tr>:last-child{grid-column:2;grid-row:2;font-size:12px}.catalog-review-search input{max-width:100%}.catalog-review-tabs a{min-height:44px}.catalog-review-list tr>th a{display:inline-flex;align-items:center;min-height:36px}}
@media(max-width:600px){
 .catalog-review-search{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:8px}
 .catalog-review-search .button{min-height:40px}.catalog-review-search .text-link{grid-column:1/-1;justify-self:start}
 .catalog-review-list tbody tr{grid-template-areas:"product status" "category category" "updated updated";align-items:center;gap:1px 6px;padding:10px 0}
 .catalog-review-list tbody tr>th{grid-area:product}.catalog-review-list tbody tr>:nth-child(2){grid-area:category}
 .catalog-review-list tbody tr>:nth-child(3){grid-area:status;justify-self:end}.catalog-review-list tbody tr>:last-child{grid-area:updated;color:var(--muted)}
 .catalog-review-list tbody :is(th,td){height:auto;min-height:0;min-width:0}.catalog-review-list small{margin-top:0}
}

/* Catalogue distribution and the two follow-up tools share one surface. */
.catalog-workflow-tools{display:flex;align-items:center;justify-content:space-between;gap:clamp(12px,2vw,32px);padding:14px 20px;margin-bottom:12px;background:linear-gradient(110deg,#f1edfc 0%,#faf9ff 46%,#fff 79%)}
.catalog-distribution,.catalog-tool-actions{display:flex;align-items:center;min-width:0}
.catalog-distribution{flex:1;gap:clamp(12px,2.3vw,40px)}.catalog-tool-actions{gap:18px}
.catalog-workflow-tools .catalog-tool-entry{border:0;background:transparent;padding:0;min-height:0}
.catalog-workflow-tools .catalog-breakdown>summary{gap:10px;min-height:46px;white-space:nowrap}
.catalog-workflow-tools .catalog-breakdown>summary>.ui-icon{box-sizing:content-box;padding:9px;background:#e5dcf7;color:#613ba5}
.catalog-tool-copy strong{font-size:14px;color:#292337}.catalog-tool-copy small{font-size:12px;color:#655d72}
.catalog-workflow-tools .catalog-tool-entry>.button{width:auto;min-height:34px;gap:7px}.catalog-tool-actions .catalog-tool-entry>.button .ui-icon{width:16px;height:16px}
.catalog-tool-actions .catalog-compare-tool>small{margin-left:23px;color:#645d70}
.catalog-mix{display:flex;gap:18px;min-width:0;flex:1;max-width:550px}
.catalog-mix-item{display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:minmax(32px,auto) 4px;align-items:baseline;align-content:center;gap:4px 6px;min-width:0;min-height:40px;flex:1;text-decoration:none;color:#524d60;font-size:12px;line-height:16px;--mix-fill:#744bd4}
.catalog-mix-item:first-child{--mix-fill:#1686e8}.catalog-mix-item:nth-child(2){--mix-fill:#22ab60}.catalog-mix-item:nth-child(3){--mix-fill:#eab514}
.catalog-mix-rank{align-self:baseline;color:#716b79;font-size:var(--admin-font-floor);letter-spacing:.02em;font-variant-numeric:tabular-nums}
.catalog-mix-title{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}.catalog-mix-item>strong{font-variant-numeric:tabular-nums;font-weight:650;color:#282235}
.catalog-mix-bar{display:block;grid-column:2/-1;width:100%;height:4px;overflow:hidden}.catalog-mix-track{fill:#e8e6ec}.catalog-mix-fill{fill:var(--mix-fill)}
.catalog-mix-item:hover .catalog-mix-title,.catalog-mix-item[aria-current=true] .catalog-mix-title{color:#542d9b;text-decoration:underline;text-underline-offset:3px}
.catalog-mix-item:focus-visible{outline:2px solid var(--button-purple-deep);outline-offset:3px}
@media(forced-colors:active){.catalog-mix-track{fill:Canvas;stroke:GrayText}.catalog-mix-fill{fill:LinkText}}
.catalog-filter-panel,.catalog-result-panel{border:0}.catalog-filter-panel{margin-bottom:12px}
.catalog-scope-tabs{min-height:48px;gap:clamp(12px,1.8vw,26px);border-bottom-color:#eeedf1}.catalog-scope-tabs>a{min-height:48px;padding-block:12px 10px}
.catalog-scope-tabs>a[aria-current=page]{border-bottom-color:#6a3ba8;color:#512688}
.catalog-scope-tabs>a>span{color:#71647f}.catalog-filter-panel .catalog-toolbar{padding-block:14px 17px}
.catalog-filter-field input,.catalog-secondary-filters .catalog-filter-category select,.catalog-review-panel :is(input,textarea){border-color:#cfccd6;box-shadow:none;background:#fff}
.catalog-result-controls{min-height:62px;padding-block:11px;border-bottom:0}.catalog-result-count>strong{font-size:19px;line-height:23px}.catalog-result-count>span{font-size:13px}
.catalog-table-scroll,.catalog-table{background:#fff}.catalog-table{border-spacing:0}
.catalog-table th,.catalog-table th.catalog-selection-cell,.catalog-table th.catalog-action-cell{background:#f6f5f8}
.catalog-table td,.catalog-table tbody tr>td:first-child,.catalog-table tbody tr>td:last-child{border:0;border-bottom:1px solid #eeedf1}
.catalog-table tbody tr[data-selected=true] td{background:#f6f2fc}.catalog-table tbody tr:hover td{background:#faf9fc}
.catalog-table .catalog-image{border:0;background:#f5f4f7}.catalog-table .catalog-product-title{font-size:15px;font-weight:650;color:#302b39}
.catalog-queue-panel,.catalog-editor-panel{padding:0;margin-top:0}
.catalog-queue-heading,.catalog-review-heading{padding:20px clamp(14px,2vw,24px)}
.catalog-queue-heading{display:flex;align-items:center;justify-content:space-between;gap:16px}
.catalog-queue-title,.catalog-record-title{display:flex;align-items:center;gap:12px;min-width:0}
.catalog-review-panel .catalog-queue-title h2,.catalog-review-panel .catalog-record-title h2{font-size:clamp(18px,1.45vw,22px);line-height:1.25;margin:0}
.catalog-queue-title h2 small{font-size:13px;color:#665779;margin-left:5px}
.catalog-queue-heading .catalog-review-search label{grid-template-columns:auto minmax(110px,215px);gap:11px;align-items:center}
.catalog-stage-icon{display:inline-grid;place-items:center;width:37px;height:37px;background:#eee7f7;color:#6840a1;flex:none}.catalog-stage-icon .ui-icon{width:19px;height:19px}
.catalog-stage-icon[data-state=in_review]{background:#fff0ce;color:#805813}.catalog-stage-icon[data-state=approved]{background:#daf1e6;color:#246a4c}
.catalog-review-list{width:calc(100% - 40px);margin:0 20px 16px}.catalog-review-list thead th{background:#f6f5f8;color:#5b5566;font-weight:500}
.catalog-review-list tbody a{color:#30283c;font-size:14px}.catalog-review-list tbody a:is(:hover,:focus-visible){color:#6135a2}
.catalog-review-list small{font-variant-numeric:tabular-nums}.catalog-review-state{font-weight:550;background:#eee9f5;color:#69488e}
.catalog-review-list tbody tr>:last-child{font-variant-numeric:tabular-nums;color:#645e6c}
.catalog-review-heading{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:14px;background:linear-gradient(105deg,#f2eef9 0%,#fbfaff 62%,#fff)}
.catalog-review-heading>a{grid-column:1/-1;justify-self:start}.catalog-record-time{display:block;margin-top:4px;font-size:12px;color:#655e70}
.catalog-editor-panel form{padding:20px clamp(14px,2vw,24px)}
.catalog-review-fields{max-width:940px;margin:0 0 20px;gap:18px 24px}
.catalog-review-fields label,.catalog-review-read dt{color:#504957;font-weight:500}.catalog-review-fields input,.catalog-review-fields textarea{font-size:14px;font-weight:400}
.catalog-review-actions:empty{display:none}.catalog-review-actions:not(:empty){padding-top:15px;border-top:1px solid #eeedf1}
.catalog-review-panel [data-queue-title]:focus-visible{text-decoration:none;outline:2px solid #8258bc;outline-offset:3px}
@media(min-width:768px){.catalog-review-list thead th:first-child{width:36%}.catalog-review-list thead th:nth-child(3){width:15%}}
@media(max-width:1150px){.catalog-workflow-tools{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}.catalog-tool-actions{justify-content:flex-end}.catalog-distribution .catalog-mix{max-width:none}.catalog-tool-actions .catalog-compare-tool{display:flex;align-items:center;gap:8px}.catalog-tool-actions .catalog-compare-tool>small{margin:0}}
@media(max-width:767px){
 .catalog-workflow-tools{padding:12px;gap:6px}.catalog-distribution{display:grid;gap:7px}
 .catalog-workflow-tools .catalog-breakdown>summary{min-height:44px;flex-direction:row;align-items:center;gap:8px}.catalog-workflow-tools .catalog-breakdown>summary>.ui-icon{padding:6px;width:16px;height:16px}
 .catalog-tool-copy{display:flex;align-items:baseline;gap:8px}.catalog-tool-copy strong{font-size:13px}.catalog-tool-copy small{font-size:var(--admin-font-floor)}
 .catalog-tool-actions{gap:14px;justify-content:flex-start;flex-wrap:wrap}.catalog-tool-actions .catalog-tool-entry>.button{min-height:44px;align-items:center;flex-direction:row;gap:5px;font-size:12px}
 .catalog-mix{display:grid;gap:0;width:100%}
 .catalog-mix-item{grid-template-columns:18px minmax(0,1fr) auto;grid-template-rows:auto 4px;min-height:44px;align-content:center;gap:5px 8px;font-size:12px}
 .catalog-mix-title{display:block;overflow:visible}
 .catalog-mix-item>strong{text-align:right}
 .catalog-tool-actions .catalog-compare-tool>small{display:none}.catalog-result-controls{padding-block:10px}
 .catalog-queue-heading{align-items:flex-start;flex-direction:column;gap:10px}.catalog-queue-heading,.catalog-review-heading{padding:15px 12px}
 .catalog-queue-heading .catalog-review-search{width:100%}.catalog-queue-heading .catalog-review-search label{display:grid;grid-template-columns:1fr;gap:4px}
 .catalog-review-list{width:calc(100% - 24px);margin:0 12px 10px}.catalog-review-list tbody tr{padding:11px 0}
 .catalog-review-list tbody th a{min-height:44px}.catalog-record-title{gap:8px}.catalog-stage-icon{width:30px;height:30px}
 .catalog-record-time{font-size:var(--admin-font-floor)}.catalog-editor-panel form{padding:15px 12px}.catalog-review-fields{gap:13px}
 .catalog-scope-tabs,.catalog-review-workspace .catalog-review-tabs{gap:9px;padding-inline:12px}
}
@media(max-width:767px) and (pointer:coarse){.catalog-mix-item{min-height:44px}}
.catalog-extra-toggle{display:none}
@media(max-width:767px){
 .catalog-extra-toggle{display:inline-flex;align-items:center;justify-self:start;gap:6px;min-height:44px;padding:0 6px;border:0;background:transparent;color:var(--ink);font:inherit;font-size:12px}
 .catalog-filter-panel .catalog-search-form[data-extra-filters=false] :is([for=catalog-filter-product_id],[for=catalog-filter-model],[for=catalog-filter-q]){display:none}
 .catalog-filter-panel .catalog-search-form[data-extra-filters=false] .catalog-filter-category{grid-column:2}
}
.catalog-draft-preview{
 width:min(640px,calc(100vw - 32px));max-height:calc(100dvh - 40px);box-sizing:border-box;
 margin:auto;padding:0;border:0;background:white;color:var(--ink);box-shadow:var(--shadow-dialog);overflow:auto;
}
.catalog-draft-preview::backdrop{background:rgb(23 18 34 / 38%)}
.catalog-draft-preview>header{display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;gap:16px;padding:6px 12px 6px 24px;background:#fff;border-bottom:1px solid var(--line)}
.catalog-draft-preview>header h2{font-size:15px;font-weight:600;margin:0}
.catalog-draft-preview>header button{width:44px;height:44px;flex:none}
.catalog-draft-preview-body{padding:clamp(16px,3vw,30px);background:linear-gradient(130deg,#f7f5fb 0%,#fff 46%)}
.catalog-draft-preview-body h3{font-size:clamp(22px,3vw,30px);line-height:1.2;margin:12px 0 22px;overflow-wrap:anywhere}
.catalog-draft-preview-body dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:0 0 26px}
.catalog-draft-preview-body dt{font-size:12px;color:var(--muted)}
.catalog-draft-preview-body dd{margin:3px 0 0;overflow-wrap:anywhere;font-weight:550}
.catalog-draft-preview-body h4{margin:0 0 8px;font-size:14px}
.catalog-draft-preview-body p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.6}
@media(max-width:480px){.catalog-draft-preview>header{padding-left:16px}.catalog-draft-preview-body dl{gap:10px}}

.catalog-trade-section{padding:16px 0 12px;max-width:840px;border-top:1px solid #e7e4eb}
.catalog-trade-section h3{font-size:16px;margin:0 0 13px}
.catalog-trade-fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:14px;margin:0}
.catalog-trade-fields label{display:grid;gap:5px;min-width:0;color:var(--muted);font-size:13px}
.catalog-trade-fields input,.catalog-trade-fields select{width:100%;min-width:0;box-sizing:border-box;border:1px solid #cbc8cf;border-radius:var(--radius-sm);background:#fff;color:var(--text);font:inherit;padding:8px;min-height:38px}
.catalog-trade-fields small,.catalog-trade-fields dt{font-size:12px;color:var(--muted)}.catalog-trade-fields dd{margin:5px 0}
.catalog-draft-preview .catalog-trade-fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
@media(max-width:600px){.catalog-trade-fields,.catalog-draft-preview .catalog-trade-fields{grid-template-columns:1fr}}

.catalog-draft-row-title{display:flex;align-items:center;gap:10px;min-width:0}.catalog-draft-row-photo{width:42px;height:42px;object-fit:contain;background:#f6f5f8;flex:none}
.draft-media{margin:16px 0 22px;max-width:840px}.draft-media header,.draft-image-picker header,.draft-image-picker footer{display:flex;align-items:center;justify-content:space-between;gap:12px}
.draft-media header{margin:0 0 10px}.draft-media h3{font-size:16px;margin:0}.draft-media header>span,.draft-media figcaption span,.draft-image-picker footer span{color:#625b70;font-size:12px}
.draft-media-strip{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start}.draft-media-strip figure{margin:0;width:125px}
.draft-media-photo,.draft-media-add{display:grid;place-content:center;background:#f6f5f8;width:125px;height:94px}
.draft-media img,.draft-image-picker img{display:block;object-fit:contain;max-width:100%;min-width:0}
.draft-media-photo img{height:90px;width:120px}.draft-media-strip figcaption{display:grid;gap:2px;padding:5px 0}.draft-media-strip figcaption strong{font-size:12px}
.draft-media-actions{display:flex;flex-wrap:wrap;gap:6px}.draft-media-actions button,.draft-media-add,.draft-image-picker header button{color:#562ca6;background:#fff;border:0;font:inherit;cursor:pointer}
.draft-media-actions button{padding:4px 0;font-size:12px}.draft-media-add{border:1px dashed #a59bb7;font-size:13px;gap:5px}.draft-media-add b{font-size:20px;text-align:center;font-weight:500}
.draft-image-picker{box-sizing:border-box;border:0;border-radius:var(--radius-lg);padding:0;width:min(760px,calc(100vw - 20px));max-height:calc(100dvh - 32px);color:#211d2c;overflow:auto}
.draft-image-picker::backdrop{background:#201a30a8}.draft-image-picker header,.draft-image-picker footer{padding:13px 18px;background:white}.draft-image-picker h2{font-size:19px;margin:0}.draft-image-picker header button{font-size:25px;min-width:36px}.draft-image-picker footer{border-top:1px solid #e8e5ec}
.draft-picker-search{display:grid;gap:5px;padding:0 18px 10px;font-size:12px}.draft-picker-search input{border:1px solid #bdb8c7;min-height:36px;padding:6px}
.draft-picker-results{padding:0 18px 14px;display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:10px;max-height:48dvh;overflow:auto}
.draft-picker-item{position:relative;display:grid;align-content:start;gap:5px;padding:7px;border:1px solid #e5e2eb;cursor:pointer}.draft-picker-item:has(:checked){border-color:#6c38b6;background:#f6f1ff}
.draft-picker-item:focus-within{outline:2px solid #6631ad;outline-offset:-2px}.draft-picker-item input{position:absolute;top:5px;left:5px;accent-color:#6230ae}
.draft-picker-item img{width:100%;height:80px}.draft-picker-item span{font-size:12px}.draft-media-hero{margin:0;display:grid;justify-items:center;gap:8px;padding:10px;background:#f8f7fa}
.draft-media-hero img{width:min(100%,400px);height:clamp(140px,23vh,240px)}.draft-media-hero figcaption{font-size:12px}
.draft-media-thumbs{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.draft-media-thumbs button{background:white;border:1px solid #d4cfdb;padding:2px;cursor:pointer}.draft-media-thumbs button[aria-pressed=true]{border-color:#6737b0}.draft-media-thumbs img{height:45px;width:55px}
@media(max-width:600px){.draft-image-picker header,.draft-image-picker footer{padding:10px}.draft-picker-search,.draft-picker-results{padding-left:10px;padding-right:10px}.draft-media-strip{gap:8px}.draft-picker-results{grid-template-columns:repeat(2,minmax(0,1fr))}}

.catalog-editor-panel .draft-media{margin:0 0 20px}
.catalog-basic-section>h3{font-size:16px;margin:0 0 12px;color:var(--text)}
.catalog-editor-panel .catalog-review-actions:not(:empty){position:sticky;bottom:0;z-index:2;justify-content:flex-end;padding:10px 0;background:#fff}
.catalog-editor-panel form :is(input,select,textarea){scroll-margin-block:64px}
.workspace-body:has(.catalog-editor-panel) #workspace-toast{top:calc(var(--topbar-height,60px) + 12px);bottom:auto;pointer-events:none}
@media(max-width:600px){
 .catalog-editor-panel .draft-media-strip{flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-inline:contain;scroll-snap-type:x proximity;padding-bottom:4px}
 .catalog-editor-panel .draft-media-strip>:is(figure,button){flex:none;scroll-snap-align:start}
 .catalog-editor-panel .catalog-review-actions{gap:6px}
}
@media(max-height:520px){.catalog-editor-panel .catalog-review-actions:not(:empty){position:static}}

.catalog-editor-layout{display:grid;grid-template-columns:minmax(122px,156px) minmax(0,1fr);align-items:start;gap:clamp(10px,2vw,28px);padding-inline:clamp(14px,2vw,24px)}
.catalog-editor-layout form{min-width:0;padding-inline:0}
.catalog-section-nav{position:sticky;top:calc(var(--topbar-height,60px) + 12px);z-index:2;display:flex;flex-direction:column;align-items:stretch;gap:2px;margin-top:16px;background:#fff}
.catalog-section-nav button{position:relative;min-height:38px;border:0;margin:0;padding:8px 12px;background:transparent;text-align:start;font:inherit;font-size:13px;color:#514d57;cursor:pointer}
.catalog-section-nav button:hover{background:#f7f6f9;color:var(--text)}
.catalog-section-nav button[aria-current=location]{background:#f5f1fa;color:#512688;font-weight:650}
.catalog-section-nav button[aria-current=location]::before{content:"";position:absolute;inset-block:7px;inset-inline-start:0;width:2px;border-radius:0;background:currentColor}
.catalog-section-nav button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
.catalog-section-target:focus-visible{outline:0}
.catalog-section-target:focus-visible h3{text-decoration:underline solid #63349b 2px;text-underline-offset:4px}
@media(forced-colors:active){.catalog-section-target:focus-visible h3{text-decoration-color:Highlight}}
.catalog-section-target{min-width:0;scroll-margin-block-start:calc(var(--topbar-height,60px) + 14px)}
.catalog-section-target .draft-media header{justify-content:flex-start;flex-wrap:wrap;gap:6px 10px}
.catalog-section-target .draft-media-choose{margin-inline-start:auto;min-height:36px;padding:4px 8px;border:0;background:transparent;color:var(--button-purple-deep,#512688);font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.catalog-section-target .draft-media-choose:hover{background:#f5f1fa}
@media(max-width:960px){
 .catalog-editor-layout{display:block;padding-inline:clamp(12px,2vw,20px)}
 .catalog-section-nav{top:var(--topbar-height,60px);flex-direction:row;gap:0;margin:0;border-bottom:1px solid #e7e4eb}
 .catalog-section-nav button{flex:1;min-width:0;min-height:44px;padding:7px 4px;text-align:center}
 .catalog-section-nav button[aria-current=location]{background:transparent}
 .workspace-body .catalog-section-nav button{border-end-start-radius:0;border-end-end-radius:0}
 .catalog-section-nav button[aria-current=location]::before{inset:auto 0 0;width:auto;height:2px}
 .catalog-section-target,.catalog-editor-layout form :is(input,select,textarea){scroll-margin-block-start:calc(var(--topbar-height,60px) + 52px)}
 .catalog-section-target .draft-media-choose{min-height:44px}
}
@media(max-height:520px){
 .catalog-section-nav{position:static}
 .catalog-section-target,.catalog-editor-layout form :is(input,select,textarea){scroll-margin-block-start:calc(var(--topbar-height,60px) + 8px)}
}


/* Repeated products use surface and spacing; outlines identify controls and selections. */
.catalog-scope-tabs{border-bottom:0}
.catalog-workspace .catalog-view-toggle .button{border:0;background:transparent}
.catalog-workspace .catalog-view-toggle .button[aria-pressed=true]{background:#eeeaf3;color:#543485}
.catalog-workspace .catalog-view-toggle .button:hover{background:#f4f2f6}
.catalog-table tbody tr>td{border-bottom-color:#f0eff2}
.catalog-product-grid{background:#fff;gap:22px 20px}
.catalog-product-grid .catalog-product-card{border:0;background:white;box-shadow:none}
.catalog-product-grid .catalog-product-card[data-selected=true]{background:#f6f2fb;box-shadow:inset 0 0 0 2px #7250a8}
.catalog-card-image .catalog-image,.catalog-preview-product .catalog-image{border:0;background:#f5f5f7}
.catalog-card-image .catalog-image img,.catalog-preview-product .catalog-image img{mix-blend-mode:multiply}
.catalog-product-grid .catalog-card-footer{border:0;padding-block:2px 6px}
.catalog-product-grid .catalog-product-card:hover .catalog-card-image .catalog-image{background:#eeedf1}
.catalog-preview,.catalog-compare{border:0}
.catalog-preview-heading,.catalog-compare-heading{border:0;background:#f8f7f9}
.catalog-product-tags>span{border:0;background:#f1eff4;color:#575160}
.catalog-preview-specs dl{border:0;gap:12px 28px}
.catalog-preview-specs dl>div{border:0;padding:0}
.catalog-preview-footer,.catalog-photo-footer,.catalog-compare-footer{border:0;background:#f7f7f9}
.catalog-preview-body>.catalog-capability-note,.catalog-trade-section{border-top:0}
.catalog-preview-body>.catalog-capability-note{padding-top:4px}
.catalog-compare-table :is(th,td){border-right:0;border-bottom-color:#efedf2}
.catalog-review-actions:not(:empty){border-top:0}
.draft-picker-results{gap:14px 10px}
.draft-picker-item{border:0;padding:5px}
.draft-picker-item img{background:#f5f4f7;mix-blend-mode:multiply}
.draft-picker-item span{padding-inline:2px}
.draft-picker-item:hover{background:#f7f6f9}
.draft-picker-item:has(:checked){background:#f1ebfa;box-shadow:inset 0 0 0 2px #754cb3}
.draft-picker-item:focus-within{outline:2px solid #6631ad;outline-offset:-2px}
.draft-image-picker footer{border:0;background:#f8f7fa}
.draft-media-thumbs button{border:0;background:#f5f4f7}
.draft-media-thumbs button[aria-pressed=true]{outline:2px solid #754cb3;outline-offset:-2px}
@media(max-width:767px){.catalog-product-grid{gap:16px}.catalog-preview-specs dl{gap:12px}.draft-picker-results{gap:11px 8px}}
@media(forced-colors:active){.draft-picker-item:has(:checked),.catalog-product-grid .catalog-product-card[data-selected=true]{outline:2px solid Highlight;outline-offset:-2px}}
`;
