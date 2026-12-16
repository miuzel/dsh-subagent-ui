window.__ModuleLoader__.load({
  id: 'dsh-subagent-workspace-ui',
  factory: (require) => {
    const React = require('react')
    const { jsx, jsxs } = require('react/jsx-runtime')
    const PLUGIN_VERSION = "1.15.0"
const css = `.dsh-sam-head-sub{display:flex;align-items:center;justify-content:flex-start;gap:10px;margin-top:6px;width:100%;flex-wrap:wrap}
.dsh-sam-head-float-toggle{display:inline-flex;align-items:center;gap:4px;font-size:11px;color:var(--dsw-alias-label-secondary);cursor:pointer;user-select:none}
.dsh-sam-head-float-toggle input{margin:0;width:13px;height:13px;cursor:pointer}
.dsh-sam-collapsed-info{order:2;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);padding:4px 8px;border-radius:6px;background:var(--dsw-alias-bg-layer-2);display:flex;align-items:center;justify-content:space-between;gap:8px;overflow:hidden;white-space:nowrap}
.dsh-sam-collapsed-left{display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;flex:1}
.dsh-sam-collapsed-right{display:inline-flex;align-items:center;gap:8px;flex:none;margin-left:auto}
.dsh-sam-collapsed-tag{color:var(--dsw-alias-label-secondary);font-weight:500;overflow:hidden;text-overflow:ellipsis}
.dsh-sam-collapsed-info{cursor:pointer}
.dsh-sam-collapsed-info:focus-visible{outline:2px solid var(--dsw-alias-border-l2);outline-offset:1px}
.dsh-sam-summary-items{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap}
.dsh-sam-summary-hidden-toggle{display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--dsw-alias-label-secondary);cursor:pointer;user-select:none}
.dsh-sam-summary-hidden-toggle input{margin:0;width:13px;height:13px;cursor:pointer}.dsh-sam-row-hidden{opacity:0.42;background:rgba(0,0,0,0.08)!important}
body[data-ds-dark-theme] .dsh-sam-row-hidden{background:rgba(255,255,255,0.03)!important}
.dsh-sam-search-wrap{grid-column:1/-1;grid-row:1;display:flex;align-items:center;position:relative;width:100%}
.dsh-sam-search-wrap input{width:100%;padding-right:58px!important}
.dsh-sam-search-actions{position:absolute;right:6px;display:inline-flex;align-items:center;gap:4px}
.dsh-sam-search-clear{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;padding:0 4px;font-size:15px;line-height:1;border-radius:4px}
.dsh-sam-search-clear:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
.dsh-sam-filter-toggle{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;padding:6px 10px;font-size:11px;line-height:1;border-radius:6px;display:inline-flex;align-items:center;gap:2px}
.dsh-sam-filter-toggle:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.dsh-sam-hide-btn{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;padding:0 4px;font-size:12px;line-height:16px;white-space:nowrap;align-self:start;min-width:max-content;display:inline-flex;align-items:center;gap:2px}.dsh-sam-hide-btn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover);border-radius:5px}.dsh-sam-hidden-badge{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}.dsh-sam-delete-btn{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;padding:0 4px;font-size:12px;line-height:16px;white-space:nowrap;align-self:start;min-width:max-content}.dsh-sam-delete-btn:hover{color:var(--dsw-alias-state-error-primary,#ef4444);background:var(--dsw-alias-interactive-bg-hover-danger,rgba(236,19,19,.12));border-radius:5px}.dsh-sam-batch-delete-btn{color:var(--dsw-alias-state-error-primary,#ef4444)!important}.dsh-sam-batch-delete-btn:hover{background:var(--dsw-alias-interactive-bg-hover-danger,rgba(236,19,19,.12))!important}.dsh-sam-trigger{display:inline-flex;align-items:center;gap:0;border:0;background:transparent;color:var(--dsw-alias-label-secondary);border-radius:7px;padding:5px 7px;font:inherit;font-size:12px;cursor:pointer}.dsh-sam-trigger:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.dsh-sam-trigger-wrap{position:relative;display:inline-flex;align-items:center}.dsh-sam-active-float{position:fixed;top:56px;right:12px;z-index:999;box-sizing:border-box;width:min(360px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;padding:6px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-specific-menu,var(--dsw-alias-bg-layer-2));background:color-mix(in srgb,var(--dsw-alias-bg-layer-3,var(--dsw-alias-bg-layer-2)) 95%,transparent);box-shadow:var(--dsw-shadow-lv3);color:var(--dsw-alias-label-primary)}.dsh-sam-active-float:popover-open{position:fixed;top:56px;right:12px;left:auto;bottom:auto;margin:0;padding:6px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;width:min(360px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;background:var(--dsw-specific-menu,var(--dsw-alias-bg-layer-2));background:color-mix(in srgb,var(--dsw-alias-bg-layer-3,var(--dsw-alias-bg-layer-2)) 95%,transparent);color:var(--dsw-alias-label-primary)}.dsh-sam-active-head{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:1px 2px 5px;color:var(--dsw-alias-label-secondary);font-size:11px;font-weight:600;user-select:none}.dsh-sam-active-drag-handle{cursor:move}.dsh-sam-active-drag-handle:active{cursor:grabbing}.dsh-sam-active-actions{display:inline-flex;align-items:center;gap:6px;margin-left:auto}.dsh-sam-active-live-toggle{display:inline-flex;align-items:center;gap:3px;color:var(--dsw-alias-label-tertiary);font-size:10px;font-weight:400;cursor:pointer}.dsh-sam-active-live-toggle input{width:12px;height:12px;margin:0;accent-color:#42bd7b}.dsh-sam-active-close{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);font-size:17px;line-height:17px;cursor:pointer;padding:0 2px}.dsh-sam-active-close:hover{color:var(--dsw-alias-label-primary)}.dsh-sam-active-item{padding:7px 4px;border-top:1px solid var(--dsw-alias-border-l2);cursor:pointer}.dsh-sam-active-item:hover{background:var(--dsw-alias-interactive-bg-hover);border-radius:6px}.dsh-sam-active-title{display:flex;align-items:center;gap:5px;min-width:0;font-size:12px;line-height:17px;font-weight:600}.dsh-sam-active-icon{flex:none;color:#42bd7b;font-size:12px}.dsh-sam-active-elapsed{margin-left:auto;flex:none;color:var(--dsw-alias-label-tertiary);font-size:10px;font-weight:400}.dsh-sam-stop-btn{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);border-radius:5px;padding:2px 5px;font:inherit;font-size:10px;line-height:15px;white-space:nowrap;cursor:pointer}.dsh-sam-stop-btn:hover{background:var(--dsw-alias-interactive-bg-hover-danger,rgba(236,19,19,.12));color:var(--dsw-alias-state-error-primary,#ef4444)}.dsh-sam-stop-btn:disabled{opacity:.45;cursor:wait}.dsh-sam-continue-btn{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);border-radius:5px;padding:2px 5px;font:inherit;font-size:10px;line-height:15px;white-space:nowrap;cursor:pointer}.dsh-sam-continue-btn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.dsh-sam-continue-btn:disabled{opacity:.45;cursor:wait}.dsh-sam-stop-all-btn{border:0;background:transparent;color:var(--dsw-alias-state-warn-label,var(--dsw-alias-label-tertiary));border-radius:4px;padding:1px 5px;font:inherit;font-size:10px;line-height:14px;white-space:nowrap;cursor:pointer}.dsh-sam-stop-all-btn:hover{background:var(--dsw-alias-interactive-bg-hover-danger,rgba(236,19,19,.12));color:var(--dsw-alias-state-error-primary,#ef4444)}.dsh-sam-stop-all-btn:disabled{opacity:.45;cursor:wait}.dsh-sam-row-actions{display:inline-flex;align-items:center;gap:2px;white-space:nowrap}.dsh-sam-row-actions .dsh-sam-stop-btn,.dsh-sam-row-actions .dsh-sam-continue-btn{display:inline-flex;align-items:center;gap:2px;align-self:start;min-width:max-content;padding:0 4px;font-size:12px;line-height:16px}.dsh-sam-active-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dsh-sam-active-item .dsh-sam-live{margin:3px 0 3px 17px;max-height:32px;font-size:11px;line-height:15px;pointer-events:none;user-select:none}.dsh-sam-active-stats{margin-left:17px;color:var(--dsw-alias-label-tertiary);font-size:10px;line-height:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dsh-sam-active-model{margin-left:17px;color:var(--dsw-alias-label-tertiary);font-size:10px;line-height:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dsh-sam-new-agent{position:absolute;top:calc(100% + 6px);left:0;z-index:1001;max-width:280px;padding:7px 10px;border:1px solid var(--dsw-alias-interactive-label-brand);border-radius:8px;background:var(--dsw-specific-menu,var(--dsw-alias-bg-layer-2));box-shadow:var(--dsw-shadow-lv2);color:var(--dsw-alias-label-primary);font-size:12px;white-space:nowrap;pointer-events:none;transform-origin:top left;animation:dsh-sam-new-agent 5s ease-out both}@keyframes dsh-sam-new-agent{0%{opacity:0;transform:translateY(-5px) scale(.96)}8%,78%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-3px) scale(.98)}}.dsh-sam-pulse{width:7px;height:7px;border-radius:50%;background:#42bd7b;animation:dsh-sam-pulse 1.5s ease-in-out infinite}@keyframes dsh-sam-pulse{0%,100%{box-shadow:0 0 0 0 rgba(66,189,123,.55)}50%{box-shadow:0 0 0 4px rgba(66,189,123,0)}}.dsh-sam-count{font-variant-numeric:tabular-nums}.dsh-sam-icon{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px}.dsh-sam-icon.dsh-sam-pulse{width:18px;height:18px;background:transparent}.dsh-sam-panel mark{background:#d7a83d;color:#171717;border-radius:2px;padding:0 1px}.dsh-sam-backdrop{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.38);display:flex;justify-content:flex-end;pointer-events:auto}.dsh-sam-backdrop:popover-open{position:fixed;inset:0;width:100vw;height:100vh;margin:0;padding:0;border:0;max-width:none;max-height:none;background:rgba(0,0,0,.38);display:flex;justify-content:flex-end;overflow:visible}.dsh-sam-panel{height:100%;width:min(680px,100vw);box-sizing:border-box;display:flex;flex-direction:column;background:var(--dsw-specific-sidebar-fill,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-shadow-lv3);padding:22px;gap:14px}.dsh-sam-head{display:flex;align-items:flex-start;gap:12px}.dsh-sam-head h2{font-size:20px;margin:0}.dsh-sam-close{flex:0 0 auto;border:0;background:transparent;color:inherit;font-size:26px;line-height:24px;cursor:pointer}.dsh-sam-version{margin-left:auto;flex:none;white-space:nowrap;align-self:flex-start;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px}.dsh-sam-controls{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1.45fr) minmax(0,1.1fr) minmax(0,1.1fr);gap:8px;align-items:center;order:1;position:relative}.dsh-sam-controls input{grid-column:1/-1;grid-row:1}.dsh-sam-controls>select{display:block;grid-row:2;box-sizing:border-box;width:100%;min-width:0;height:30px!important;min-height:30px!important;padding:0 16px 0 8px!important;font:inherit;font-size:11px!important;line-height:normal!important;vertical-align:middle;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dsh-sam-controls option{font:inherit;font-size:12px!important;line-height:normal!important}.dsh-sam-tabs{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.dsh-sam-tab-wrap{display:inline-flex;align-items:center}.dsh-sam-tab-count{display:inline-block;margin-left:5px;min-width:14px;color:var(--dsw-alias-label-tertiary);font-size:10px;font-weight:500;line-height:14px;vertical-align:middle}.dsh-sam-custom-wrap{border-radius:7px;background:transparent;overflow:hidden}.dsh-sam-custom-wrap.dsh-sam-tab-selected{background:var(--dsw-alias-interactive-bg-hover)}.dsh-sam-custom-wrap:hover{box-shadow:inset 0 0 0 1px var(--dsw-alias-interactive-label-brand)}.dsh-sam-custom-wrap .dsh-sam-custom-tab,.dsh-sam-custom-wrap .dsh-sam-custom-tab[aria-pressed=true]{background:transparent!important;border-radius:0}.dsh-sam-custom-wrap .dsh-sam-delete-tab{margin-left:0;padding:0 6px 0 2px}.dsh-sam-tab-wrap:has(.dsh-sam-other-tab){order:99}.dsh-sam-new-tab{order:98}.dsh-sam-other-tab{order:0}.dsh-sam-delete-tab{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1;padding:0 2px;margin-left:-5px;cursor:pointer}.dsh-sam-delete-tab:hover{color:var(--dsw-alias-label-primary)}.dsh-sam-one-shot{display:inline-block;margin-left:6px;padding:1px 4px;border-radius:4px;background:rgba(214,166,70,.18);color:#d6a646;font-size:10px;font-weight:500;vertical-align:middle}.dsh-sam-session-id{display:inline-block;margin-left:8px;color:var(--dsw-alias-label-tertiary,var(--dsw-alias-label-secondary));font-size:11px;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle;max-width:45%}.dsh-sam-controls>select:nth-of-type(1){grid-column:2}.dsh-sam-controls>select:nth-of-type(2){grid-column:4}.dsh-sam-controls>select:nth-of-type(3){grid-column:3}.dsh-sam-filter-btn{display:none}.dsh-sam-tabs{order:2;min-width:0;width:100%;overflow-x:auto;scrollbar-width:none}.dsh-sam-options{order:2}.dsh-sam-panel>.dsh-sam-summary{order:3}.dsh-sam-summary-line{order:3;display:flex;align-items:center;justify-content:space-between;gap:10px}.dsh-sam-batch-btn{border:0;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary);border-radius:5px;padding:4px 8px;font:inherit;font-size:12px;cursor:pointer}.dsh-sam-batch-done{background:#d6a646;color:#171717;font-weight:700;box-shadow:0 0 0 2px rgba(214,166,70,.28)}.dsh-sam-row-batch{cursor:default}.dsh-sam-row-batch:hover{background:rgba(214,166,70,.08)}.dsh-sam-row-selected{background:rgba(214,166,70,.16)}.dsh-sam-archive-btn:disabled{opacity:.4;cursor:not-allowed}.dsh-sam-row-batch .dsh-sam-archive-btn{opacity:.4;cursor:default}.dsh-sam-archived-label{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}.dsh-sam-batch-bar{order:3;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.dsh-sam-batch-bar button{border:0;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary);border-radius:5px;padding:4px 7px;font:inherit;font-size:11px;cursor:pointer}.dsh-sam-batch-bar button:disabled{opacity:.45;cursor:not-allowed}.dsh-sam-panel>.dsh-sam-list{order:4}.dsh-sam-filter-popover{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-specific-menu,var(--dsw-alias-bg-layer-2));box-shadow:var(--dsw-shadow-lv2)}.dsh-sam-filter-popover label{font-size:11px;color:var(--dsw-alias-label-tertiary);display:flex;flex-direction:column;gap:4px}.dsh-sam-filter-popover select{color:inherit;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:6px;padding:7px;font:inherit}.dsh-sam-filter-popover .dsh-sam-filter-wide{grid-column:1/-1}.dsh-sam-controls>*{height:40px;box-sizing:border-box}.dsh-sam-controls input,.dsh-sam-controls select,.dsh-sam-options select{min-width:0;color:inherit;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);border-radius:7px;padding:8px;font:inherit}.dsh-sam-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}.dsh-sam-tabs button{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);padding:6px 9px;border-radius:6px;white-space:nowrap;cursor:pointer}.dsh-sam-tabs button:hover,.dsh-sam-tabs button[aria-pressed="true"]{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.dsh-sam-tabs button[aria-pressed="true"]{box-shadow:inset 0 -2px 0 var(--dsw-alias-interactive-label-brand)}.dsh-sam-options{display:flex;flex-wrap:wrap;gap:12px;align-items:center;color:var(--dsw-alias-label-secondary);font-size:12px}.dsh-sam-options label{display:flex;align-items:center;gap:5px;cursor:pointer}.dsh-sam-bg-config{display:inline-flex;align-items:center;gap:6px;padding:2px 6px;border-radius:6px;background:var(--dsw-alias-interactive-bg-hover)}.dsh-sam-color-input{width:18px;height:18px;padding:0;border:0;border-radius:4px;cursor:pointer;background:transparent;vertical-align:middle}.dsh-sam-summary{font-size:12px;color:var(--dsw-alias-label-tertiary)}.dsh-sam-list{min-height:0;flex:1;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;display:flex;flex-direction:column;gap:10px;padding:2px 4px 20px 2px;scrollbar-gutter:stable}.dsh-sam-group{border:1px solid var(--dsw-alias-border-l2);border-radius:10px;overflow:hidden;flex:none}.dsh-sam-group-head{width:100%;border:0;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);padding:9px 12px;text-align:left;display:flex;justify-content:space-between;align-items:center;font:inherit;font-size:12px;font-weight:600;cursor:pointer}.dsh-sam-group-head-actions{display:inline-flex;align-items:center;gap:8px}.dsh-sam-row{width:100%;box-sizing:border-box;min-width:0;border:0;border-top:1px solid var(--dsw-alias-border-l2);background:transparent;color:inherit;text-align:left;padding:10px 12px;cursor:pointer;display:grid;grid-template-columns:minmax(22px,auto) minmax(0,1fr) auto auto;gap:9px;align-items:start}.dsh-sam-row:hover{background:var(--dsw-alias-bg-layer-2)}.dsh-sam-marker{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:18px;height:18px;align-self:center}.dsh-sam-marker input{margin:0;width:16px;height:16px}.dsh-sam-dot{width:8px;height:8px;border-radius:50%;background:var(--dsw-alias-label-caption);display:inline-block;flex:none}.dsh-sam-dot.running{background:#42bd7b;box-shadow:0 0 0 3px rgba(66,189,123,.16)}.dsh-sam-dot.hidden-dot{background:transparent!important;border-radius:0!important;font-size:13px;line-height:1;width:auto;height:auto;box-shadow:none!important;display:inline-flex;align-items:center;justify-content:center}.dsh-sam-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}.dsh-sam-meta{margin-top:3px;font-size:11px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dsh-sam-time{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;align-self:start}.dsh-sam-details{grid-column:2/-1;box-sizing:border-box;width:100%;color:var(--dsw-alias-label-tertiary);font-size:11px}.dsh-sam-details summary{cursor:pointer;color:var(--dsw-alias-label-secondary)}.dsh-sam-live{color:#42bd7b;white-space:pre-wrap;line-height:16px;max-height:32px;overflow:hidden}.dsh-sam-live-old{display:block;opacity:.48}.dsh-sam-live-latest{display:block;opacity:1;font-weight:500}.dsh-sam-live-running{color:#42bd7b}.dsh-sam-live-running .dsh-sam-live-latest{background:linear-gradient(110deg,#42bd7b 20%,#f2fff7 45%,#42bd7b 70%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:dsh-sam-live-shine 2.4s linear infinite}@keyframes dsh-sam-live-shine{from{background-position:180% 0}to{background-position:-20% 0}}.dsh-sam-live-final{color:var(--dsw-alias-label-tertiary);opacity:.82}.dsh-sam-load-live-btn{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;padding:0 4px;font-size:11px;line-height:16px;border-radius:4px;display:inline-flex;align-items:center;gap:3px;margin:2px 0;opacity:.85}.dsh-sam-load-live-btn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover);opacity:1}.dsh-sam-archive-btn{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;padding:0 4px;font-size:12px;line-height:16px;white-space:nowrap;align-self:start;min-width:max-content}.dsh-sam-archive-btn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover);border-radius:5px}.dsh-sam-more{width:100%;border:0;border-top:1px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-secondary);padding:9px 12px;text-align:left;font:inherit;font-size:12px;cursor:pointer}.dsh-sam-more:hover{background:var(--dsw-alias-bg-layer-2)}.dsh-sam-empty{padding:30px 12px;text-align:center;color:var(--dsw-alias-label-tertiary)}@media(max-width:560px){.dsh-sam-panel{padding:16px;max-width:100vw;overflow:hidden}.dsh-sam-controls{grid-template-columns:minmax(0,1fr);width:100%}.dsh-sam-controls>*{grid-column:auto!important;width:100%;box-sizing:border-box}.dsh-sam-controls input{grid-column:1/-1!important}.dsh-sam-row{grid-template-columns:8px minmax(0,1fr) auto 42px;gap:6px}.dsh-sam-meta{max-width:100%;overflow:hidden;text-overflow:ellipsis}.dsh-sam-archive-btn{white-space:nowrap;font-size:11px;padding:2px}.dsh-sam-list{width:100%;box-sizing:border-box}}.dsh-sam-thinking{display:inline-flex;align-items:center;gap:5px;font-size:11px;line-height:15px;color:var(--dsw-alias-label-secondary);font-weight:500}.dsh-sam-thinking::before{content:"";width:9px;height:9px;border-radius:50%;border:2px solid transparent;border-top-color:currentColor;border-right-color:currentColor;animation:dsh-sam-spin .7s linear infinite;flex:none}@keyframes dsh-sam-spin{to{transform:rotate(360deg)}}
.dsh-sam-side-btn{border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;padding:4px 4px 4px 10px;margin:-4px 0 -4px -6px;font-size:12px;line-height:16px;white-space:nowrap;align-self:start;min-width:24px;display:inline-flex;align-items:center;gap:2px;position:relative}
.dsh-sam-side-btn::after{content:"";position:absolute;left:6px;right:0;top:4px;bottom:4px;border-radius:5px;pointer-events:none}
.dsh-sam-side-btn:hover:not(:disabled){color:var(--dsw-alias-label-primary)}
.dsh-sam-side-btn:hover:not(:disabled)::after{background:var(--dsw-alias-interactive-bg-hover)}
.dsh-sam-side-btn:disabled{opacity:.4;cursor:not-allowed}
.dsh-sam-side-btn-compact{font-size:11px;line-height:15px;padding:5px 7px 5px 8px;margin:-4px -3px -4px -4px;border-radius:5px}
.dsh-sam-side-btn-compact::after{left:4px;right:3px;top:4px;bottom:4px}
.dsh-sam-lineage-title{max-width:220px;color:var(--dsw-alias-label-tertiary);text-overflow:ellipsis;white-space:nowrap;background:0 0;border:none;border-radius:12px;padding:4px 8px;font-family:inherit;font-size:12px;line-height:18px;overflow:hidden;cursor:pointer}
.dsh-sam-lineage-current{color:var(--dsw-alias-label-primary);cursor:default;font-weight:500}
.dsh-sam-dot.dsh-sam-dot-normal{background:transparent;box-shadow:inset 0 0 0 2px var(--dsw-alias-state-success-primary,#42bd7b)}
.dsh-sam-dot.dsh-sam-dot-abnormal{background:var(--dsw-alias-state-error-primary,#ef4444);box-shadow:0 0 0 3px rgba(236,19,19,.14)}
.dsh-sam-dot.dsh-sam-dot-ext{background:var(--dsw-alias-interactive-label-brand,#4f7cf7);opacity:.75}
.dsh-sam-dot.dsh-sam-dot-ext-running{background:#42bd7b;box-shadow:0 0 0 3px rgba(66,189,123,.16)}
.dsh-sam-ext-badge{display:inline-block;margin-left:6px;padding:1px 4px;border-radius:4px;background:rgba(79,124,247,.16);color:var(--dsw-alias-interactive-label-brand,#4f7cf7);font-size:10px;font-weight:500;vertical-align:middle}
.dsh-sam-ext-status{font-size:11px;line-height:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsh-sam-ext-status.dsh-sam-ext-running{color:#42bd7b}
.dsh-sam-ext-note{color:var(--dsw-alias-label-tertiary);font-size:10px;line-height:15px;opacity:.85}
.dsh-sam-row.dsh-sam-row-ext{cursor:default}
.dsh-sam-active-icon.dsh-sam-active-icon-ext{color:var(--dsw-alias-interactive-label-brand,#4f7cf7)}
.dsh-sam-prompt-host{display:none}
.dsh-sam-prompt-hide{display:none!important}
.dsh-sam-prompt{position:relative;margin-top:6px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-2);overflow:hidden;box-sizing:border-box;max-width:100%;width:calc(100% - 32px);margin-left:auto}
@media(max-width:560px){.dsh-sam-prompt{width:100%;margin-left:0}}
.dsh-sam-prompt-block-hidden{display:none!important}
.dsh-sam-prompt-bar{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;padding:4px 8px 0}
.dsh-sam-prompt-tab,.dsh-sam-prompt-fold{border:1px solid transparent;background:0 0;color:var(--dsw-alias-label-secondary);font-family:inherit;font-size:11px;line-height:16px;padding:2px 8px;border-radius:6px;cursor:pointer}
.dsh-sam-prompt-tab:hover,.dsh-sam-prompt-fold:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-sam-prompt-trigger{display:none;align-items:center;height:20px;padding:0 6px;border:0;border-radius:4px;background:0 0;color:var(--dsw-alias-label-tertiary);font-family:inherit;font-size:11px;line-height:16px;cursor:pointer}
.dsh-sam-prompt-trigger-on{display:inline-flex}
.dsh-sam-prompt-trigger:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-sam-prompt-notice,.dsh-sam-prompt-cut,.dsh-sam-prompt-head{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}
.dsh-sam-prompt-notice{display:block;padding:8px 10px;white-space:normal}
.dsh-sam-prompt-head{padding:6px 10px 0;white-space:normal}
.dsh-sam-prompt-cut{display:block;padding:0 10px 8px;overflow-wrap:anywhere}
.dsh-sam-prompt-body{padding:8px 10px;overflow-wrap:anywhere;white-space:pre-wrap;font-size:var(--dsh-content-font-size,13px);line-height:1.55}
.dsh-sam-prompt-body-hidden{display:none}
.dsh-sam-prompt-folded{max-height:340px;overflow:auto;box-shadow:inset 0 -10px 10px -10px rgba(0,0,0,.25)}
.dsh-sam-prompt-p{margin:0 0 8px}
.dsh-sam-prompt-body>:last-child{margin-bottom:0}
.dsh-sam-prompt-h{font-weight:600;margin:10px 0 6px;color:var(--dsw-alias-label-primary);line-height:1.35}
.dsh-sam-prompt-h1{font-size:1.28em}
.dsh-sam-prompt-h2{font-size:1.18em}
.dsh-sam-prompt-h3{font-size:1.1em}
.dsh-sam-prompt-h4,.dsh-sam-prompt-h5,.dsh-sam-prompt-h6{font-size:1em;color:var(--dsw-alias-label-secondary)}
.dsh-sam-prompt-list{margin:6px 0;padding-left:20px}
.dsh-sam-prompt-li{margin:2px 0}
.dsh-sam-prompt-list .dsh-sam-prompt-list{margin:2px 0;padding-left:18px}
.dsh-sam-prompt-quote{border-left:3px solid var(--dsw-alias-border-l2);margin:6px 0;padding:2px 0 2px 10px;color:var(--dsw-alias-label-secondary)}
.dsh-sam-prompt-quote .dsh-sam-prompt-quote{margin:4px 0}
.dsh-sam-prompt-rule{border:none;border-top:1px solid var(--dsw-alias-border-l2);margin:10px 0}
.dsh-sam-prompt-code{margin:8px 0;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}
.dsh-sam-prompt-code-lang{display:block;padding:2px 8px;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);border-bottom:1px solid var(--dsw-alias-border-l2);white-space:normal}
.dsh-sam-prompt-pre{margin:0;padding:8px 10px;overflow:auto;white-space:pre;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.5}
.dsh-sam-prompt-icode{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.92em;background:var(--dsw-alias-bg-layer-3);border-radius:4px;padding:1px 4px}
.dsh-sam-prompt-link{color:var(--dsw-alias-interactive-label-brand);text-decoration:underline;overflow-wrap:anywhere}
.dsh-sam-scope-combo{grid-row:2;grid-column:1;position:relative;display:flex;align-items:center;min-width:0;height:40px;box-sizing:border-box}
.dsh-sam-scope-combo>input{width:100%;height:30px;box-sizing:border-box;padding:0 22px 0 8px!important;font-size:11px!important;line-height:normal!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-sam-scope-caret{position:absolute;right:7px;top:50%;transform:translateY(-50%);font-size:9px;line-height:1;color:var(--dsw-alias-label-tertiary);pointer-events:none}
.dsh-sam-scope-list{position:absolute;z-index:30;top:calc(100% + 4px);left:0;right:0;max-height:min(320px,50vh);overflow:auto;box-sizing:border-box;padding:4px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-2);background:var(--dsw-alias-bg-layer-3,var(--dsw-alias-bg-layer-2));box-shadow:var(--dsw-shadow-lv2)}
.dsh-sam-scope-option{display:flex;flex-direction:column;gap:1px;min-width:0;padding:5px 8px;border-radius:6px;cursor:pointer}
.dsh-sam-scope-option-active{background:var(--dsw-alias-interactive-bg-hover)}
.dsh-sam-scope-option-selected{box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l2)}
.dsh-sam-scope-option-disabled{opacity:.5;cursor:not-allowed}
.dsh-sam-scope-name{font-size:12px;line-height:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-sam-scope-path{font-size:10px;line-height:14px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-sam-scope-empty,.dsh-sam-scope-warn{padding:4px 8px;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}
.dsh-sam-scope-warn{color:var(--dsw-alias-state-warning-primary,#d6a646)}
.dsh-sam-agent-name{display:inline-block;flex:0 1 auto;min-width:0;max-width:32%;margin-left:6px;line-height:16px;color:var(--dsw-alias-label-tertiary);font-size:10px;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}
.dsh-sam-active-title .dsh-sam-agent-name{line-height:15px;max-width:38%}
.dsh-sam-stats-btn{flex:none;align-self:flex-start;margin-left:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);border-radius:6px;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:16px;white-space:nowrap;cursor:pointer;padding:2px 8px}
.dsh-sam-stats-btn:hover,.dsh-sam-stats-btn-on{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dsh-sam-stats{order:0;display:flex;flex-direction:column;gap:8px;box-sizing:border-box;max-height:min(42vh,300px);overflow:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-2);padding:10px 12px}
.dsh-sam-stats-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap}
.dsh-sam-stats-title{min-width:0;overflow-wrap:anywhere;font-size:12px;font-weight:600;line-height:17px;color:var(--dsw-alias-label-primary)}
.dsh-sam-stats-cover{flex:none;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
.dsh-sam-stats-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 14px}
.dsh-sam-stats-item{display:flex;align-items:baseline;gap:8px;min-width:0;font-size:11px;line-height:16px}
.dsh-sam-stats-label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary)}
.dsh-sam-stats-value{flex:none;margin-left:auto;white-space:nowrap;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary)}
.dsh-sam-stats-empty,.dsh-sam-stats-note{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}
@media(max-width:560px){.dsh-sam-stats{gap:5px;padding:7px 9px}.dsh-sam-stats-head{gap:6px}.dsh-sam-stats-title{font-size:11px;line-height:15px}.dsh-sam-stats-cover{font-size:10px;line-height:14px}.dsh-sam-stats-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 10px}.dsh-sam-stats-item{font-size:10px;line-height:14px;gap:6px}.dsh-sam-stats-value{white-space:normal;overflow-wrap:anywhere;text-align:right}.dsh-sam-stats-empty,.dsh-sam-stats-note{font-size:10px;line-height:14px}}
`

if (!document.querySelector('style[data-plugin-css="dsh-subagent-workspace-ui"]')) { const tag=document.createElement('style'); tag.dataset.pluginCss='dsh-subagent-workspace-ui'; tag.textContent=css; document.head.appendChild(tag) }
const DAY=86400000, PAGE=40, key='dsh-subagent-workspace-ui/preferences', defaultTabs=[{id:'all',nameKey:'tab.all',regex:'__ALL__'},{id:'other',nameKey:'tab.other',regex:'__OTHER__'},{id:'preset-review',nameKey:'tab.audit',regex:'\\b(?:re[- ]?)?review\\b|\\baudit\\b|\\bverify\\b|\\bverification\\b|\\binspect\\b|审计|评审|复核|核查|验证'},{id:'preset-test',nameKey:'tab.test',regex:'\\btests?\\b|\\bspecs?\\b|测试'},{id:'preset-implement',nameKey:'tab.implement',regex:'\\bimplement(?:ation)?\\b|\\bfeatures?\\b|\\bdevelop(?:ment)?\\b|\\bfix(?:es|ed)?\\b|\\brepair\\b|实现|开发|修复|修改'},{id:'preset-planning',nameKey:'tab.planning',regex:'\\bplans?\\b|\\bplanning\\b|\\bdesign\\b|\\broadmap\\b|规划|计划|方案|设计'}]
const DEFAULT_LIGHT_BG='#edf3fe', DEFAULT_DARK_BG='#1c2333'
const load=()=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
const EXTERNAL_REMOVED_LIMIT=500
const externalRemovedCap=list=>{const seen=new Set();const kept=(Array.isArray(list)?list:[]).filter(id=>typeof id==='string'&&id&&!seen.has(id)&&Boolean(seen.add(id)));return kept.length>EXTERNAL_REMOVED_LIMIT?kept.slice(kept.length-EXTERNAL_REMOVED_LIMIT):kept}
const externalRemovedAdd=(list,id)=>externalRemovedCap([...(Array.isArray(list)?list:[]).filter(x=>x!==id),id])

const age=(tr,stamp)=>{const seconds=Math.max(0,Math.floor((Date.now()-(stamp||Date.now()))/1000));if(seconds<60)return tr('age.sAgo',{s:seconds});const minutes=Math.floor(seconds/60);if(minutes<60)return tr('age.mAgo',{m:minutes});const hours=Math.floor(minutes/60);if(hours<24)return tr('age.hmAgo',{h:hours,m:minutes%60});return tr('age.dAgo',{d:Math.floor(hours/24)})}
function roundedPercentUnits(cacheReadTokens,denominator,decimalPlaces){
  const scale=(decimalPlaces===0?1:10)*100
  const doubledScale=scale*2
  const denominatorQuotient=Math.floor(denominator/doubledScale)
  const denominatorRemainder=denominator%doubledScale
  let lower=0
  let upper=scale
  while(lower<upper){
    const candidate=Math.floor((lower+upper+1)/2)
    const factor=candidate*2-1
    if(cacheReadTokens>=factor*denominatorQuotient+Math.ceil(factor*denominatorRemainder/doubledScale))lower=candidate
    else upper=candidate-1
  }
  return lower
}
function displayPercentUnits(units,decimalPlaces){
  if(decimalPlaces===0)return String(units)
  const whole=Math.floor(units/10)
  const tenths=units%10
  return tenths===0?String(whole):`${whole}.${tenths}`
}
function formatCacheHitPercent(cacheReadTokens,promptTokens,decimalPlaces){
  if(promptTokens===0)return null
  const missedInputTokens=promptTokens-cacheReadTokens
  if(missedInputTokens===0)return '100'
  const roundedUnits=roundedPercentUnits(cacheReadTokens,promptTokens,decimalPlaces)
  if(roundedUnits<(decimalPlaces===0?100:1e3))return displayPercentUnits(roundedUnits,decimalPlaces)
  let distinguishingPlaces=1
  let scaledDoubleGap=missedInputTokens*200
  const denominatorTens=Math.floor(promptTokens/10)
  while(scaledDoubleGap<=denominatorTens){
    scaledDoubleGap*=10
    distinguishingPlaces+=1
  }
  const denominatorOnes=promptTokens%10
  let roundedLoss=5
  for(let loss=1;loss<5;loss+=1){
    const factor=loss*2+1
    const threshold=factor*denominatorTens+Math.floor(factor*denominatorOnes/10)
    if(scaledDoubleGap<=threshold){
      roundedLoss=loss
      break
    }
  }
  return `99.${'9'.repeat(distinguishingPlaces-1)}${10-roundedLoss}`
}
const title=s=>s.title||s.displayTitle||s.id, short=(tr,v)=>v?v.replace(/^session-/,'').slice(0,8):tr('unknown'), workspace=(tr,s)=>s?.cwd?s.cwd.split(/[\\/]/).filter(Boolean).pop():tr('unknownWorkspace'), modeLabel=(tr,m)=>m==='one-shot'?tr('oneShot'):m==='continuable'?tr('continuable'):m==='external'?tr('external'):tr('typeLoading'), // Token arithmetic shared by every usage surface, mirroring the official chat
num=(v)=>typeof v==='number'&&Number.isFinite(v)?v:undefined,
billedTokens=(u)=>{const uncached=num(u?.uncachedInputTokens),read=num(u?.cacheReadTokens),write=num(u?.cacheWriteTokens);return uncached==null||read==null||write==null?undefined:uncached+read+write},
cacheHitText=(read,billed)=>billed==null||billed<=0||read==null?null:read>=billed?'100':formatCacheHitPercent(read,billed,0),
tpsText=(tokens,ms)=>{const decodeTokens=num(tokens),decodeMs=num(ms);if(decodeTokens==null||decodeMs==null||decodeTokens<=0||decodeMs<=0)return null;const tps=decodeTokens/(decodeMs/1e3);return tps>=10?String(Math.round(tps)):String(Math.round(tps*10)/10)},
durationText=(ms)=>ms>=10000?`${Math.round(ms/1000)}s`:`${(ms/1000).toFixed(1)}s`,
fmt=(tr,n)=>n==null?tr('unknown'):n>=1e6?`${(n/1e6).toFixed(1)}m`:n>=1e3?`${(n/1e3).toFixed(1)}k`:String(n), promptPreview=s=>String(s?.prompt||s?.projectionValues?.prompt||'').slice(0,100),// The single usage reader: the host tokenUsage buckets plus the sessionStats
usageStats=(tr,row)=>{const values=row?.projectionValues,u=values?.tokenUsage,s=values?.sessionStats,billed=billedTokens(u),cacheRead=num(u?.cacheReadTokens),output=num(u?.outputTokens);return{total:billed==null||output==null?undefined:billed+output,billed,uncached:num(u?.uncachedInputTokens),cacheRead,cacheWrite:num(u?.cacheWriteTokens),output,hit:cacheHitText(cacheRead,billed),tps:tpsText(num(s?.decodeTokens),num(s?.decodeMs)),turns:num(s?.turns)??num(values?.turns)??tr('unknown'),steps:num(s?.steps)??num(values?.steps)??tr('unknown'),llmMs:num(s?.llmMs),toolMs:num(s?.toolMs),ttftMs:num(s?.ttftMs)}},
statsLine=(tr,row)=>{const u=usageStats(tr,row),parts=[tr('stats.usage',{input:fmt(tr,u.billed),uncached:fmt(tr,u.uncached),output:fmt(tr,u.output)})];if(u.hit!=null)parts.push(tr('stats.hit',{percent:u.hit}));if(u.tps!=null)parts.push(tr('stats.tps',{tps:u.tps}));parts.push(tr('stats.turns',{turns:u.turns}));parts.push(tr('stats.steps',{steps:u.steps}));return parts.join(' · ')},
statsUsageTitle=(tr,row)=>{const u=usageStats(tr,row),lines=[tr('stats.titleLine'),tr('stats.f.total',{value:fmt(tr,u.total)}),tr('stats.f.billed',{value:fmt(tr,u.billed)}),tr('stats.f.uncached',{value:fmt(tr,u.uncached)}),tr('stats.f.cacheRead',{value:fmt(tr,u.cacheRead)}),tr('stats.f.cacheWrite',{value:fmt(tr,u.cacheWrite)}),tr('stats.f.output',{value:fmt(tr,u.output)}),tr('stats.f.hit',{value:u.hit!=null?`${u.hit}%`:tr('unknown')}),tr('stats.f.tps',{value:u.tps!=null?tr('stats.tps',{tps:u.tps}):tr('unknown')}),tr('stats.f.turns',{value:u.turns}),tr('stats.f.steps',{value:u.steps})];if(u.llmMs!=null)lines.push(tr('stats.f.llm',{value:durationText(u.llmMs)}));if(u.toolMs!=null)lines.push(tr('stats.f.tool',{value:durationText(u.toolMs)}));if(u.ttftMs!=null)lines.push(tr('stats.f.ttft',{value:durationText(u.ttftMs)}));return lines.join('\n')}
const category=(tr,name)=>{const clean=name.trim();const part=clean.split(/[:：|—–-]/)[0].trim();return part.length>1&&part.length<28?part:clean.split(/\\s+/).slice(0,2).join(' ')||tr('uncategorized')},rootSession=(byId,id)=>{let current=id,seen=new Set();while(current&&byId[current]?.origin==='subagent'&&byId[current].parentId&&!seen.has(current)){seen.add(current);current=byId[current].parentId}return current}
const projectionMode=(s)=>{const raw=s?.projectionValues?.subagent,identity=raw?.identity,mode=identity?identity.mode:raw?.mode;return mode==='one-shot'||mode==='continuable'?mode:undefined}
const knownMode=mode=>mode==='one-shot'||mode==='continuable'||mode==='external'?mode:undefined
const catalogNameOf=(value)=>typeof value==='string'&&value.trim()?value:undefined
const catalogEntriesOf=(state,parentId)=>{const legacy=state?.subagentsByParent?.[parentId]?.entries;if(Array.isArray(legacy))return legacy.filter(e=>e.kind==='child').map(e=>({id:e.id,mode:knownMode(e.mode),label:e.label}));const projected=state?.byId?.[parentId]?.projectionValues?.subagentCatalog??state?.projectionsBySession?.[parentId]?.values?.subagentCatalog;return Array.isArray(projected)?projected.filter(e=>e&&e.id).map(e=>({id:e.id,mode:knownMode(e.mode),label:e.label,agentName:catalogNameOf(e.name)})):[]}
const catalogEntryOf=(state,parentId,childId)=>catalogEntriesOf(state,parentId).find(e=>e.id===childId)
const catalogParents=(state) =>{
  const parents=new Set()
  Object.keys(state?.subagentsByParent||{}).forEach(id=>parents.add(id))
  Object.keys(state?.byId||{}).forEach(id=>{if(state?.byId?.[id]?.projectionValues?.subagentCatalog)parents.add(id)})
  Object.keys(state?.projectionsBySession||{}).forEach(id=>{if(state?.projectionsBySession?.[id]?.values?.subagentCatalog)parents.add(id)})
  return [...parents].map(parentId=>({parentId,entries:catalogEntriesOf(state,parentId)}))
}
const childModeOf=(s,catalog)=>catalog?.mode??projectionMode(s)
const modeMap=state=>{const map={};catalogParents(state).forEach(({entries})=>{entries.forEach(entry=>{if(map[entry.id]===undefined)map[entry.id]=entry})});return map}
const deletedExternalOf=(removedExternal,externalStates)=>{const removed=new Set(Array.isArray(removedExternal)?removedExternal:[]);return (id)=>removed.has(id)&&externalStates?.[id]?.status!=='running'}
const sessionEntitiesOf=(answers)=>{
  const absent=new Set()
  const present=new Set()
  const list=Array.isArray(answers)?answers:[answers]
  for(const answer of list){
    if(!answer||typeof answer!=='object')continue
    if(answer.ok===false)continue
    if(answer.root!=='read')continue
    const gone=Array.isArray(answer.absent)?answer.absent:[]
    const there=Array.isArray(answer.present)?answer.present:[]
    for(const id of there){if(typeof id==='string'&&id)present.add(id)}
    for(const id of gone){if(typeof id==='string'&&id)absent.add(id)}
  }
  for(const id of present)absent.delete(id)
  return absent
}
const absentRowOf=(absent,externalStates)=>{const gone=absent instanceof Set?absent:new Set();return (id)=>gone.has(id)&&externalStates?.[id]?.status!=='running'}
const externalRowsOf=(tr,state,externalStates,removedExternal,absent)=>{
  const byId=state?.byId||{}
  const rows=[]
  const seen=new Set()
  const deleted=deletedExternalOf(removedExternal,externalStates)
  const gone=absentRowOf(absent,externalStates)
  catalogParents(state).forEach(({parentId,entries})=>{
    const parent=byId[parentId]
    if(!parent)return
    entries.forEach(entry=>{
      if(entry.mode!=='external'||byId[entry.id]||seen.has(entry.id))return
      if(deleted(entry.id))return
      if(gone(entry.id))return
      const root=rootSession(byId,parentId)
      const owner=byId[root]||parent
      const external=externalStates[entry.id]
      const startedAt=typeof external?.startedAt==='number'?external.startedAt:0
      const cwd=owner.cwd||parent.cwd
      seen.add(entry.id)
      rows.push({id:entry.id,parentId,origin:'external',name:entry.label||short(tr,entry.id),agentName:entry.agentName,mode:'external',label:entry.label,createdAt:startedAt||undefined,updatedAt:startedAt,cwd,parentCwd:cwd,running:false,external})
    })
  })
  return rows
}, highlight=(text,term)=>{if(!term)return text;const parts=String(text).split(new RegExp(`(${term.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&')})`,'ig'));return parts.map((part,i)=>i%2?jsx('mark',{children:part},i):part)}
const modelText=(row)=>{const sel=row?.projectionValues?.modelSelection,shown=sel?.next??sel?.lastUsed;if(!shown||!shown.provider||!shown.model)return '';return shown.reasoningEffort?`${shown.provider}/${shown.model} · ${shown.reasoningEffort}`:`${shown.provider}/${shown.model}`}
const modelLabel=(tr,row)=>{const text=modelText(row);return text?tr('model.label',{model:text}):tr('modelUnknown')}
const modelCompact=(tr,row)=>modelText(row)||tr('modelUnknown')
const modeModelLine=(tr,row)=>`${tr('mode.label',{mode:modeLabel(tr,row?.mode)})} · ${modelLabel(tr,row)}`
const modeModelCompact=(tr,row)=>`${modeLabel(tr,row?.mode)} · ${modelCompact(tr,row)}`
const terminalOf=(row)=>{const timing=row?.projectionValues?.subagentTiming,completed=timing?.lastTurnCompleted;if(completed!==true&&completed!==false)return undefined;if(timing?.active!==undefined)return undefined;return completed?'normal':'abnormal'}
const terminalClass=(row)=>{if(row?.running)return '';const ended=terminalOf(row);return ended===undefined?'':` dsh-sam-dot-${ended}`}
const terminalTitle=(tr,row)=>{if(row?.running)return undefined;const ended=terminalOf(row);return ended===undefined?undefined:ended==='normal'?tr('end.normalNamed',{name:row?.name}):tr('end.abnormalNamed',{name:row?.name})}
const asideButton=(options)=>{
  const addressOf=options.addressOf
  if(typeof addressOf!=='function')return null
  const tr=options.tr
  let address=null
  try{address=addressOf(options.row)}catch(error){console.warn('subagent-workspace-ui: sidebar address lookup failed',error);address=null}
  if(address===undefined)return null
  return jsx('button',{type:'button',className:options.compact?'dsh-sam-side-btn dsh-sam-side-btn-compact':'dsh-sam-side-btn',disabled:!address,title:address?tr('openInSidebar'):tr('openInSidebarUnavailable'),'aria-label':address?tr('openInSidebar.named',{name:options.row.name}):tr('openInSidebarUnavailable'),onClick:event=>{event.stopPropagation();if(!address)return;if(typeof options.open==='function'&&options.open(address)===true){if(typeof options.onOpened==='function')options.onOpened();return}window.alert(tr('openInSidebarFailed'))},children:'◫'})
}
const isExternalRow=(row)=>row?.mode==='external'
const isExternalMode=(mode)=>mode==='external'
const providerIdOf=(value)=>{
  if(typeof value!=='string')return undefined
  const clean=value.trim()
  return /^[a-z0-9][a-z0-9._-]*$/i.test(clean)&&clean.length<=48?clean:undefined
}
const externalStatesOf=(payload)=>{
  const states={}
  if(!payload||payload.ok===false)return states
  const active=Array.isArray(payload.active)?payload.active:[]
  const ended=Array.isArray(payload.ended)?payload.ended:[]
  const rankOf=run=>typeof run?.seq==='number'?run.seq:0
  const finished=[...ended].filter(run=>run&&typeof run.id==='string').sort((a,b)=>rankOf(a)-rankOf(b))
  for(const run of finished){
    const previous=states[run.id]
    states[run.id]={status:'ended',provider:providerIdOf(run.provider),runId:typeof run.runId==='string'?run.runId:undefined,startedAt:run.startedAt,endedAt:run.endedAt,stopReason:typeof run.stopReason==='string'?run.stopReason:undefined,durationMs:typeof run.durationMs==='number'&&Number.isFinite(run.durationMs)?Math.max(0,run.durationMs):undefined,historyCount:(previous?.historyCount||0)+1}
  }
  for(const run of active){
    if(!run||typeof run.id!=='string')continue
    const previous=states[run.id]
    if(previous&&previous.status==='running')continue
    states[run.id]={status:'running',provider:providerIdOf(run.provider),runId:typeof run.runId==='string'?run.runId:undefined,startedAt:run.startedAt,historyCount:previous?.historyCount||0}
  }
  return states
}
const STOP_REASONS=['completed','aborted','error','refusal','max-tokens']
const externalStopLabel=(tr,stopReason)=>{
  if(!stopReason)return tr('ext.stop.unknown')
  return STOP_REASONS.includes(stopReason)?tr(`ext.stop.${stopReason}`):tr('ext.stop.unknown')
}
const externalEngineName=(tr,provider)=>!provider?tr('ext.engineUnknown'):provider==='claude-code'?tr('ext.engine.claudeCode'):provider==='codex'?tr('ext.engine.codex'):provider
const externalStatusText=(tr,state)=>{
  if(!state)return tr('ext.status.unknown')
  if(state.status==='running')return state.provider?tr('ext.status.runningEngine',{engine:externalEngineName(tr,state.provider)}):tr('ext.status.running')
  if(state.status==='ended'){
    const reason=externalStopLabel(tr,state.stopReason)
    const duration=typeof state.durationMs==='number'?tr('ext.duration',{seconds:Math.max(0,Math.round(state.durationMs/1000))}):null
    return duration?tr('ext.status.endedDetail',{reason,duration}):tr('ext.status.ended',{reason})
  }
  return tr('ext.status.unknown')
}
const externalStatusTitle=(tr,state)=>{
  if(!state)return tr('ext.title.unknown')
  if(state.status==='running')return tr('ext.title.running',{engine:externalEngineName(tr,state.provider)})
  if(state.status==='ended')return tr('ext.title.ended',{reason:externalStopLabel(tr,state.stopReason),engine:externalEngineName(tr,state.provider)})
  return tr('ext.title.unknown')
}
const externalDotClass=(state)=>{
  if(state?.status==='running')return ' dsh-sam-dot-ext-running'
  return ' dsh-sam-dot-ext'
}
const externalStopTargetOf=(row,external)=>{
  if(!isExternalRow(row))return null
  const state=external?.[row.id]
  if(!state||state.status!=='running'||!state.runId)return null
  return {runId:state.runId,id:row.id}
}

function numberOrUndefined(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}
function rangeDuration(ms) {
  const value = numberOrUndefined(ms)
  if (value == null || value < 0) return ''
  if (value < 60000) return durationText(value)
  const minutes = Math.floor(value / 60000)
  const seconds = Math.round((value % 60000) / 1000)
  return seconds === 60 ? `${minutes + 1}m0s` : `${minutes}m${seconds}s`
}
function percentText(ok, decided) {
  if (!(decided > 0)) return ''
  return String(Math.round((ok / decided) * 1000) / 10)
}
function aggregateStats(rows, tr) {
  const list = Array.isArray(rows) ? rows : []
  const stats = { total: 0, running: 0, ended: 0, unknown: 0, withData: 0, external: 0, success: { ok: 0, decided: 0, unavailable: 0, percent: null } }
  let billed = 0, output = 0, cacheRead = 0, billedRows = 0, outputRows = 0
  let llmMs = 0, toolMs = 0, decodeMs = 0, decodeTokens = 0
  let ttftMs = 0, ttftSteps = 0
  let llmSeen = false, toolSeen = false, decodeSeen = false, ttftSeen = false
  for (const row of list) {
    stats.total += 1
    const external = isExternalRow(row)
    if (external) stats.external += 1
    if (row.running) stats.running += 1
    else if (external) {
      if (row.external && row.external.status === 'ended') stats.ended += 1
      else stats.unknown += 1
    } else if (terminalOf(row) === undefined) stats.unknown += 1
    else stats.ended += 1
    const values = row.projectionValues
    const session = values ? values.sessionStats : undefined
    if (session) stats.withData += 1
    const usage = usageStats(tr, row)
    if (usage.billed != null) {
      billed += usage.billed
      cacheRead += usage.cacheRead == null ? 0 : usage.cacheRead
      billedRows += 1
    }
    if (usage.output != null) {
      output += usage.output
      outputRows += 1
    }
    if (session) {
      const rowLlm = numberOrUndefined(session.llmMs), rowTool = numberOrUndefined(session.toolMs), rowDecodeMs = numberOrUndefined(session.decodeMs), rowDecodeTokens = numberOrUndefined(session.decodeTokens), rowTtftMs = numberOrUndefined(session.ttftMs), rowTtftSteps = numberOrUndefined(session.ttftSteps)
      if (rowLlm != null) { llmMs += rowLlm; llmSeen = true }
      if (rowTool != null) { toolMs += rowTool; toolSeen = true }
      if (rowDecodeMs != null && rowDecodeMs > 0 && rowDecodeTokens != null) { decodeMs += rowDecodeMs; decodeTokens += rowDecodeTokens; decodeSeen = true }
      if (rowTtftMs != null && rowTtftSteps != null && rowTtftSteps > 0) { ttftMs += rowTtftMs; ttftSteps += rowTtftSteps; ttftSeen = true }
    }
    if (!row.running) {
      const verdict = terminalOf(row)
      if (verdict === undefined) stats.success.unavailable += 1
      else {
        stats.success.decided += 1
        if (verdict === 'normal') stats.success.ok += 1
      }
    }
  }
  if (billedRows > 0) {
    stats.billed = billed
    stats.hit = cacheHitText(cacheRead, billed)
  }
  if (outputRows > 0) stats.output = output
  if (stats.billed != null && stats.output != null) stats.totalTokens = stats.billed + stats.output
  if (llmSeen) stats.llmMs = llmMs
  if (toolSeen) stats.toolMs = toolMs
  if (decodeSeen && decodeMs > 0) {
    stats.decodeMs = decodeMs
    stats.tps = tpsText(decodeTokens, decodeMs)
  }
  if (ttftSeen && ttftSteps > 0) stats.ttftAvgMs = ttftMs / ttftSteps
  if (stats.success.decided > 0) stats.success.percent = percentText(stats.success.ok, stats.success.decided)
  return stats
}
function statsItems(stats, tr) {
  const items = []
  const push = (key, label, value) => {
    if (value == null || value === '') return
    items.push({ key, label, value })
  }
  push('total', tr('stats.r.total'), String(stats.total))
  push('running', tr('stats.r.running'), String(stats.running))
  push('ended', tr('stats.r.ended'), String(stats.ended))
  push('unknown', tr('stats.r.unknown'), String(stats.unknown))
  push('billed', tr('stats.r.billed'), stats.billed == null ? null : fmt(tr, stats.billed))
  push('output', tr('stats.r.output'), stats.output == null ? null : fmt(tr, stats.output))
  push('totalTokens', tr('stats.r.totalTokens'), stats.totalTokens == null ? null : fmt(tr, stats.totalTokens))
  push('hit', tr('stats.r.hit'), stats.hit == null ? null : tr('stats.percent', { percent: stats.hit }))
  push('llm', tr('stats.r.llm'), stats.llmMs == null ? null : rangeDuration(stats.llmMs))
  push('tool', tr('stats.r.tool'), stats.toolMs == null ? null : rangeDuration(stats.toolMs))
  push('decode', tr('stats.r.decode'), stats.decodeMs == null ? null : rangeDuration(stats.decodeMs))
  push('ttft', tr('stats.r.ttft'), stats.ttftAvgMs == null ? null : rangeDuration(stats.ttftAvgMs))
  push('tps', tr('stats.r.tps'), stats.tps == null ? null : tr('stats.tps', { tps: stats.tps }))
  push('success', tr('stats.r.success'), successText(stats, tr))
  return items
}
function successText(stats, tr) {
  const percent = stats.success.percent
  if (percent == null) return tr('stats.unavailable')
  if (stats.success.unavailable > 0) return tr('stats.successDetail', { percent, ok: stats.success.ok, decided: stats.success.decided, unknown: stats.success.unavailable })
  return tr('stats.successPlain', { percent, ok: stats.success.ok, decided: stats.success.decided })
}

const EXTERNAL_POLL_MS=2500
const EXTERNAL_STATUS_URL='/api/dsh-subagent-workspace-ui/external-status'
const EXTERNAL_STOP_URL='/api/dsh-subagent-workspace-ui/external-stop'
const SESSION_ENTITY_URL='/api/dsh-subagent-workspace-ui/session-entity'
function useExternalStatus(enabled){
  const [payload,setPayload]=React.useState(null),[failed,setFailed]=React.useState(false)
  React.useEffect(()=>{
    if(!enabled){setFailed(false);return}
    let alive=true,inFlight=false
    const fetchOnce=async()=>{
      if(!alive||inFlight)return
      inFlight=true
      try{
        const response=await fetch(EXTERNAL_STATUS_URL,{headers:{accept:'application/json'},cache:'no-store',credentials:'same-origin'})
        if(!response.ok)throw new Error(`HTTP ${response.status}`)
        const data=await response.json()
        if(!alive)return
        setPayload(data&&data.ok!==false?data:null)
        setFailed(false)
      }catch(error){
        if(!alive)return
        console.warn('subagent-workspace-ui: external-agent status is unavailable',error)
        setFailed(true)
      }finally{
        inFlight=false
      }
    }
    fetchOnce()
    const timer=setInterval(fetchOnce,EXTERNAL_POLL_MS)
    return()=>{alive=false;clearInterval(timer)}
  },[enabled])
  const states=React.useMemo(()=>externalStatesOf(payload),[payload])
  return {states,failed}
}
const SESSION_ENTITY_BATCH=100
const SESSION_ENTITY_CACHE_LIMIT=500
function useSessionEntities(ids,phase){
  const key=[...new Set((ids||[]).filter(id=>typeof id==='string'&&id))].sort().join(',')
  const [absent,setAbsent]=React.useState(new Set)
  React.useEffect(()=>{
    if(!key)return
    let alive=true
    const wanted=key.split(',')
    const fetchBatch=async batch=>{
      const query=batch.map(id=>`id=${encodeURIComponent(id)}`).join('&')
      const response=await fetch(`${SESSION_ENTITY_URL}?${query}`,{headers:{accept:'application/json'},cache:'no-store',credentials:'same-origin'})
      if(!response.ok)throw new Error(`HTTP ${response.status}`)
      return response.json()
    }
    const run=async()=>{
      const answers=[]
      for(let at=0;at<wanted.length;at+=SESSION_ENTITY_BATCH){
        const batch=wanted.slice(at,at+SESSION_ENTITY_BATCH)
        try{
          answers.push(await fetchBatch(batch))
        }catch(error){
          if(!alive)return
          console.warn('subagent-workspace-ui: session existence is unavailable for one batch',error)
        }
      }
      if(!alive)return
      const found=sessionEntitiesOf(answers)
      if(!found.size)return
      setAbsent(previous=>{
        const next=new Set(previous)
        for(const id of found){next.delete(id);next.add(id)}
        const all=[...next]
        return new Set(all.slice(Math.max(0,all.length-SESSION_ENTITY_CACHE_LIMIT)))
      })
    }
    const task=run()
    if(task&&typeof task.catch==='function')task.catch(error=>console.warn('subagent-workspace-ui: session existence probe failed',error))
    return()=>{alive=false}
  },[key,phase])
  return absent
}
async function requestExternalStop(runId){
  try{
    const response=await fetch(EXTERNAL_STOP_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({runId}),credentials:'same-origin'})
    let data=null
    try{data=await response.json()}catch{}
    return {ok:response.ok&&Boolean(data&&data.ok),status:response.status,error:data&&data.error?String(data.error):`HTTP ${response.status}`}
  }catch(error){
    return {ok:false,status:0,error:error&&error.message?String(error.message):'network'}
  }
}

let sessionsRt=null
const NOOP=()=>()=>{}

const RETAIN_SOURCE='subagentWorkspaceUi'
const RETAIN_LIMIT=8
const retainOrder=['float','panel']
const retainWants=new Map()
const retainEntries=new Map()
const retainListeners=new Set()
const retainSignature=(want)=>`${want.parentId||''}|${want.mode||''}`
const retainTarget=(want)=>want.parentId&&want.mode?{parentSessionId:want.parentId,childSessionId:want.childId,mode:want.mode}:want.childId
const retainNotify=()=>{retainListeners.forEach(listener=>{try{listener()}catch(error){console.warn('subagent-workspace-ui: retain listener failed',error)}})}
const retainDispose=(reference)=>{if(!reference)return;try{if(typeof reference.release==='function')reference.release();else if(typeof reference.dispose==='function')reference.dispose()}catch(error){console.warn('subagent-workspace-ui: unable to release a retained session',error)}}
const retainBindingOf=(reference)=>{if(!reference)return null;try{const binding=reference.binding;return binding&&(binding.session||binding.eventSource)?binding:null}catch{return null}}
const retainDrop=(childId)=>{const entry=retainEntries.get(childId);if(!entry)return false;retainEntries.delete(childId);retainDispose(entry.reference);return true}
const retainAcquire=(want)=>{const runtime=sessionsRt;if(!runtime||typeof runtime.retain!=='function')return null;let reference=null;try{reference=runtime.retain(retainTarget(want),{source:RETAIN_SOURCE})}catch(error){console.warn('subagent-workspace-ui: unable to retain a live session',want.childId,error);return null}const binding=retainBindingOf(reference);if(!binding){retainDispose(reference);return null}return {reference,binding,signature:retainSignature(want)}}
const retainSync=()=>{const ranked=[];for(const owner of retainOrder){const group=retainWants.get(owner);if(!group)continue;const list=[...group.values()].filter(want=>want&&want.childId);list.sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));for(const want of list)ranked.push(want)}const kept=[],seen=new Set();for(const want of ranked){if(kept.length>=RETAIN_LIMIT)break;if(seen.has(want.childId))continue;seen.add(want.childId);kept.push(want)}let changed=false;for(const childId of [...retainEntries.keys()]){const want=kept.find(item=>item.childId===childId);if(!want||retainSignature(want)!==retainEntries.get(childId)?.signature){if(retainDrop(childId))changed=true}}for(const want of kept){if(retainEntries.has(want.childId))continue;const entry=retainAcquire(want);if(entry){retainEntries.set(want.childId,entry);changed=true}}if(changed)retainNotify()}
const retainDeclare=(owner,wants)=>{const group=new Map();for(const want of wants)if(want&&want.childId)group.set(want.childId,want);retainWants.set(owner,group);retainSync()}
const retainClear=(owner)=>{if(retainWants.delete(owner))retainSync()}
const retainReleaseAll=()=>{retainWants.clear();let changed=false;for(const childId of [...retainEntries.keys()])if(retainDrop(childId))changed=true;if(changed)retainNotify()}
const liveBindingFor=(childId)=>{const entry=retainEntries.get(childId);if(entry){const own=retainBindingOf(entry.reference);if(own)return own}try{return sessionsRt?.binding?.(childId)||null}catch{return null}}
const retainOwned=(childId)=>retainEntries.has(childId)
const retainSettled=async(childId)=>{const entry=retainEntries.get(childId);if(!entry)return;try{await entry.reference.ready}catch{}}
const retainSubscribe=(listener)=>{retainListeners.add(listener);return()=>{retainListeners.delete(listener)}}
const continueFaceFor=(rowId,fallbackIds)=>{
  const owned=retainOwned(rowId)?liveBindingFor(rowId)?.session:null
  if(owned&&typeof owned.prompt==='function')return owned
  for(const id of fallbackIds){
    if(!id||id===rowId)continue
    const face=liveBindingFor(id)?.session
    if(face&&typeof face.prompt==='function')return face
  }
  return null
}
const acquirePromptFace=async(childId,address)=>{
  const runtime=sessionsRt
  let reference=null
  if(typeof runtime?.retain==='function'){
    try{reference=runtime.retain(address&&address.mode?address:childId,{source:RETAIN_SOURCE})}catch(error){console.warn('subagent-workspace-ui: unable to retain a session for the continue instruction',childId,error);return null}
    try{if(reference&&typeof reference.ready?.then==='function')await reference.ready}catch(error){console.warn('subagent-workspace-ui: the retained session never became ready',childId,error)}
    const face=retainBindingOf(reference)?.session||null
    if(!face||typeof face.prompt!=='function'){retainDispose(reference);return null}
    return {face,release:()=>retainDispose(reference)}
  }
  const face=liveBindingFor(childId)?.session||null
  if(!face||typeof face.prompt!=='function')return null
  return {face,release:()=>{}}
}

function LiveOutput({t:tr,parentId,childId,running,prefix=true,autoLoad=true,onLoad,live=true}){
  const [loading,setLoading]=React.useState(false),[,bump]=React.useState(0),[retainTick,setRetainTick]=React.useState(0),[lastText,setLastText]=React.useState(''),wantLive=live&&(running||autoLoad),binding=React.useMemo(()=>wantLive?liveBindingFor(childId):null,[childId,wantLive,retainTick]),session=binding?.session||null,feed=binding?.eventSource||null
  React.useEffect(()=>{if(!binding)return;let alive=true,timer=null,scheduled=false;const notify=()=>{if(!alive||scheduled)return;scheduled=true;timer=setTimeout(()=>{scheduled=false;timer=null;if(alive)bump(v=>v+1)},100)};const setup=async()=>{try{if(retainOwned(childId)){await retainSettled(childId)}else{if(parentId){const entry=catalogEntryOf(sessionsRt?.list?.getSnapshot?.(),parentId,childId);if(entry?.mode)session?.configureSubagent?.({parentSessionId:parentId,childSessionId:childId,mode:entry.mode})}await session?.open?.()}}catch{}finally{if(alive){setLoading(false);bump(v=>v+1)}}};setup();const source=feed||session,unsub=source?.subscribe?.(notify)||NOOP();return()=>{alive=false;if(timer)clearTimeout(timer);unsub()}},[binding,session,feed,parentId,childId])
  React.useEffect(()=>retainSubscribe(()=>setRetainTick(v=>v+1)),[])
  let text='',thinking=false;if(feed){const win=feed.getSnapshot?.();if(win&&win.entries){const out=liveFromEvents(tr,win.entries,running);thinking=!!out.thinking;const parts=[];if(out.activity.length)parts.push(out.activity.join('\n'));if(running&&out.streamText&&!out.thinking)parts.push(out.streamText);text=parts.length?parts.join('\n'):out.finalText}}else{const snap=session?.getSnapshot?.(),chat=snap?.chat,blocks=chat?.legacy?.partial?.blocks||[],runningCalls=chat?.legacy?.runningCalls||[],nodes=chat?.legacy?.nodes||[];const activity=[];runningCalls.slice(-2).forEach(c=>activity.push(`▶ ${c.name||tr('toolCall')}${c.argsRaw?` · ${toolDetail(c.argsRaw)}`:''}`));if(!activity.length)nodes.slice(-8).filter(n=>n.kind==='context'||n.kind==='tool-result'||n.kind==='command').slice(-2).forEach(n=>{if(n.kind==='context')activity.push(tr('contextInjection',{name:`${n.provenance?.label||n.form||'context'}`}));else if(n.kind==='tool-result')activity.push(`${n.isError?'✖':'✓'} ${n.call?.name||tr('toolCall')}${n.call?.argsRaw?` · ${toolDetail(n.call.argsRaw)}`:''}`);else activity.push(tr('command.named',{name:`${n.name||tr('command')}`}))});let streamText='';for(let i=blocks.length-1;i>=0;i--){const b=blocks[i];if((b.kind==='text'||b.kind==='reasoning')&&b.text){const lines=b.text.split('\n').map(x=>x.trim()).filter(Boolean);if(lines.length){streamText=(b.kind==='reasoning'?'💭 ':'')+lines.slice(-2).join('\n');break}}}if(runningCalls.length)text=activity.join('\n');else if(running&&streamText)text=streamText;else if(activity.length)text=activity.join('\n');else for(let i=blocks.length-1;i>=0;i--){const b=blocks[i];if((b.kind==='text'||b.kind==='reasoning')&&b.text){const lines=b.text.split('\n').map(x=>x.trim()).filter(Boolean);if(lines.length){text=(b.kind==='reasoning'?'💭 ':'')+lines.slice(-2).join('\n');break}}else if(b.kind==='tool-call'&&b.name){text=tr('callTool')+b.name;break}}}
  React.useEffect(()=>{if(text)setLastText(text)},[text])
  if(!wantLive){return jsx('button',{type:'button',className:'dsh-sam-load-live-btn',onClick:e=>{e.stopPropagation();setLoading(true);onLoad?.()},title:tr('loadHistoryTitle'),children:loading?tr('loading'):tr('loadLatest')})}
  if(!session)return null
  const showText=thinking?text:(text||lastText),lines=showText.slice(-400).split('\n').filter(Boolean);return (showText||(thinking&&running))?jsx('div',{className:`dsh-sam-live ${running?'dsh-sam-live-running':'dsh-sam-live-final'}`,children:[prefix&&jsx('span',{className:'dsh-sam-live-prefix',children:tr('liveOutputPrefix')}),(thinking&&running)&&jsx('span',{className:'dsh-sam-thinking',children:tr('thinking')}),lines.map((line,index)=>jsx('span',{className:index===lines.length-1?'dsh-sam-live-latest':'dsh-sam-live-old',children:line},index))]}):null
}

const elapsed=(tr,stamp)=>{const seconds=Math.max(0,Math.floor((Date.now()-(stamp||Date.now()))/1000));return seconds>=3600?tr('elapsed.hm',{h:Math.floor(seconds/3600),m:Math.floor(seconds%3600/60)}):seconds>=60?tr('elapsed.ms',{m:Math.floor(seconds/60),s:seconds%60}):tr('elapsed.s',{s:seconds})},compactPath=v=>{const value=String(v).replace(/\\/g,'/'),max=72;if(value.length<=max)return value;const parts=value.split('/').filter(Boolean);let result=parts.pop()||value;while(parts.length&&(`.../${parts[parts.length-1]}/${result}`).length<=max)result=`${parts.pop()}/${result}`;return `.../${result}`},toolDetail=v=>{if(!v)return '';try{const value=JSON.parse(v),key=value.description!=null?'description':value.command!=null?'command':value.file_path!=null?'file_path':value.path!=null?'path':value.prompt!=null?'prompt':null,preferred=key?value[key]:undefined;if(preferred)return (key==='file_path'||key==='path'?compactPath: String)(String(preferred).split('\n')[0].slice(0,100));const first=Object.values(value).find(x=>typeof x==='string');return first?first.split('\n')[0].slice(0,100):String(v).slice(0,100)}catch{return String(v).split('\n')[0].slice(0,100)}}

const PROMPT_FOLD_CHARS = 2000
const PROMPT_FOLD_LINES = 40
const PROMPT_RENDER_MAX_CHARS = 200000
const PROMPT_MAX_INLINE_DEPTH = 8
const PROMPT_MAX_HREF_CHARS = 2048

const PROMPT_FENCE_RE = /^ {0,3}(`{3,}|~{3,})[ \t]*([^ \t`]*)[^\n]*$/
const PROMPT_HEAD_RE = /^ {0,3}(#{1,6})[ \t]+(.*?)[ \t]*#*[ \t]*$/
const PROMPT_RULE_RE = /^ {0,3}(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/
const PROMPT_ITEM_RE = /^([ \t]*)(?:([-*+])|([0-9]{1,9})([.)]))[ \t]+(.*)$/
const PROMPT_QUOTE_RE = /^ {0,3}>[ ]?(.*)$/
const PROMPT_CONT_RE = /^([ \t]*)(.*)$/

const PROMPT_CODE_RE = /^`([^`\n]*)`/
const PROMPT_STRONG_RE = /^(\*\*|__)(?=\S)([\s\S]*?\S)\1/
const PROMPT_EM_RE = /^(\*|_)(?=\S)([\s\S]*?\S)\1/
const PROMPT_LINK_RE = /^\[([^\]\n]*)\]\(([^()\n\s]*)\)/

const promptLead = (line) => {
  const hit = PROMPT_CONT_RE.exec(line)
  return hit ? hit[1].replace(/\t/g, '    ').length : 0
}

const promptFenceEnd = (line, mark) => {
  const hit = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(line)
  return Boolean(hit) && hit[1][0] === mark[0] && hit[1].length >= mark.length
}

const promptBlockStart = (line) =>
  PROMPT_FENCE_RE.test(line) || PROMPT_HEAD_RE.test(line) || PROMPT_RULE_RE.test(line) || PROMPT_ITEM_RE.test(line) || PROMPT_QUOTE_RE.test(line)

const promptSafeHref = (raw) => {
  const url = String(raw || '').trim()
  if (!url || url.length > PROMPT_MAX_HREF_CHARS) return ''
  if (url.startsWith('//')) return ''
  const scheme = /^([A-Za-z][A-Za-z0-9+.-]*):/.exec(url)
  if (scheme) return /^https?$/i.test(scheme[1]) ? url : ''
  return url
}

const promptInlineInto = (target, text, depth) => {
  if (depth > PROMPT_MAX_INLINE_DEPTH) {
    target.appendChild(document.createTextNode(text))
    return
  }
  let buffer = ''
  const flush = () => {
    if (!buffer) return
    target.appendChild(document.createTextNode(buffer))
    buffer = ''
  }
  let index = 0
  while (index < text.length) {
    const rest = text.slice(index)
    const code = PROMPT_CODE_RE.exec(rest)
    if (code) {
      flush()
      const node = document.createElement('code')
      node.className = 'dsh-sam-prompt-icode'
      node.textContent = code[1]
      target.appendChild(node)
      index += code[0].length
      continue
    }
    const strong = PROMPT_STRONG_RE.exec(rest)
    if (strong) {
      const strongBefore = index > 0 ? text[index - 1] : ''
      const strongAfter = text[index + strong[0].length] || ''
      const strongInWord = strong[1] === '__' && (/[0-9A-Za-z_]/.test(strongBefore) || /[0-9A-Za-z_]/.test(strongAfter))
      if (!strongInWord) {
        flush()
        const node = document.createElement('strong')
        promptInlineInto(node, strong[2], depth + 1)
        target.appendChild(node)
        index += strong[0].length
        continue
      }
    }
    const em = PROMPT_EM_RE.exec(rest)
    if (em) {
      const before = index > 0 ? text[index - 1] : ''
      const after = text[index + em[0].length] || ''
      const insideWord = em[1] === '_' && (/[0-9A-Za-z_]/.test(before) || /[0-9A-Za-z_]/.test(after))
      if (!insideWord) {
        flush()
        const node = document.createElement('em')
        promptInlineInto(node, em[2], depth + 1)
        target.appendChild(node)
        index += em[0].length
        continue
      }
    }
    const link = PROMPT_LINK_RE.exec(rest)
    if (link) {
      const href = promptSafeHref(link[2])
      if (href) {
        flush()
        const anchor = document.createElement('a')
        anchor.className = 'dsh-sam-prompt-link'
        anchor.href = href
        anchor.target = '_blank'
        anchor.rel = 'noopener noreferrer nofollow'
        anchor.textContent = link[1]
        target.appendChild(anchor)
        index += link[0].length
        continue
      }
    }
    buffer += text[index]
    index += 1
  }
  flush()
}

const promptCodeBlock = (lines, lang) => {
  const wrap = document.createElement('div')
  wrap.className = 'dsh-sam-prompt-code'
  if (lang) {
    const label = document.createElement('span')
    label.className = 'dsh-sam-prompt-code-lang'
    label.textContent = lang
    wrap.appendChild(label)
  }
  const pre = document.createElement('pre')
  pre.className = 'dsh-sam-prompt-pre'
  const code = document.createElement('code')
  code.textContent = lines.join('\n')
  pre.appendChild(code)
  wrap.appendChild(pre)
  return wrap
}

const promptBlocksInto = (target, text) => {
  const lines = text.replace(/\r\n?/g, '\n').split('\n')
  const stack = []
  const container = () => (stack.length ? stack[stack.length - 1].item : target)
  const closeFor = (indent, orEqual) => {
    while (stack.length && (orEqual ? indent <= stack[stack.length - 1].indent : indent < stack[stack.length - 1].indent)) stack.pop()
  }
  const openList = (ordered, start, indent) => {
    const host = container()
    const list = document.createElement(ordered ? 'ol' : 'ul')
    list.className = 'dsh-sam-prompt-list'
    if (ordered && start !== '1') list.setAttribute('start', start)
    host.appendChild(list)
    stack.push({ indent, ordered, list, item: list })
    return stack[stack.length - 1]
  }
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i += 1
      continue
    }
    const indent = promptLead(line)
    const fence = PROMPT_FENCE_RE.exec(line)
    if (fence) {
      closeFor(indent, true)
      const mark = fence[1]
      const body = []
      i += 1
      while (i < lines.length && !promptFenceEnd(lines[i], mark)) {
        body.push(lines[i])
        i += 1
      }
      i += 1
      container().appendChild(promptCodeBlock(body, fence[2]))
      continue
    }
    const head = PROMPT_HEAD_RE.exec(line)
    if (head) {
      closeFor(indent, true)
      const level = head[1].length
      const node = document.createElement('div')
      node.className = 'dsh-sam-prompt-h dsh-sam-prompt-h' + level
      node.setAttribute('role', 'heading')
      node.setAttribute('aria-level', String(level))
      promptInlineInto(node, head[2], 0)
      container().appendChild(node)
      i += 1
      continue
    }
    if (PROMPT_RULE_RE.test(line)) {
      closeFor(indent, true)
      const rule = document.createElement('hr')
      rule.className = 'dsh-sam-prompt-rule'
      container().appendChild(rule)
      i += 1
      continue
    }
    const quote = PROMPT_QUOTE_RE.exec(line)
    if (quote) {
      closeFor(indent, true)
      const inner = []
      while (i < lines.length) {
        const hit = PROMPT_QUOTE_RE.exec(lines[i])
        if (hit) {
          inner.push(hit[1])
          i += 1
          continue
        }
        if (!lines[i].trim()) {
          let next = i
          while (next < lines.length && !lines[next].trim()) next += 1
          if (next < lines.length && PROMPT_QUOTE_RE.test(lines[next])) {
            inner.push('')
            i = next
            continue
          }
        }
        break
      }
      const node = document.createElement('blockquote')
      node.className = 'dsh-sam-prompt-quote'
      promptBlocksInto(node, inner.join('\n'))
      container().appendChild(node)
      continue
    }
    const item = PROMPT_ITEM_RE.exec(line)
    if (item) {
      const ordered = item[3] !== undefined
      closeFor(indent, false)
      const top = stack.length ? stack[stack.length - 1] : null
      if (!top || indent > top.indent || top.ordered !== ordered) {
        if (top && indent <= top.indent && top.ordered !== ordered) stack.pop()
        openList(ordered, ordered ? item[3] : '', indent)
      }
      const frame = stack[stack.length - 1]
      const li = document.createElement('li')
      li.className = 'dsh-sam-prompt-li'
      promptInlineInto(li, item[5], 0)
      frame.list.appendChild(li)
      frame.item = li
      i += 1
      continue
    }
    closeFor(indent, true)
    const para = []
    while (i < lines.length) {
      const next = lines[i]
      if (!next.trim() || promptBlockStart(next)) break
      para.push(next)
      i += 1
    }
    const node = document.createElement('div')
    node.className = 'dsh-sam-prompt-p'
    promptInlineInto(node, para.join('\n'), 0)
    container().appendChild(node)
  }
}

const promptBodyInto = (target, source) => {
  const text = source || ''
  const kept = text.length > PROMPT_RENDER_MAX_CHARS ? text.slice(0, PROMPT_RENDER_MAX_CHARS) : text
  promptBlocksInto(target, kept)
  return text.length - kept.length
}

const liveFromEvents=(tr,entries,running)=>{const tail=s=>{const lines=String(s||'').split('\n').map(x=>x.trim()).filter(Boolean);return lines.length?lines.slice(-2).join('\n'):''},finalOf=blocks=>{const list=Array.isArray(blocks)?blocks:[];for(let i=list.length-1;i>=0;i--){const b=list[i];if(b?.type==='text'||b?.type==='reasoning'){const t=tail(b.text);if(t)return (b.type==='reasoning'?'💭 ':'')+t}if(b?.type==='tool-call'&&b.name)return tr('callTool')+b.name}return ''};let text='',reasoning='',finalText='',hasStream=false,lastKind='text';const pending=[],done=[],context=[],byCall=new Map();for(const entry of entries){if(!entry||entry.type!=='event')continue;const e=entry.event;if(!e||typeof e.type!=='string')continue;switch(e.type){case 'assistant/chunk':{const c=e.data?.chunk;if(!c)break;if(c.type==='text-delta'){text+=c.text||'';hasStream=true;lastKind='text'}else if(c.type==='reasoning-delta'){reasoning+=c.text||'';hasStream=true;lastKind='reasoning'}else if(c.type==='tool-call-delta'&&c.id){let rec=byCall.get(c.id);if(!rec){rec={name:c.name||tr('toolCall'),args:'',complete:false,running:true};byCall.set(c.id,rec);pending.push(rec)}if(c.name)rec.name=c.name;rec.args+=c.argumentsDelta||''}else if(c.type==='block-end'&&c.block?.type==='tool-call'){let rec=byCall.get(c.block.id);if(!rec){rec={name:c.block.name||tr('toolCall'),args:'',complete:false,running:true};byCall.set(c.block.id,rec);pending.push(rec)}if(c.block.name)rec.name=c.block.name;rec.args=c.block.arguments||rec.args;rec.complete=true}break}case 'user/message':{const src=e.data?.source;if(src?.kind==='plugin'||src?.kind==='relay'||src?.kind==='recall')context.push(tr('contextInjection',{name:`${src?.form||src?.plugin||src?.kind}`}));break}case 'assistant/message':{finalText=finalOf(e.data?.message?.content);text='';reasoning='';hasStream=false;break}case 'tool/call':{let rec=byCall.get(e.data?.callId);if(!rec){rec={name:e.data?.name||tr('toolCall'),args:'',complete:false,running:true};byCall.set(e.data?.callId,rec);pending.push(rec)}if(e.data?.name)rec.name=e.data?.name;if(e.data?.arguments!=null){rec.args=e.data?.arguments;rec.complete=true}rec.running=true;break}case 'tool/result':{const rec=byCall.get(e.data?.message?.source?.callId),block=e.data?.message?.content?.[0];if(rec){rec.running=false;done.push({name:rec.name,args:rec.args,complete:rec.complete,isError:block?.isError})}break}default:break}}const open=pending.filter(r=>r.running!==false);return{pendingCount:open.length,activity:[...open.slice(-2).map(r=>`▶ ${r.name||tr('toolCall')}${r.complete&&r.args?` · ${toolDetail(r.args)}`:''}`),...done.slice(-2).map(r=>`${r.isError?'✖':'✓'} ${r.name||tr('toolCall')}${r.complete&&r.args?` · ${toolDetail(r.args)}`:''}`),...context.slice(-2)],streamText:hasStream?((lastKind==='reasoning'?'💭 ':'')+tail(lastKind==='reasoning'?reasoning:text)):'',thinking:hasStream&&lastKind==='reasoning',finalText}}

function ActiveFloat({t:tr,rows,openRow,onHide,stopAgent,stopAllAgents,stoppingIds,liveEnabled,onLiveChange,liveCap,asideAddressOf,openAside}){const [,tick]=React.useState(0),[position,setPosition]=React.useState(null),drag=React.useRef(null),floatRef=React.useRef(null);React.useEffect(()=>{const timer=setInterval(()=>tick(v=>v+1),1000);return()=>clearInterval(timer)},[]);React.useEffect(()=>{retainDeclare('float',rows.filter(r=>r.running&&!isExternalRow(r)).map(r=>({childId:r.id,parentId:r.parentId,mode:r.mode,updatedAt:r.updatedAt})))},[rows]);React.useEffect(()=>()=>retainClear('float'),[]);React.useEffect(()=>{const node=floatRef.current;if(!node||typeof node.showPopover!=='function'||typeof node.matches!=='function')return undefined;try{node.showPopover()}catch(error){console.warn('subagent-workspace-ui: active float could not enter the top layer',error)}return()=>{try{node.hidePopover()}catch(error){/* already gone */}}},[]);const move=e=>{if(!drag.current)return;const {offsetX,offsetY,width,height}=drag.current;setPosition({x:Math.max(8,Math.min(window.innerWidth-width-8,e.clientX-offsetX)),y:Math.max(8,Math.min(window.innerHeight-height-8,e.clientY-offsetY))})},startDrag=e=>{if(e.button!==0||e.target.closest('button,input,label'))return;const rect=e.currentTarget.parentElement.getBoundingClientRect();drag.current={offsetX:e.clientX-rect.left,offsetY:e.clientY-rect.top,width:rect.width,height:rect.height};e.currentTarget.setPointerCapture?.(e.pointerId)},stopDrag=()=>{drag.current=null},dragStyle=position?{left:position.x,top:position.y,right:'auto'}:undefined;const continuableRows=rows.filter(r=>r.mode!=='one-shot');return jsx('aside',{className:'dsh-sam-active-float',ref:floatRef,popover:'manual',style:dragStyle,'data-dragged':position?'':undefined,onPointerMove:move,onPointerUp:stopDrag,onPointerCancel:stopDrag,role:'status',children:[jsxs('div',{className:'dsh-sam-active-head dsh-sam-active-drag-handle',onPointerDown:startDrag,children: [jsx('span',{children:tr('activeFloat.title',{count:rows.length})}),jsxs('div',{className:'dsh-sam-active-actions',children:[continuableRows.length>0&&jsx('button',{type:'button',className:'dsh-sam-stop-all-btn',title:tr('pauseAllActive'),disabled:continuableRows.some(r=>stoppingIds.has(r.id)),onClick:e=>{e.stopPropagation();stopAllAgents(continuableRows)},children:continuableRows.some(r=>stoppingIds.has(r.id))?tr('pausing'):tr('pauseAll')}),jsx('label',{className:'dsh-sam-active-live-toggle',children:[jsx('input',{type:'checkbox',checked:liveEnabled,onChange:e=>onLiveChange(e.target.checked)}),tr('liveOutput')]}),jsx('button',{type:'button',className:'dsh-sam-active-close',onClick:e=>{e.stopPropagation();onHide()},'aria-label':tr('hideActiveFloat'),children:'×'})]})]}),rows.map((row,idx)=>jsxs('div',{className:'dsh-sam-active-item',onClick:()=>openRow(row),children:[jsxs('div',{className:'dsh-sam-active-title',children:[jsx('span',{className:isExternalRow(row)?'dsh-sam-active-icon dsh-sam-active-icon-ext':'dsh-sam-active-icon',children:'🧩'}),jsx('span',{className:'dsh-sam-active-name',children:row.name}),row.agentName&&jsx('span',{className:'dsh-sam-agent-name',title:row.agentName,children:row.agentName}),jsx('span',{className:'dsh-sam-active-elapsed',children:elapsed(tr,row.createdAt||row.updatedAt)}),asideButton({tr,row,addressOf:asideAddressOf,open:openAside,compact:true}),row.mode!=='one-shot'&&jsx('button',{type:'button',className:'dsh-sam-stop-btn',disabled:stoppingIds.has(row.id),onClick:e=>{e.stopPropagation();stopAgent(row)},'aria-label':tr('pause.named',{name:row.name}),'title':tr('pauseSubagent'),children:stoppingIds.has(row.id)?tr('pausing'):tr('pause')})]}),!isExternalRow(row)&&liveEnabled&&(liveCap<=0||idx<liveCap)&&jsx(LiveOutput,{t:tr,parentId:row.parentId,childId:row.id,running:true,prefix:false}),jsx('div',{className:'dsh-sam-active-model',children:isExternalRow(row)?`${tr('external')} · ${externalEngineName(tr,row.external?.provider)}`:modeModelCompact(tr,row)}),jsx('div',{className:'dsh-sam-active-stats',title:isExternalRow(row)?externalStatusTitle(tr,row.external):statsUsageTitle(tr,row),children:isExternalRow(row)?externalStatusText(tr,row.external):statsLine(tr,row)})]},row.id))]})}

let chatViewPinGen=0
function pinChatViewTab(sessionId){
  const gen=++chatViewPinGen,until=Date.now()+2000
  const tryPin=()=>{
    if(gen!==chatViewPinGen||Date.now()>until)return
    const current=sessionsRt?.list?.getSnapshot?.()?.current
    if(current!==undefined&&current!==sessionId){setTimeout(tryPin,100);return}
    const lists=document.querySelectorAll('header div[role="tablist"]')
    for(const list of lists){
      const tabs=Array.from(list.querySelectorAll('button[role="tab"]'))
      if(!tabs.length)continue
      const chatTab=tabs.find(b=>{const label=b.textContent?.trim();return label==='对话'||label==='Chat'})||tabs[0]
      if(chatTab.getAttribute('aria-selected')!=='true')chatTab.dispatchEvent(new MouseEvent('click',{bubbles:true}))
      return
    }
    setTimeout(tryPin,100)
  }
  setTimeout(tryPin,0)
}
function cwdBase(cwd){
  const value=String(cwd||'').replace(/\\/g,'/').replace(/\/+$/,''),parts=value.split('/')
  return parts[parts.length-1]||value||'/'
}
function cwdParent(cwd){
  const value=String(cwd||'').replace(/\\/g,'/').replace(/\/+$/,''),index=value.lastIndexOf('/')
  return index<=0?value.slice(0,index+1)||'/':value.slice(0,index)
}
function Manager({t:tr,useSessions,openChild,openSession,refresh,setCatalogOpen,sessionId,actions,asideAddressOf,openAside}){
  const state=useSessions(s=>s,(a,b)=>a?.byId===b?.byId&&a?.subagentsByParent===b?.subagentsByParent&&a?.projectionsBySession===b?.projectionsBySession&&a?.current===b?.current),[open,setOpen]=React.useState(false),backdropRef=React.useRef(null),[query,setQuery]=React.useState(''),[grouping,setGrouping]=React.useState('session'),[sort,setSort]=React.useState('recent'),[prefs,setPrefs]=React.useState(load),[limit,setLimit]=React.useState(PAGE),[tab,setTab]=React.useState('all'),[scope,setScope]=React.useState('currentWorkspace'),[filterOpen,setFilterOpen]=React.useState(false),[activeOpen,setActiveOpen]=React.useState(true),[scopeDetail,setScopeDetail]=React.useState(''),[scopeComboOpen,setScopeComboOpen]=React.useState(false),[scopeText,setScopeText]=React.useState(''),[scopeActive,setScopeActive]=React.useState(-1),[sessionScope,setSessionScope]=React.useState(''),[recentIds,setRecentIds]=React.useState([]),[batchMode,setBatchMode]=React.useState(false),[selectedIds,setSelectedIds]=React.useState(new Set),[lastSelectedIndex,setLastSelectedIndex]=React.useState(-1),[lastSelectedAction,setLastSelectedAction]=React.useState(null),[oldHours,setOldHours]=React.useState(null),[newAgents,setNewAgents]=React.useState([]),[floatHidden,setFloatHidden]=React.useState(false),[stoppingIds,setStoppingIds]=React.useState(new Set),[continuingIds,setContinuingIds]=React.useState(new Set),[manualLoadedIds,setManualLoadedIds]=React.useState(new Set),[extStopError,setExtStopError]=React.useState(''),[entityPhase,setEntityPhase]=React.useState(0),[statsOpen,setStatsOpen]=React.useState(false),runningSeen=React.useRef(false),scopeComposing=React.useRef(false),runningIdsSeen=React.useRef(new Set),noticeTimers=React.useRef(new Map)
  const nameOf=tab=>tab.nameKey?tr(tab.nameKey):tab.name,tabs=[...defaultTabs,...(prefs.tabs||[])].filter(t=>t.id!=='filtered').filter((t,i,a)=>a.findIndex(x=>x.id===t.id)===i), archived=new Set(prefs.archived||[]), archivedParents=prefs.archivedParents||{}, currentId=rootSession(state.byId,sessionId||state.current), current=state.byId[currentId], currentCwd=current?.cwd, parentRows=Object.values(state.byId).filter(s=>s.origin!=='subagent'),sessionLabelOf=s=>tr('session.named',{name:`${workspace(tr,s)} / ${title(s)}`}),scopeSession=scope.startsWith('session:')?scope.slice(8):undefined,scopeSessionName=scopeSession?(state.byId[scopeSession]?sessionLabelOf(state.byId[scopeSession]):tr('session.named',{name:short(tr,scopeSession)})):undefined,workspaceKey=scopeSession?undefined:scope.startsWith('workspace:')?scope.slice(10):scope==='currentWorkspace'?currentCwd:undefined,availableSessions=parentRows.filter(s=>!workspaceKey||s.cwd===workspaceKey),selectedSession=scopeSession||sessionScope||currentId
  const workspaceCwds=React.useMemo(()=>{const seen=new Set();for(const s of Object.values(state.byId)){if(s.origin!=='subagent'&&s.cwd)seen.add(s.cwd)}return [...seen].sort((a,b)=>a.localeCompare(b))},[state.byId]),scopeOptions=workspaceCwds
  const scopeTerm=scopeText.trim(),scopeTermLower=scopeTerm.toLocaleLowerCase(),scopeSelected=scopeSessionName||(scope==='currentWorkspace'?tr('scope.currentWorkspace'):scope==='all'?tr('scope.allWorkspaces'):scope.startsWith('workspace:')?cwdBase(workspaceKey||''):tr('scope.custom')),scopeStale=scope.startsWith('workspace:')&&!scopeOptions.includes(workspaceKey||'')
  const scopeCandidateCwds=React.useMemo(()=>scopeOptions.filter(c=>!scopeTermLower||c.toLocaleLowerCase().includes(scopeTermLower)),[scopeOptions,scopeTermLower])
  const scopeItems=React.useMemo(()=>[{kind:'current',cwd:''},{kind:'all',cwd:''},...scopeCandidateCwds.map(cwd=>({kind:'cwd',cwd}))],[scopeCandidateCwds])
  const scopeInputValue=scopeComboOpen?scopeText:(scopeStale?`${scopeSelected} · ${tr('scope.stale')}`:scopeSelected)
  const filterCollapsed=prefs.filterCollapsed!==false
  const modes=React.useMemo(()=>modeMap(state),[state]),externalHasRows=React.useMemo(()=>{for(const id of Object.keys(modes)){if(modes[id]?.mode==='external')return true}return false},[modes]),externalChannel=useExternalStatus(externalHasRows),externalStates=externalChannel.states,removedExternalNow=externalRemovedCap(prefs.removedExternal),removedExternalKey=removedExternalNow.join(','),externalRunningKey=Object.keys(externalStates).filter(id=>externalStates[id]?.status==='running').join(',')
  const externalCandidates=React.useMemo(()=>{const ids=[],seen=new Set()
    catalogParents(state).forEach(({entries})=>{entries.forEach(entry=>{if(seen.has(entry.id))return;seen.add(entry.id);ids.push(entry.id)})})
    return ids
  },[state]),externalCandidatesKey=externalCandidates.join(',')
  const absentExternal=useSessionEntities(externalCandidates,entityPhase),subagentRows=React.useMemo(()=>{const byId=state.byId,absentChild=absentRowOf(absentExternal,externalStates),rows=Object.values(byId).filter(s=>s.origin==='subagent').filter(s=>!absentChild(s.id)||s.running===true).map(s=>{const catalog=modes[s.id],mode=childModeOf(s,catalog),external=mode==='external'?externalStates[s.id]:undefined;
    return {...s,...catalog,mode,name:catalog?.label||title(s),agentName:catalog?.agentName,parentCwd:byId[s.parentId]?.cwd,external,running:mode==='external'?(external?.status==='running'):s.running}
  })
    return [...rows,...externalRowsOf(tr,state,externalStates,removedExternalNow,absentExternal).map(r=>({...r,running:r.external?.status==='running'}))]
  },[state,modes,externalStates,removedExternalKey,externalRunningKey,externalCandidatesKey,absentExternal,tr]),allRows=React.useMemo(()=>{if(!open)return [];const rawTerm=query.trim().toLocaleLowerCase(),idOnly=rawTerm.startsWith('id:'),term=idOnly?rawTerm.slice(3).trim():rawTerm;return subagentRows.filter(s=>{if(workspaceKey&&s.parentCwd!==workspaceKey)return false;if(selectedSession!=='all'&&s.parentId!==selectedSession)return false;const unfiltered=tab==='all';if(!prefs.showArchived&&archived.has(s.id))return false;if(prefs.hideOneShot&&s.mode==='one-shot')return false;if(s.mode==='external')return true;if(!unfiltered&&prefs.hideOld&&!s.running&&Date.now()-s.updatedAt>(prefs.oldDays||30)*DAY)return false;const custom=tabs.find(t=>t.id===tab);if(custom?.regex==='__OTHER__'){const matched=tabs.some(t=>!['filtered','all','other'].includes(t.id)&&t.regex&&(()=>{try{return new RegExp(t.regex,'i').test(s.name)}catch{return false}})());if(matched)return false}else if(custom?.regex&&custom.regex!=='__ALL__'){try{if(!new RegExp(custom.regex,'i').test(s.name))return false}catch{return false}}return !term||`${idOnly?`${s.id} ${s.parentId||''}`:`${s.name} ${title(s)} ${workspace(tr,s)}`}`.toLocaleLowerCase().includes(term)}).sort((a,b)=>{const ar=recentIds.indexOf(a.id),br=recentIds.indexOf(b.id);return ar!==br?(ar<0?1:br<0?-1:ar-br):a.running!==b.running?(b.running?1:-1):sort==='title'?a.name.localeCompare(b.name):sort==='type'?modeLabel(tr,a.mode).localeCompare(modeLabel(tr,b.mode)):b.updatedAt-a.updatedAt})},[open,subagentRows,query,sort,prefs,scope,currentCwd,currentId,scopeDetail,workspaceKey,selectedSession,tab,tabs,recentIds,tr])
  const deferredSubagentRows=React.useDeferredValue(subagentRows),activeRows=React.useMemo(()=>subagentRows.filter(s=>s.running).filter(s=>(!currentCwd||s.parentCwd===currentCwd)&&(prefs.showArchived||!archived.has(s.id))&&(!prefs.hideOneShot||s.mode!=='one-shot')).sort((a,b)=>b.updatedAt-a.updatedAt),[subagentRows,currentCwd,prefs,archived])
  const stopExternalRun=async row=>{const target=externalStopTargetOf(row,externalStates);if(!target){setExtStopError(tr('ext.stopNotRunning'));return false}const result=await requestExternalStop(target.runId);if(result.ok){setExtStopError('');return true}setExtStopError(`${tr('ext.stopFailed')}${result.error==='unsupported'||result.status===501?tr('ext.stopUnsupported'):result.error==='not-running'||result.status===409?tr('ext.stopNotRunning'):result.error}`);return false}
  const stopAgent=async row=>{if(isExternalRow(row)){if(stoppingIds.has(row.id))return;if(!window.confirm(tr('confirm.stop',{name:row.name})))return;setStoppingIds(prev=>new Set(prev).add(row.id));try{await stopExternalRun(row)}finally{setStoppingIds(prev=>{const next=new Set(prev);next.delete(row.id);return next})}return}if(row.mode==='one-shot'||stoppingIds.has(row.id))return;if(!window.confirm(tr('confirm.pauseNamed',{name:row.name})))return;setStoppingIds(prev=>new Set(prev).add(row.id));try{const session=liveBindingFor(row.id)?.session;if(session){if(row.parentId&&row.mode){session.configureSubagent?.({parentSessionId:row.parentId,childSessionId:row.id,mode:row.mode})}await session.open?.();await session.cancel?.();if(row.parentId){refresh(row.parentId)}}}catch(e){console.warn('Unable to stop subagent',e)}finally{setStoppingIds(prev=>{const next=new Set(prev);next.delete(row.id);return next})}}
  const stopAllAgents=async rowsToStop=>{const externalTargets=rowsToStop.filter(r=>isExternalRow(r)&&externalStopTargetOf(r,externalStates)&&!stoppingIds.has(r.id)),localTargets=rowsToStop.filter(r=>!isExternalRow(r)&&r.mode!=='one-shot'&&!stoppingIds.has(r.id)),targetRows=[...externalTargets,...localTargets];if(!targetRows.length)return;if(!window.confirm(tr('confirm.pauseSelected',{count:targetRows.length})))return;const ids=targetRows.map(r=>r.id);setStoppingIds(prev=>new Set([...prev,...ids]));try{await Promise.allSettled(targetRows.map(async row=>{if(isExternalRow(row)){await stopExternalRun(row);return}try{const session=liveBindingFor(row.id)?.session;if(session){if(row.parentId&&row.mode){session.configureSubagent?.({parentSessionId:row.parentId,childSessionId:row.id,mode:row.mode})}await session.open?.();await session.cancel?.();if(row.parentId){refresh(row.parentId)}}}catch(e){console.warn('Unable to stop subagent',row.id,e)}}))}finally{setStoppingIds(prev=>{const next=new Set(prev);ids.forEach(id=>next.delete(id));return next})}}
  const fireAndForgetContinue=pending=>{if(pending&&typeof pending.catch==='function')pending.catch(error=>console.warn('subagent-workspace-ui: unable to continue the subagent',error))},
    continueSubagent=async row=>{if(row.running||row.mode==='one-shot'||continuingIds.has(row.id))return;setContinuingIds(prev=>new Set(prev).add(row.id));try{const address=row.parentId&&row.mode?{parentSessionId:row.parentId,childSessionId:row.id,mode:row.mode}:null,held=await acquirePromptFace(row.id,address);if(!held){console.warn('subagent-workspace-ui: no session face carrying a prompt is reachable for this subagent',row.id);return}try{if(address)held.face.configureSubagent?.(address);const result=await held.face.prompt([{type:'text',text:tr('continuePrompt')}],'queue');if(result&&result.ok===false){const code=result.error?.code||'';if(code==='subagent/parent-unavailable')console.warn('subagent-workspace-ui: the parent session is not live, so the subagent cannot be continued',row.parentId,row.id);else console.warn('subagent-workspace-ui: the host refused the continue instruction',row.id,code||result.error);return}if(row.parentId)refresh(row.parentId)}finally{held.release()}}catch(e){console.warn('Unable to continue subagent',row.id,e)}finally{setContinuingIds(prev=>{const next=new Set(prev);next.delete(row.id);return next})}}

  const jsonOrAuthFailure=async resp=>{
    let data=null
    try{data=await resp.json()}catch{data=null}
    if(data&&typeof data==='object')return data
    return {ok:false,error:resp.status===401?tr('unauthorized'):resp.status===403?tr('forbidden'):`HTTP ${resp.status}`}
  }
  const wanUnpurgedCache=payload=>{
    const purge=payload&&payload.cachePurge?payload.cachePurge:undefined
    const failed=Array.isArray(purge?.failed)?purge.failed.map(f=>f&&f.domain?`${f.domain}.${f.table}`:String(f)):undefined
    const detail=failed&&failed.length?failed.join(', '):purge&&purge.status?purge.status:tr('unknown')
    window.alert(tr('cachePurgeFailed',{detail}))
  }
  const deleteSubagent=async row=>{
    if(row.running){
      if(!window.confirm(tr('confirm.deleteRunning',{name:row.name})))return
    }
    if(!window.confirm(tr('confirm.deleteOne',{name:row.name})))return
    try{
      const resp=await fetch('/api/dsh-subagent-workspace-ui/delete',{
        method:'POST',
        credentials:'same-origin',
        headers:{'content-type':'application/json'},
        body:JSON.stringify({sessionId:row.id,parentSessionId:row.parentId})
      })
      const data=await jsonOrAuthFailure(resp)
      if(data.ok){
        if(row.parentId){refresh(row.parentId)}
        sessionsRt?.refresh?.()
        setEntityPhase(phase=>phase+1)
        setPrefs(p=>({
          ...p,
          archived:(p.archived||[]).filter(x=>x!==row.id),
          archivedParents:(()=>{const np={...(p.archivedParents||{})};delete np[row.id];return np})(),
          removedExternal:externalRemovedAdd(p.removedExternal,row.id)
        }))
        if(data.cachePurged===false)wanUnpurgedCache(data)
      }else{
        window.alert(tr('deleteFailed')+(data.error||tr('unknownError')))
      }
    }catch(e){
      window.alert(tr('deleteRequestFailed')+e.message)
    }
  }
  const batchDeleteSubagents=async idsToDelete=>{
    if(!idsToDelete.length)return
    if(!window.confirm(tr('confirm.deleteMany',{count:idsToDelete.length})))return
    const items=idsToDelete.map(id=>({sessionId:id,parentSessionId:state.byId[id]?.parentId}))
    try{
      const resp=await fetch('/api/dsh-subagent-workspace-ui/batch-delete',{
        method:'POST',
        credentials:'same-origin',
        headers:{'content-type':'application/json'},
        body:JSON.stringify({items})
      })
      const data=await jsonOrAuthFailure(resp)
      if(data.ok){
        const parents=new Set(items.map(x=>x.parentSessionId).filter(Boolean))
        parents.forEach(pid=>refresh(pid))
        sessionsRt?.refresh?.()
        setEntityPhase(phase=>phase+1)
        setPrefs(p=>({
          ...p,
          archived:(p.archived||[]).filter(x=>!idsToDelete.includes(x)),
          archivedParents:(()=>{const np={...(p.archivedParents||{})};idsToDelete.forEach(id=>delete np[id]);return np})(),
          removedExternal:idsToDelete.reduce((list,id)=>externalRemovedAdd(list,id),p.removedExternal)
        }))
        setSelectedIds(new Set)
        if(data.cachePurged===false)wanUnpurgedCache(data)
      }else{
        window.alert(tr('batchDeleteFailed')+(data.error||tr('unknownError')))
      }
    }catch(e){
      window.alert(tr('batchDeleteRequestFailed')+e.message)
    }
  }

  const liveIds=Object.keys(state.byId)
  React.useEffect(()=>{const list=externalRemovedCap(prefs.removedExternal);if(!list.length)return;const kept=list.filter(id=>!state.byId[id]);if(kept.length!==list.length)setPrefs(p=>({...p,removedExternal:kept}))},[liveIds.join(','),prefs.removedExternal])
  const currentTabName=nameOf(tabs.find(t=>t.id===tab)||{})||tr('tab.all'),
        currentScopeName=scopeSessionName||(scope==='currentWorkspace'?tr('scope.currentWorkspace'):scope==='currentSession'?tr('scope.currentSession'):scope==='all'?tr('scope.allWorkspaces'):(workspace(tr,{cwd:workspaceKey})||scope)),
        currentSessionName=selectedSession==='all'?tr('scope.allSessions'):(selectedSession===currentId?tr('session.currentParen',{name:title(current)}):(state.byId[selectedSession]?title(state.byId[selectedSession]):short(tr,selectedSession))),
        currentSortName=sort==='recent'?tr('sort.recent'):sort==='title'?tr('name'):tr('type'),
        currentGroupName=grouping==='session'?tr('grouping.bySession'):grouping==='workspace'?tr('grouping.byWorkspace'):grouping==='category'?tr('grouping.byCategory'):grouping==='type'?tr('grouping.byType'):tr('grouping.none')

  const tabCounts=React.useMemo(()=>{if(!open)return {};const candidates=deferredSubagentRows.filter(s=>(!workspaceKey||s.parentCwd===workspaceKey)&&(selectedSession==='all'||s.parentId===selectedSession)&&(prefs.showArchived||!archived.has(s.id))&&(!prefs.hideOneShot||s.mode!=='one-shot')&&(!prefs.hideOld||s.running||Date.now()-s.updatedAt<=(prefs.oldDays||30)*DAY)),counts={};for(const t of tabs){if(t.id==='all')counts[t.id]=candidates.length;else if(t.regex==='__OTHER__')counts[t.id]=candidates.filter(s=>!tabs.some(x=>!['all','other','filtered'].includes(x.id)&&x.regex&&(()=>{try{return new RegExp(x.regex,'i').test(s.name)}catch{return false}})())).length;else counts[t.id]=candidates.filter(s=>{try{return t.regex&&new RegExp(t.regex,'i').test(s.name)}catch{return false}}).length}return counts},[open,deferredSubagentRows,workspaceKey,selectedSession,prefs,tabs]),rows=allRows.slice(0,limit),currentSessionRows=subagentRows.filter(r=>r.parentId===currentId&&(prefs.showArchived||!archived.has(r.id))&&(!prefs.hideOneShot||r.mode!=='one-shot')),active=currentSessionRows.filter(r=>r.running).length,currentCount=currentSessionRows.length,liveCap=Math.max(0,prefs.liveCap??3),runningLiveIds=liveCap>0?new Set(rows.filter(r=>r.running).slice(0,liveCap).map(r=>r.id)):null
  const rangeStats=statsOpen?aggregateStats(allRows,tr):null,rangeItems=rangeStats?statsItems(rangeStats,tr):[]
  const panelLiveKey=prefs.showDetails===false?'':rows.filter(r=>r.running&&!isExternalRow(r)).map(r=>`${r.id}:${r.updatedAt}`).join(','),panelLiveWants=React.useMemo(()=>panelLiveKey?rows.filter(r=>r.running&&!isExternalRow(r)).map(r=>({childId:r.id,parentId:r.parentId,mode:r.mode,updatedAt:r.updatedAt})):[],[panelLiveKey])
  React.useEffect(()=>{
    const node=backdropRef.current
    if(!node||typeof node.showPopover!=='function')return undefined
    try{if(!node.matches(':popover-open'))node.showPopover()}catch(error){console.warn('subagent-workspace-ui: backdrop could not enter the top layer',error)}
    return()=>{try{if(node.matches(':popover-open'))node.hidePopover()}catch(error){/* already gone */}}
  },[open]),React.useEffect(()=>{retainDeclare('panel',panelLiveWants)},[panelLiveWants]);React.useEffect(()=>()=>retainClear('panel'),[])
  const groupNameFor=row=>{const parent=row.parentId?state.byId[row.parentId]:undefined,sameSession=row.parentId===currentId,sameWorkspace=currentCwd&&parent?.cwd===currentCwd;if(isExternalRow(row)){if(grouping==='type')return modeLabel(tr,row.mode);if(grouping==='category'){const hit=tabs.find(t=>t.id!=='filtered'&&t.id!=='all'&&t.regex&&(()=>{try{return new RegExp(t.regex,'i').test(row.name)}catch{return false}})());return hit?nameOf(hit):tr('group.other')}if(grouping==='workspace')return workspace(tr,parent||row);if(grouping==='none')return tr('group.allResults');if(grouping==='session')return `${workspace(tr,parent||row)} · ${title(parent||current)}`;return sameSession?tr('scope.currentSession'):sameWorkspace?tr('session.currentWorkspaceDot',{name:workspace(tr,parent||row)}):parent?`${workspace(tr,parent)} · ${title(parent)}`:tr('group.otherSessions')}return row.running?tr('group.active'):grouping==='session'?`${workspace(tr,parent||row)} · ${title(parent||current)}`:grouping==='type'?modeLabel(tr,row.mode):grouping==='category'?(function(){const hit=tabs.find(t=>t.id!=='filtered'&&t.id!=='all'&&t.regex&&(()=>{try{return new RegExp(t.regex,'i').test(row.name)}catch{return false}})());return hit?nameOf(hit):tr('group.other')})():grouping==='workspace'?workspace(tr,parent||row):grouping==='none'?tr('group.allResults'):sameSession?tr('scope.currentSession'):sameWorkspace?tr('session.currentWorkspaceDot',{name:workspace(tr,parent||row)}):(parent?`${workspace(tr,parent)} · ${title(parent)}`:tr('group.otherSessions'))}
  const groups=React.useMemo(()=>{const out={};for(const row of rows){const bucket=groupNameFor(row);(out[bucket]||=[]).push(row)}return out},[rows,grouping,state.byId,sessionId,state.current,currentCwd,tr,tabs])
  React.useEffect(()=>{localStorage.setItem(key,JSON.stringify(prefs))},[prefs]);React.useEffect(()=>{promptSetDefaultMode(prefs.promptPreview!==false?PROMPT_MODE_RENDERED:PROMPT_MODE_RAW);promptPreviewRefresh()},[prefs.promptPreview]);React.useEffect(()=>{if(!open)return;const ps=[...new Set(rows.map(r=>r.parentId).filter(Boolean))];ps.forEach(p=>{setCatalogOpen(p,true);refresh(p)});return()=>ps.forEach(p=>setCatalogOpen(p,false))},[open,limit,grouping,sort,query])
  React.useEffect(()=>{const runningIds=subagentRows.filter(r=>r.running).map(r=>r.id);if(!runningIds.length)return;setRecentIds(prev=>{const next=[...runningIds,...prev.filter(id=>!runningIds.includes(id))].slice(0,100);return next.length===prev.length&&next.every((id,i)=>id===prev[i])?prev:next})},[subagentRows]);React.useEffect(()=>{if(!subagentRows.length)return;const runningIds=subagentRows.filter(r=>r.running).map(r=>r.id),current=new Set(runningIds);if(!runningSeen.current){runningSeen.current=true;runningIdsSeen.current=current;return}const fresh=runningIds.filter(id=>!runningIdsSeen.current.has(id));runningIdsSeen.current=current;if(!fresh.length)return;const names=fresh.map(id=>({id,name:subagentRows.find(r=>r.id===id)?.name})).filter(r=>r.name).slice(0,5);if(!names.length)return;setFloatHidden(false);setNewAgents(prev=>[...prev,...names].slice(-5));names.forEach(item=>{const timer=setTimeout(()=>{setNewAgents(prev=>prev.filter(x=>x.id!==item.id));noticeTimers.current.delete(item.id)},5000);if(noticeTimers.current.has(item.id))clearTimeout(noticeTimers.current.get(item.id));noticeTimers.current.set(item.id,timer)})},[subagentRows]);React.useEffect(()=>()=>{noticeTimers.current.forEach(timer=>clearTimeout(timer));noticeTimers.current.clear()},[]);const toggleSelected=(row,index,e)=>{const isShift=Boolean(e?.shiftKey&&lastSelectedIndex>=0);setSelectedIds(prev=>{const next=new Set(prev);if(isShift){const from=Math.min(lastSelectedIndex,index),to=Math.max(lastSelectedIndex,index);const shouldSelect=lastSelectedAction!==false;for(let i=from;i<=to;i++){const id=rows[i]?.id;if(!id)continue;if(shouldSelect)next.add(id);else next.delete(id)}}else{const willSelect=!next.has(row.id);if(willSelect)next.add(row.id);else next.delete(row.id);setLastSelectedAction(willSelect)};return next});setLastSelectedIndex(index)},batchArchive=(ids,restore=false)=>setPrefs(p=>{const current=new Set(p.archived||[]);ids.forEach(id=>restore?current.delete(id):current.add(id));const nextParents={...(p.archivedParents||{})};if(restore)ids.forEach(id=>delete nextParents[id]);else ids.forEach(id=>{const row=state.byId[id];if(row)nextParents[id]=row.parentId});return {...p,archived:[...current],archivedParents:nextParents}}),archiveSelected=(restore=false)=>{const ids=[...selectedIds];if(ids.length){batchArchive(ids,restore);setSelectedIds(new Set)}},selectOld=()=>{const hours=Number(window.prompt(tr('selectHoursPrompt'),'24'));if(!Number.isFinite(hours)||hours<0)return;const cutoff=Date.now()-hours*3600000;setSelectedIds(new Set(allRows.filter(r=>r.updatedAt&&r.updatedAt<=cutoff).slice(0,1000).map(r=>r.id)));setLimit(1000);setOldHours(hours);parentRows.forEach(p=>{setCatalogOpen(p.id,true);refresh(p.id)})},archive=row=>setPrefs(p=>{const was=p.archived?.includes(row.id);const nextArchived=was?p.archived.filter(x=>x!==row.id):[...(p.archived||[]),row.id];const nextParents={...(p.archivedParents||{})};if(was)delete nextParents[row.id];else nextParents[row.id]=row.parentId;return {...p,archived:nextArchived,archivedParents:nextParents}}),openRow=r=>{if(isExternalRow(r)){window.alert(tr('ext.openUnavailable'));return}try{const opened=r.parentId&&r.mode?openChild({parentSessionId:r.parentId,childSessionId:r.id,mode:r.mode}):openSession(r.id);if(opened===false)window.alert(tr('openUnsupported'));else if(actions?.setView)actions.setView('chat');else pinChatViewTab(r.id);setOpen(false);setBatchMode(false)}catch(e){console.warn('Unable to open subagent',e);window.alert(tr('openUnsupported'))}}
  React.useEffect(()=>{const styleId='dsh-sam-subagent-bg-style';let el=document.getElementById(styleId);const isSubagent=sessionId&&state.byId[sessionId]?.origin==='subagent';if(isSubagent){const lightBg=prefs.subagentBgLight||DEFAULT_LIGHT_BG,darkBg=prefs.subagentBgDark||DEFAULT_DARK_BG;const bgRule=prefs.customSubagentBg!==false?`body:not([data-ds-dark-theme]) [data-conversation-scroll],body:not([data-ds-dark-theme]) [data-conversation-scroll] > *{--dsw-alias-bg-base:${lightBg}!important}body[data-ds-dark-theme] [data-conversation-scroll],body[data-ds-dark-theme] [data-conversation-scroll] > *{--dsw-alias-bg-base:${darkBg}!important}`:'';const statsRule=`div[class*="StatsLine_root"],.FJxK0a_root{background:var(--dsw-alias-bg-layer-2,rgba(128,128,128,0.08))!important;border:1px solid var(--dsw-alias-border-l1,rgba(128,128,128,0.15))!important;border-radius:999px!important;padding:3px 14px 4px 10px!important;margin:6px auto!important;width:fit-content!important;max-width:min(calc(100% - 32px),var(--dsh-chat-content-width,748px))!important;box-shadow:var(--dsw-shadow-lv1,0 1px 3px rgba(0,0,0,0.05))!important;backdrop-filter:blur(8px)!important;color:var(--dsw-alias-label-secondary)!important;display:flex!important;align-items:center!important;justify-content:center!important}div[class*="StatsLine_root"]::before,.FJxK0a_root::before{content:"\\1F9E9";margin-right:6px;font-size:13px;line-height:1;display:inline-block;flex:none}`;if(!el){el=document.createElement('style');el.id=styleId;document.head.appendChild(el)}el.textContent=`${bgRule}${statsRule}`}else{if(el)el.remove()}},[sessionId,state.byId,prefs.customSubagentBg,prefs.subagentBgLight,prefs.subagentBgDark])
  const closeManager=()=>{setOpen(false);setBatchMode(false);setSelectedIds(new Set);setLastSelectedIndex(-1);setLastSelectedAction(null)}
  const chooseScope=(kind,cwd)=>{if(kind==='current'&&!currentCwd)return;setScope(kind==='current'?'currentWorkspace':kind==='all'?'all':`workspace:${cwd}`);setSessionScope('all');setLimit(PAGE);setScopeComboOpen(false);setScopeText('');setScopeActive(-1)}
  const openScopeCombo=()=>{setScopeComboOpen(true);setScopeText('');setScopeActive(0)}
  const moveScopeActive=(delta)=>{const count=scopeItems.length;if(!count)return;const base=scopeActive<0?(delta>0?-1:0):scopeActive;setScopeActive((base+delta+count)%count)}
  const pickScopeActive=()=>{const item=scopeItems[scopeActive]||scopeItems[0];if(!item)return;if(item.kind==='cwd')chooseScope('cwd',item.cwd);else if(item.kind==='all')chooseScope('all','');else chooseScope('current','')}
  const scopeKeyDown=e=>{const keyName=e&&e.key,native=e&&e.nativeEvent,composing=scopeComposing.current||Boolean(native&&native.isComposing);if(keyName==='Enter'||keyName==='ArrowDown'||keyName==='ArrowUp'){if(composing)return;e.preventDefault();if(keyName==='Enter'){if(!scopeComboOpen){openScopeCombo();return}pickScopeActive();return}if(!scopeComboOpen){openScopeCombo();return}moveScopeActive(keyName==='ArrowDown'?1:-1);return}if(keyName==='Escape'){if(composing)return;e.preventDefault();if(scopeComboOpen){setScopeComboOpen(false);setScopeText('');setScopeActive(-1)}else closeManager();return}if(keyName==='Tab'){setScopeComboOpen(false);setScopeText('');setScopeActive(-1)}}
  const scopeInputFocus=()=>{if(!scopeComboOpen)openScopeCombo()}
  const scopeInputClick=()=>{if(!scopeComboOpen)openScopeCombo()}
  const scopeInputChange=e=>{const next=String(e&&e.target?e.target.value:''),term=next.trim().toLocaleLowerCase(),matches=term?scopeOptions.filter(c=>c.toLocaleLowerCase().includes(term)):[];setScopeComboOpen(true);setScopeText(next);setScopeActive(matches.length?2:0)}
  const scopeInputBlur=e=>{if(e&&e.currentTarget&&e.currentTarget.contains(e.relatedTarget))return;setScopeComboOpen(false);setScopeText('');setScopeActive(-1)}
  const activeGroupContinuableRows=groups[tr('group.active')]?.filter(r=>r.mode!=='one-shot'&&!isExternalRow(r))||[]
  return jsxs(React.Fragment,{children:[(!open&&prefs.activeFloat!==false&&Boolean(activeRows.length)&&!floatHidden)?jsx(ActiveFloat,{t:tr,rows:activeRows,openRow,onHide:()=>setFloatHidden(true),stopAgent,stopAllAgents,stoppingIds,liveEnabled:prefs.activeFloatLive!==false,onLiveChange:value=>setPrefs(p=>({...p,activeFloatLive:value})),liveCap,asideAddressOf,openAside}):null,jsxs('div',{className:'dsh-sam-trigger-wrap',children:[jsx('button',{type:'button',className:'dsh-sam-trigger',onClick:()=>{setLimit(PAGE);setOpen(true)},title:tr('openManager'),children:[jsx('span',{className:`dsh-sam-icon ${active>0?'dsh-sam-pulse':''}`,children:'🧩'}),jsx('span',{children:tr('chip.count',{active:active,total:currentCount})})]}),!open&&newAgents.map((item,index)=>jsx('div',{className:'dsh-sam-new-agent',style:{top:`calc(100% + ${6+index*34}px)`},role:'status',children:tr('newAgent',{name:item.name})},item.id))]}),open&&jsx('div',{className:'dsh-sam-backdrop',ref:backdropRef,popover:'manual',onMouseDown:e=>{if(e.target===e.currentTarget){setOpen(false);setBatchMode(false);setSelectedIds(new Set);setLastSelectedIndex(-1);setLastSelectedAction(null)}},children:jsxs('section',{className:'dsh-sam-panel',role:'dialog','aria-modal':true,children:[jsxs('header',{className:'dsh-sam-head',children:[jsx('button',{className:'dsh-sam-close',type:'button',onClick:()=>{setOpen(false);setBatchMode(false);setSelectedIds(new Set);setLastSelectedIndex(-1)},children:'×'}),jsxs('div',{style:{flex:1,minWidth:0},children:[jsx('h2',{children:tr('managerTitle')}),jsxs('div',{className:'dsh-sam-head-sub',children:[jsx('div',{className:'dsh-sam-summary',children:tr('head.summary',{session:allRows.filter(r=>r.parentId===currentId).length,workspace:allRows.filter(r=>currentCwd&&state.byId[r.parentId]?.cwd===currentCwd).length,active:active})}),jsx('span',{className:'dsh-sam-summary',style:{opacity:0.6},children:'·'}),jsx('label',{className:'dsh-sam-head-float-toggle',children:[jsx('input',{type:'checkbox',checked:prefs.activeFloat!==false,onChange:()=>{setFloatHidden(false);setPrefs(p=>({...p,activeFloat:p.activeFloat===false}))}}),tr('showActiveFloat')]})]})]}),jsx('button',{type:'button',className:`dsh-sam-stats-btn${statsOpen?' dsh-sam-stats-btn-on':''}`,title:tr('stats.buttonTitle'),'aria-label':tr('stats.buttonTitle'),'aria-expanded':statsOpen,'aria-controls':'dsh-sam-stats-body',onClick:()=>setStatsOpen(v=>!v),children:tr('stats.button')}),jsx('span',{className:'dsh-sam-version',title:'ver: '+PLUGIN_VERSION,'aria-label':'ver: '+PLUGIN_VERSION,children:'ver: '+PLUGIN_VERSION})]}),statsOpen&&jsxs('section',{className:'dsh-sam-stats',id:'dsh-sam-stats-body',role:'region','aria-label':tr('stats.region'),children:[jsxs('div',{className:'dsh-sam-stats-head',children:[jsx('strong',{className:'dsh-sam-stats-title',children:tr('stats.title',{scope:currentScopeName,count:rangeStats?rangeStats.total:0})}),rangeStats&&rangeStats.total>0?jsx('span',{className:'dsh-sam-stats-cover',children:tr('stats.coverage',{withData:rangeStats.withData,total:rangeStats.total})}):null]}),rangeStats&&rangeStats.total>0?jsx('div',{className:'dsh-sam-stats-grid',children:rangeItems.map(item=>jsxs('div',{className:'dsh-sam-stats-item',children:[jsx('span',{className:'dsh-sam-stats-label',children:item.label}),jsx('span',{className:'dsh-sam-stats-value',children:item.value})]},'stats-'+item.key))}):jsx('div',{className:'dsh-sam-stats-empty',children:tr('stats.empty')}),rangeStats&&rangeStats.total>0&&!rangeStats.withData?jsx('div',{className:'dsh-sam-stats-note',children:tr('stats.noData')}):null,rangeStats&&rangeStats.external>0?jsx('div',{className:'dsh-sam-stats-note',children:tr('stats.externalNote',{count:rangeStats.external})}):null]}),!filterCollapsed&&jsxs('div',{className:'dsh-sam-tabs',children:[tabs.map(t=>jsxs('span',{className:`dsh-sam-tab-wrap ${(prefs.tabs?.some(x=>x.id===t.id)&&!defaultTabs.some(x=>x.id===t.id))?`dsh-sam-custom-wrap ${tab===t.id?'dsh-sam-tab-selected':''}`:''}`,children:[jsx('button',{type:'button',className:`${t.id==='other'?'dsh-sam-other-tab ':''}${(prefs.tabs?.some(x=>x.id===t.id)&&!defaultTabs.some(x=>x.id===t.id))?'dsh-sam-custom-tab':''}`,'aria-pressed':tab===t.id,onClick:()=>{setTab(t.id);setLimit(PAGE)},children:jsxs(React.Fragment,{children:[nameOf(t),jsx('small',{className:'dsh-sam-tab-count',children:tabCounts[t.id]>99?'99+':tabCounts[t.id]||0})]})},`tab-select-${t.id}`),...((prefs.tabs?.some(x=>x.id===t.id)&&!defaultTabs.some(x=>x.id===t.id))?[jsx('button',{type:'button',className:'dsh-sam-delete-tab',title:tr('deleteCategory.named',{name:t.name}),'aria-label':tr('deleteCategory.named',{name:t.name}),onClick:e=>{e.stopPropagation();if(!window.confirm(tr('confirm.deleteCategory',{name:t.name})))return;setPrefs(p=>({...p,tabs:(p.tabs||[]).filter(x=>x.id!==t.id)}));if(tab===t.id)setTab('all')},children:'×'},`tab-delete-${t.id}`)]:[])]},t.id)),jsx('button',{type:'button',className:'dsh-sam-new-tab',onClick:()=>{const name=window.prompt(tr('categoryNamePrompt'));if(!name)return;const regex=window.prompt(tr('regexPrompt'));if(!regex)return;setPrefs(p=>({...p,tabs:[...(p.tabs||defaultTabs),{id:`tab-${Date.now()}`,name,regex}]}))},children:tr('newCategory')})]}),jsxs('div',{className:'dsh-sam-controls',children:[jsx('button',{type:'button',className:'dsh-sam-filter-btn',onClick:()=>setFilterOpen(v=>!v),children:`⚙ ${tr('filterSort')} · ${scopeSessionName||(scope==='currentWorkspace'?tr('scope.currentWorkspace'):scope==='currentSession'?tr('scope.currentSession'):tr('scope.custom'))} · ${sort==='recent'?tr('sort.recent'):sort==='title'?tr('sort.name'):tr('sort.type')}`}),!filterCollapsed&&jsxs('div',{className:`dsh-sam-scope-combo${scopeComboOpen?' dsh-sam-scope-open':''}${scopeStale?' dsh-sam-scope-stale':''}`,onBlur:scopeInputBlur,children:[
  jsx('input',{type:'text',role:'combobox',value:scopeInputValue,'aria-label':tr('scopeAria'),'aria-expanded':scopeComboOpen,'aria-controls':'dsh-sam-scope-listbox','aria-autocomplete':'list','aria-activedescendant':scopeComboOpen&&scopeActive>=0?`dsh-sam-scope-option-${scopeActive}`:undefined,placeholder:tr('scope.searchPlaceholder'),title:scopeStale?tr('scope.stale'):tr('scope.searchPlaceholder'),autoComplete:'off',spellCheck:false,onFocus:scopeInputFocus,onClick:scopeInputClick,onChange:scopeInputChange,onKeyDown:scopeKeyDown,onCompositionStart:()=>{scopeComposing.current=true},onCompositionEnd:()=>{scopeComposing.current=false}}),
  jsx('span',{className:'dsh-sam-scope-caret','aria-hidden':true,children:'\u25be'}),
  scopeComboOpen&&jsxs('div',{className:'dsh-sam-scope-list',style:{position:'absolute'},role:'listbox',id:'dsh-sam-scope-listbox','aria-label':tr('scopeAria'),onMouseDown:e=>{e.preventDefault();e.stopPropagation()},children:[
    scopeStale&&jsx('div',{className:'dsh-sam-scope-warn',role:'status',children:tr('scope.stale')}),
    jsxs(React.Fragment,{children:[
      scopeItems.map((item,index)=>{const cwd=item.cwd||'',disabled=item.kind==='current'&&!currentCwd,selected=item.kind==='current'?scope==='currentWorkspace':item.kind==='all'?scope==='all':Boolean(cwd)&&scope===`workspace:${cwd}`,name=item.kind==='current'?tr('scope.currentWorkspace'):item.kind==='all'?tr('scope.allWorkspaces'):cwdBase(cwd),path=item.kind==='current'?(currentCwd||tr('scope.currentUnavailable')):item.kind==='all'?tr('scope.allDiscovered'):compactPath(cwdParent(cwd));return jsxs('div',{id:`dsh-sam-scope-option-${index}`,role:'option','aria-selected':selected,'aria-disabled':disabled?'true':undefined,className:`dsh-sam-scope-option${index===scopeActive?' dsh-sam-scope-option-active':''}${selected?' dsh-sam-scope-option-selected':''}${disabled?' dsh-sam-scope-option-disabled':''}`,title:item.kind==='current'?tr('scope.currentWorkspace'):item.kind==='all'?tr('scope.allWorkspaces'):cwd,onMouseEnter:()=>setScopeActive(index),onClick:()=>{if(disabled)return;if(item.kind==='cwd')chooseScope('cwd',cwd);else if(item.kind==='all')chooseScope('all','');else chooseScope('current','')},children:[
        jsx('span',{className:'dsh-sam-scope-name',children:item.kind==='cwd'?highlight(name,scopeTerm):name}),
        jsx('span',{className:'dsh-sam-scope-path',children:item.kind==='cwd'?highlight(path,scopeTerm):path})
      ]},`scope-option-${index}`)}),
      !scopeCandidateCwds.length&&jsx('div',{className:'dsh-sam-scope-empty',children:tr('scope.noMatch')})
    ]})
  ]})
]}),!filterCollapsed&&jsx('select',{value:selectedSession,onChange:e=>{const v=e.target.value;setSessionScope(v);if(scopeSession)setScope('all')},children:[jsx('option',{value:'all',children:tr('scope.allSessions')}),...availableSessions.map(s=>jsx('option',{value:s.id,children:s.id===currentId?tr('session.currentDot',{name:title(s)}):title(s)},s.id)),...(scopeSession&&!availableSessions.some(s=>s.id===scopeSession)?[jsx('option',{value:scopeSession,children:scopeSessionName},'session-value-stale')]:[])]}),jsxs('div',{className:'dsh-sam-search-wrap',children:[jsx('input',{autoFocus:true,value:query,placeholder:tr('searchPlaceholder'),onChange:e=>{setQuery(e.target.value);setLimit(PAGE)}}),jsxs('div',{className:'dsh-sam-search-actions',children:[query&&jsx('button',{type:'button',className:'dsh-sam-search-clear',title:tr('clearSearch'),onClick:()=>setQuery(''),children:'×'}),jsx('button',{type:'button',className:'dsh-sam-filter-toggle',title:filterCollapsed?tr('expandFiltersFull'):tr('collapseFiltersFull'),onClick:()=>setPrefs(p=>({...p,filterCollapsed:!(p.filterCollapsed!==false)})),children:filterCollapsed?tr('expandFilters'):tr('collapseFilters')})]})]}),!filterCollapsed&&jsx('select',{value:grouping,onChange:e=>{setGrouping(e.target.value);setLimit(PAGE)},children:[['session',tr('grouping.optionSession')],['workspace',tr('grouping.optionWorkspace')],['category',tr('grouping.optionCategory')],['type',tr('grouping.optionType')],['none',tr('grouping.optionNone')]].map(([v,l])=>jsx('option',{value:v,children:l},v))}),!filterCollapsed&&jsx('select',{value:sort,onChange:e=>setSort(e.target.value),children:[['recent',tr('sort.optionRecent')],['title',tr('sort.optionName')],['type',tr('sort.optionType')]].map(([v,l])=>jsx('option',{value:v,children:l},v))})]}),filterOpen&&jsxs('div',{className:'dsh-sam-filter-popover',children:[jsx('label',{children:[tr('scope'),jsx('select',{value:scope,onChange:e=>{setScope(e.target.value);setSessionScope('all');setLimit(PAGE)},children:[jsx('option',{value:'currentWorkspace',children:tr('scope.currentWorkspace')}),jsx('option',{value:'currentSession',children:tr('scope.currentSession')}),jsx('option',{value:'all',children:tr('scope.allWorkspaces')}),...scopeOptions.map(c=>jsx('option',{value:`workspace:${c}`,children:tr('workspace.named',{name:workspace(tr,{cwd:c})})},c)),...parentRows.map(s=>jsx('option',{value:`session:${s.id}`,children:sessionLabelOf(s)},s.id)),...(scopeSession&&!parentRows.some(s=>s.id===scopeSession)?[jsx('option',{value:`session:${scopeSession}`,children:scopeSessionName},'scope-session-stale')]:[])]})]}),jsx('label',{children:[tr('grouping'),jsx('select',{value:grouping,onChange:e=>{setGrouping(e.target.value);setLimit(PAGE)},children:[['session',tr('grouping.bySession')],['workspace',tr('grouping.byWorkspace')],['category',tr('grouping.byCategory')],['type',tr('grouping.byType')],['none',tr('grouping.none')]].map(([v,l])=>jsx('option',{value:v,children:l},v))})]}),jsx('label',{children:[tr('sort'),jsx('select',{value:sort,onChange:e=>{setSort(e.target.value);setLimit(PAGE)},children:[['recent',tr('sort.recent')],['title',tr('name')],['type',tr('type')]].map(([v,l])=>jsx('option',{value:v,children:l},v))})]})]}),!filterCollapsed&&jsxs('div',{className:'dsh-sam-options',children:[jsx('label',{children:[jsx('input',{type:'checkbox',checked:!!prefs.hideOneShot,onChange:()=>setPrefs(p=>({...p,hideOneShot:!p.hideOneShot}))}),tr('hideOneShot')]}),jsx('label',{children:[jsx('input',{type:'checkbox',checked:!!prefs.hideOld,onChange:()=>setPrefs(p=>({...p,hideOld:!p.hideOld}))}),tr('hideLongInactive')]}),jsx('label',{title:tr('promptPreviewTitle'),children:[jsx('input',{type:'checkbox',checked:prefs.promptPreview!==false,onChange:()=>setPrefs(p=>({...p,promptPreview:p.promptPreview===false}))}),tr('promptPreview')]}),jsxs('span',{className:'dsh-sam-bg-config',children:[jsx('label',{children:[jsx('input',{type:'checkbox',checked:prefs.customSubagentBg!==false,onChange:()=>setPrefs(p=>({...p,customSubagentBg:p.customSubagentBg===false}))}),tr('subagentBg')]}),prefs.customSubagentBg!==false&&jsxs(React.Fragment,{children:[jsx('label',{title:tr('subagentBgLightTitle'),children:[jsx('input',{type:'color',className:'dsh-sam-color-input',value:prefs.subagentBgLight||DEFAULT_LIGHT_BG,onChange:e=>setPrefs(p=>({...p,subagentBgLight:e.target.value}))}),tr('light')]}),jsx('label',{title:tr('subagentBgDarkTitle'),children:[jsx('input',{type:'color',className:'dsh-sam-color-input',value:prefs.subagentBgDark||DEFAULT_DARK_BG,onChange:e=>setPrefs(p=>({...p,subagentBgDark:e.target.value}))}),tr('dark')]})]})]}),jsx('button',{type:'button',onClick:()=>{setQuery('');setScope('currentWorkspace');setScopeDetail('');setSessionScope('all');setTab('all');setGrouping('session');setSort('recent');setLimit(PAGE)},children:tr('resetFilters')}),(prefs.removedExternal||[]).length?jsx('button',{type:'button',className:'dsh-sam-clear-removed',title:tr('clearRemovedExternalTitle',{count:prefs.removedExternal.length}),onClick:()=>{if(!window.confirm(tr('clearRemovedExternalConfirm',{count:prefs.removedExternal.length})))return;setPrefs(p=>({...p,removedExternal:[]}))},children:tr('clearRemovedExternal',{count:prefs.removedExternal.length})}):null]}),filterCollapsed&&jsxs('div',{className:'dsh-sam-collapsed-info',role:'button',tabIndex:0,'aria-expanded':false,title:tr('expandFiltersFull'),onClick:e=>{if(e.target instanceof HTMLElement&&e.target.closest('button,select,input,textarea,a'))return;setPrefs(p=>({...p,filterCollapsed:false}))},onKeyDown:e=>{if(e.target!==e.currentTarget)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();setPrefs(p=>({...p,filterCollapsed:false}))}},children:[jsxs('div',{className:'dsh-sam-collapsed-left',children:[jsx('span',{className:'dsh-sam-collapsed-tag',children:currentScopeName}),jsx('span',{children:'·'}),jsx('span',{className:'dsh-sam-collapsed-tag',children:currentSessionName}),jsx('span',{children:'·'}),jsx('span',{className:'dsh-sam-collapsed-tag',children:currentTabName})]}),jsxs('div',{className:'dsh-sam-collapsed-right',children:[jsx('span',{children:tr('sort.current',{name:currentSortName})}),jsx('span',{children:tr('grouping.current',{name:currentGroupName})})]})]}),jsxs('div',{className:'dsh-sam-summary-line',children:[jsxs('div',{className:'dsh-sam-summary-items',children:[jsx('span',{className:'dsh-sam-summary',children:tr('summary.showing',{shown:rows.length,total:allRows.length})}),jsx('label',{className:'dsh-sam-summary-hidden-toggle',children:[jsx('input',{type:'checkbox',checked:prefs.showDetails!==false,onChange:()=>setPrefs(p=>({...p,showDetails:p.showDetails===false}))}),tr('showDetails')]}),jsx('label',{className:'dsh-sam-summary-hidden-toggle',children:[jsx('input',{type:'checkbox',checked:!!prefs.showArchived,onChange:()=>setPrefs(p=>({...p,showArchived:!p.showArchived}))}),tr('showHidden')]}),jsx('span',{className:'dsh-sam-summary',style:{fontSize:'11px'},children:tr('hideNote')})]}),jsx('button',{type:'button',className:`dsh-sam-batch-btn ${batchMode?'dsh-sam-batch-done':''}`,onClick:()=>{setBatchMode(v=>!v);setSelectedIds(new Set)},children:batchMode?tr('done'):tr('batch')})]}),batchMode&&jsxs('div',{className:'dsh-sam-batch-bar',children:[jsx('button',{type:'button',onClick:()=>setSelectedIds(new Set(allRows.map(r=>r.id))),children:tr('selectAll')}),jsx('button',{type:'button',onClick:()=>setSelectedIds(new Set),children:tr('clear')}),jsx('button',{type:'button',onClick:selectOld,children:tr('selectOld')}),jsx('button',{type:'button',disabled:!selectedIds.size,onClick:()=>archiveSelected(false),title:tr('hideSelectedTitle'),children:tr('batch.hide',{count:selectedIds.size})}),jsx('button',{type:'button',disabled:!selectedIds.size,onClick:()=>archiveSelected(true),title:tr('unhideSelectedTitle'),children:tr('batchUnhide')}),jsx('button',{type:'button',onClick:()=>{if(!window.confirm(tr('confirmHideAll')))return;batchArchive(allRows.map(r=>r.id));setSelectedIds(new Set)},children:tr('hideAll')}),jsx('button',{type:'button',className:'dsh-sam-batch-delete-btn',disabled:!selectedIds.size,onClick:()=>batchDeleteSubagents([...selectedIds]),children:tr('batch.delete',{count:selectedIds.size})}),jsx('button',{type:'button',className:'dsh-sam-batch-delete-btn',onClick:()=>batchDeleteSubagents(allRows.map(r=>r.id)),children:tr('deleteAll')})]}),jsx('div',{className:'dsh-sam-list',onWheel:e=>e.stopPropagation(),children:Object.keys(groups).length===0?jsx('div',{className:'dsh-sam-empty',children:tr('empty')}):Object.entries(groups).map(([name,entries])=>jsxs('section',{className:'dsh-sam-group',children:[jsxs('div',{className:'dsh-sam-group-head',onClick:()=>name===tr('group.active')&&setActiveOpen(v=>!v),children:[jsx('span',{children:`${name}${name===tr('group.active')?(activeOpen?'  ▾':'  ▸'):''}`}),jsxs('div',{className:'dsh-sam-group-head-actions',children:[name===tr('group.active')&&activeGroupContinuableRows.length>0&&jsx('button',{type:'button',className:'dsh-sam-stop-all-btn',title:tr('pauseAllActive'),disabled:activeGroupContinuableRows.some(r=>stoppingIds.has(r.id)),onClick:e=>{e.stopPropagation();stopAllAgents(activeGroupContinuableRows)},children:activeGroupContinuableRows.some(r=>stoppingIds.has(r.id))?tr('pausing'):tr('pauseAll')}),jsx('span',{children:entries.length})]})]}),(name===tr('group.active')&&!activeOpen?[]:entries).map(row=>jsx('div',{className:`dsh-sam-row ${batchMode?'dsh-sam-row-batch':''}${selectedIds.has(row.id)?' dsh-sam-row-selected':''}${archived.has(row.id)?' dsh-sam-row-hidden':''}${isExternalRow(row)?' dsh-sam-row-ext':''}`,onClick:e=>{if(batchMode)toggleSelected(row,rows.indexOf(row),e);else openRow(row)},title:prefs.showDetails!==false?undefined:statsLine(tr,row),children:[jsx('span',{className:'dsh-sam-marker',children:[batchMode&&jsx('input',{type:'checkbox',checked:selectedIds.has(row.id),onChange:e=>toggleSelected(row,rows.indexOf(row),e),onClick:e=>e.stopPropagation(),'aria-label':tr('select.named',{name:row.name})}),archived.has(row.id)?jsx('span',{className:'dsh-sam-dot hidden-dot',title:tr('hidden'),children:'\u{1F648}'}):isExternalRow(row)?jsx('span',{className:`dsh-sam-dot ${externalDotClass(row.external)}`,title:externalStatusTitle(tr,row.external),'aria-label':externalStatusTitle(tr,row.external)}):jsx('span',{className:`dsh-sam-dot ${row.running?'running':''}${terminalClass(row)}`,title:terminalTitle(tr,row),'aria-label':terminalTitle(tr,row)})]}),jsx('button',{type:'button',className:'dsh-sam-row-open',style:{all:'unset',cursor:batchMode?'default':'pointer',minWidth:0},onClick:e=>{e.stopPropagation();if(batchMode)toggleSelected(row,rows.indexOf(row),e);else openRow(row)},title:prefs.showDetails!==false?`${row.name}\n${row.id}`:`${row.name}\n${statsLine(tr,row)}`,children:jsxs('span',{children:[jsx('div',{className:'dsh-sam-title',children:jsxs('span',{children:[highlight(row.name,query),row.agentName&&jsx('small',{className:'dsh-sam-agent-name',title:row.agentName,children:row.agentName}),row.mode==='one-shot'&&jsx('small',{className:'dsh-sam-one-shot',children:tr('oneShotBadge')}),isExternalRow(row)&&jsx('small',{className:'dsh-sam-ext-badge',children:tr('external')}),jsx('small',{className:'dsh-sam-session-id',children:row.id})]})}),grouping==='session'?null:jsx('div',{className:'dsh-sam-meta',children:highlight(`${modeLabel(tr,row.mode)}${isExternalRow(row)?` · ${externalStatusText(tr,row.external)}`:''}${grouping==='session'?'':` · ${row.parentId?`${workspace(tr,state.byId[row.parentId]||row)} / ${title(state.byId[row.parentId]||row)}`:tr('noParent')}`}`,query)})]})}),jsx('span',{className:'dsh-sam-time',title:tr('lastActivity',{time:new Date(row.updatedAt).toLocaleString()}),children:age(tr,row.updatedAt)}),batchMode?(archived.has(row.id)&&jsx('span',{className:'dsh-sam-archived-label',children:tr('hidden')})):jsxs('span',{className:'dsh-sam-row-actions',children:[!isExternalRow(row)&&asideButton({tr,row,addressOf:asideAddressOf,open:openAside,onOpened:()=>{setOpen(false);setBatchMode(false)}}),isExternalRow(row)?(externalStopTargetOf(row,externalStates)&&jsx('button',{type:'button',className:'dsh-sam-stop-btn',disabled:stoppingIds.has(row.id),onClick:e=>{e.stopPropagation();stopAgent(row)},'aria-label':tr('ext.stop.named',{name:row.name}),'title':tr('ext.stop'),children:stoppingIds.has(row.id)?tr('ext.stopping'):tr('ext.stop')})):row.running&&row.mode!=='one-shot'&&jsx('button',{type:'button',className:'dsh-sam-stop-btn',disabled:stoppingIds.has(row.id),onClick:e=>{e.stopPropagation();stopAgent(row)},'aria-label':tr('pause.named',{name:row.name}),'title':tr('pauseSubagent'),children:stoppingIds.has(row.id)?tr('pausing'):tr('pause')}),!isExternalRow(row)&&!row.running&&row.mode!=='one-shot'&&continueFaceFor(row.id,[currentId,sessionId])&&jsx('button',{type:'button',className:'dsh-sam-continue-btn',disabled:continuingIds.has(row.id),onClick:e=>{e.stopPropagation();fireAndForgetContinue(continueSubagent(row))},'aria-label':tr('continue.named',{name:row.name}),'title':tr('continueSubagent'),children:continuingIds.has(row.id)?tr('continuePending'):tr('continue')}),jsx('button',{type:'button',className:'dsh-sam-hide-btn',onClick:e=>{e.stopPropagation();archive(row)},title:archived.has(row.id)?tr('unhide'):tr('hideTitle'),'aria-label':`${archived.has(row.id)?tr('unhide'):tr('hide')} ${row.name}`,children:archived.has(row.id)?tr('unhideShort'):tr('hideShort')}),jsx('button',{type:'button',className:'dsh-sam-delete-btn',onClick:e=>{e.stopPropagation();deleteSubagent(row)},title:tr('deleteForever'),'aria-label':tr('delete.named',{name:row.name}),children:tr('deleteTrash')})]}),prefs.showDetails!==false&&isExternalRow(row)&&jsxs('div',{className:'dsh-sam-details',children:[jsx('div',{children:tr('mode.label',{mode:modeLabel(tr,row.mode)})}),jsx('div',{className:`dsh-sam-ext-status${row.running?' dsh-sam-ext-running':''}`,title:externalStatusTitle(tr,row.external),children:externalStatusText(tr,row.external)}),jsx('div',{children:tr('ext.family')+(row.external?.provider?` · ${externalEngineName(tr,row.external.provider)}`:` · ${tr('ext.engineUnknown')}`)}),jsx('div',{className:'dsh-sam-ext-note',children:tr('ext.liveUnavailable')}),jsx('div',{className:'dsh-sam-ext-note',children:tr('ext.continueUnavailable')}),extStopError&&jsx('div',{className:'dsh-sam-ext-note',role:'alert',children:extStopError})]}),prefs.showDetails!==false&&!isExternalRow(row)&&jsxs('div',{className:'dsh-sam-details',children:[jsx('div',{children:modeModelLine(tr,row)}),jsx('div',{title:statsUsageTitle(tr,row),children:statsLine(tr,row)}),promptPreview(row)&&jsx('div',{children:tr('prompt.label',{prompt:promptPreview(row)})}),jsx(LiveOutput,{t:tr,parentId:row.parentId,childId:row.id,running:row.running,autoLoad:rows.slice(0,10).some(r=>r.id===row.id)||manualLoadedIds.has(row.id),live:(!row.running||(runningLiveIds?runningLiveIds.has(row.id):true)||manualLoadedIds.has(row.id)),onLoad:()=>setManualLoadedIds(prev=>new Set(prev).add(row.id))})]})]},row.id)),limit<allRows.length&&jsx('button',{type:'button',className:'dsh-sam-more',onClick:()=>setLimit(n=>n+PAGE),children:tr('loadMore',{remaining:allRows.length-limit})})]},name))})]})})]})
}

const NS='subagent-workspace-ui'
const zh={"activeFloat.title": "活跃子代理 · {count}", "age.dAgo": "{d} 天前", "age.hmAgo": "{h} 小时 {m} 分钟前", "age.mAgo": "{m} 分钟前", "age.sAgo": "{s} 秒前", "batch": "批量操作", "batch.delete": "批量删除 ({count})", "batch.hide": "批量隐藏 ({count})", "batchDeleteFailed": "批量删除失败：", "batchDeleteRequestFailed": "批量删除请求失败：", "batchUnhide": "批量显示", "cachePurgeFailed": "会话已删除，但宿主缓存未能清理（{detail}），该行会在刷新后重新出现；重启 dsh 后消失", "callTool": "⚙ 调用工具 ", "categoryNamePrompt": "分类名称", "chip.count": "子代理 {active}/{total}", "clear": "清空", "clearRemovedExternal": "清除删除记忆（{count}）", "clearRemovedExternalConfirm": "确认清除已记录的 {count} 条删除？清除后，被删且宿主目录仍残留的外部代理可能重新出现。", "clearRemovedExternalTitle": "清除本浏览器记录的已删除子代理，让宿主目录里仍残留的外部代理重新显示", "clearSearch": "清空搜索", "collapseFilters": "⚙ 折叠 ▴", "collapseFiltersFull": "折叠筛选与配置", "command": "命令", "command.named": "⌘ {name}", "confirm.deleteCategory": "确认删除分类“{name}”？", "confirm.deleteMany": "确认永久删除选中的 {count} 个子代理？删除后不可恢复！", "confirm.deleteOne": "确认永久删除子代理“{name}”？删除后不可恢复！", "confirm.deleteRunning": "子代理“{name}”正在运行中，删除将强制终止它。确认继续？", "confirm.pauseNamed": "确认暂停子代理“{name}”？", "confirm.pauseSelected": "确认暂停选中的 {count} 个子代理？", "confirmHideAll": "确认隐藏当前筛选出的全部子代理？", "contextInjection": "上下文注入 · {name}", "continuable": "可继续", "continue": "▶ 继续", "continue.named": "继续 {name}", "continuePending": "继续中", "continuePrompt": "继续", "continueSubagent": "向该子代理发送一条继续指令", "dark": "深色", "delete.named": "删除 {name}", "deleteAll": "一键删除全部", "deleteCategory.named": "删除分类“{name}”", "deleteFailed": "删除失败：", "deleteForever": "永久删除该子代理", "deleteRequestFailed": "删除请求失败：", "deleteTrash": "🗑 删除", "done": "完成", "elapsed.hm": "{h}时{m}分", "elapsed.ms": "{m}分{s}秒", "elapsed.s": "{s}秒", "empty": "没有符合条件的子代理。", "end.abnormal": "异常结束", "end.abnormalNamed": "异常结束 · {name}", "end.normal": "正常结束", "end.normalNamed": "正常结束 · {name}", "expandFilters": "⚙ 展开筛选 ▾", "expandFiltersFull": "展开筛选与配置", "ext.confirm.stop": "确认停止外部代理“{name}”？", "ext.continueUnavailable": "外部代理为一次性执行，不能继续或发送消息", "ext.duration": "{seconds} 秒", "ext.engine.claudeCode": "Claude Code", "ext.engine.codex": "Codex", "ext.engineUnknown": "引擎未知", "ext.family": "外部代理", "ext.liveUnavailable": "外部代理没有本地子会话，因此没有实时输出、提示词或用量数据", "ext.openUnavailable": "外部代理没有本地会话，无法打开", "ext.status.ended": "已结束（{reason}）", "ext.status.endedDetail": "已结束（{reason} · {duration}）", "ext.status.running": "运行中", "ext.status.runningEngine": "运行中 · {engine}", "ext.status.unknown": "状态不可得", "ext.stop": "⏹ 停止", "ext.stop.aborted": "已中止", "ext.stop.completed": "正常完成", "ext.stop.error": "出错", "ext.stop.max-tokens": "达到输出上限", "ext.stop.named": "停止外部代理 {name}", "ext.stop.refusal": "被拒绝", "ext.stop.unknown": "结束原因未知", "ext.stopFailed": "停止失败：", "ext.stopNotRunning": "该外部代理已不在运行中", "ext.stopUnsupported": "当前宿主未提供中断接口，无法停止外部代理", "ext.stopping": "停止中", "ext.title.ended": "已结束：{reason} · 引擎 {engine}（宿主生命周期事件）", "ext.title.running": "运行中：引擎 {engine}（宿主生命周期事件）", "ext.title.unknown": "状态不可得：该外部执行没有可观测的生命周期事件", "external": "外部代理", "filterSort": "筛选排序", "forbidden": "无权访问（需要有效的宿主会话凭证）", "group.active": "活跃子代理", "group.allResults": "全部结果", "group.other": "其他", "group.otherSessions": "其他会话", "grouping": "分组", "grouping.byCategory": "按分类", "grouping.bySession": "按会话", "grouping.byType": "按类型", "grouping.byWorkspace": "按工作区", "grouping.current": "分组 · {name}", "grouping.none": "不分组", "grouping.optionCategory": "分组：按分类", "grouping.optionNone": "分组：不分组", "grouping.optionSession": "分组：按会话", "grouping.optionType": "分组：按类型", "grouping.optionWorkspace": "分组：按工作区", "head.summary": "当前会话 {session} 个 · 当前工作区 {workspace} 个 · 活跃 {active} 个", "hidden": "已隐藏", "hide": "隐藏", "hideActiveFloat": "隐藏活跃子代理浮窗", "hideAll": "一键全部隐藏", "hideLongInactive": "隐藏长期未活跃", "hideNote": "隐藏仅在列表不显示，不删除会话", "hideOneShot": "隐藏一次性", "hideSelectedTitle": "将选中的子代理隐藏", "hideShort": "⊘ 隐藏", "hideTitle": "隐藏（仅在列表隐藏，不删除会话）", "lastActivity": "最近活动：{time}", "light": "浅色", "liveOutput": "实时输出", "liveOutputPrefix": "实时输出：", "loadHistoryTitle": "加载该子代理的历史最新消息", "loadLatest": "📥 加载最新消息", "loadMore": "加载下一页（剩余 {remaining} 个）", "loading": "⏳ 加载中...", "managerTitle": "子代理管理", "mode.label": "类型：{mode}", "model.label": "模型：{model}", "modelUnknown": "模型未知", "name": "名字", "newAgent": "新子代理：{name}", "newCategory": "＋ 新建分类", "noParent": "无父会话", "oneShot": "一次性", "oneShotBadge": "⚡ 一次性", "openInSidebar": "在侧边栏打开", "openInSidebar.named": "在侧边栏打开 {name}", "openInSidebarFailed": "无法在侧边栏打开该子代理会话。", "openInSidebarUnavailable": "该条目没有可用的子代理地址，无法在侧边栏打开", "openManager": "打开子代理管理", "openUnsupported": "当前 dsh 版本不支持打开子代理会话（缺少可用的会话导航接口）。", "pause": "⏸ 暂停", "pause.named": "暂停 {name}", "pauseAll": "⏸ 一键暂停", "pauseAllActive": "一键暂停所有活跃可继续子代理", "pauseSubagent": "暂停子代理", "pausing": "暂停中", "prompt.collapse": "收起", "prompt.expand": "展开", "prompt.expandCard": "更早的消息未载入；展开该轮卡片后可预览", "prompt.label": "提示词：{prompt}", "prompt.limited": "页面上的正文自身已被截断（以省略号结尾），预览不完整", "prompt.notLoaded": "更早的消息尚未载入，可用上方「加载更早」后重试", "prompt.preview": "预览", "prompt.previewAria": "展开该消息的渲染预览", "prompt.raw": "原文", "prompt.toggleAria": "切换该消息的显示方式：渲染 Markdown 或查看原文", "prompt.truncated": "内容过长，仅渲染前 {shown} 个字符（共 {total} 个字符）", "prompt.unavailable": "该消息的原文不在当前事件窗口内", "promptPreview": "提示词渲染 Markdown", "promptPreviewTitle": "关闭后默认显示原文（仍可逐条切回预览）", "regexPrompt": "匹配正则（例如：^审计|review）", "resetFilters": "重置筛选", "scope": "范围", "scope.allDiscovered": "已发现的全部工作区", "scope.allSessions": "全部会话", "scope.allWorkspaces": "全部工作区", "scope.currentSession": "当前会话", "scope.currentUnavailable": "当前会话没有工作区（cwd）信息", "scope.currentWorkspace": "当前工作区", "scope.custom": "自定义范围", "scope.noMatch": "未发现匹配的工作区", "scope.searchPlaceholder": "搜索工作区路径（支持中间片段）", "scope.stale": "该工作区已不可用", "scopeAria": "显示范围", "searchPlaceholder": "搜索名称、标题或工作区；输入 id: 搜索 Session ID", "select.named": "选择 {name}", "selectAll": "全选", "selectHoursPrompt": "选择多少小时前的子代理？", "selectOld": "选择 N 小时前", "session.currentDot": "当前会话 · {name}", "session.currentParen": "当前会话 ({name})", "session.currentWorkspaceDot": "当前工作区 · {name}", "session.named": "会话 · {name}", "showActiveFloat": "显示活跃浮窗", "showDetails": "显示详情", "showHidden": "显示已隐藏", "sort": "排序", "sort.current": "排序 · {name}", "sort.name": "名字", "sort.optionName": "排序：名字", "sort.optionRecent": "排序：最近活跃", "sort.optionType": "排序：类型", "sort.recent": "最近活跃", "sort.type": "类型", "stats.button": "📊 统计", "stats.buttonTitle": "展开或收起当前范围的聚合统计", "stats.coverage": "{withData}/{total} 行有数据", "stats.empty": "当前范围没有子代理，暂无统计", "stats.externalNote": "{count} 个外部代理无本地用量数据", "stats.f.billed": "计费输入 Billed input: {value}", "stats.f.cacheRead": "缓存读取 Cache read: {value}", "stats.f.cacheWrite": "缓存写入 Cache write: {value}", "stats.f.hit": "缓存命中 Cache hit: {value}", "stats.f.llm": "模型耗时 LLM time: {value}", "stats.f.output": "输出 Output: {value}", "stats.f.steps": "步数 Steps: {value}", "stats.f.tool": "工具耗时 Tool time: {value}", "stats.f.total": "总量 Total: {value}", "stats.f.tps": "输出速度 TPS: {value}", "stats.f.ttft": "首字延迟 TTFT: {value}", "stats.f.turns": "轮数 Turns: {value}", "stats.f.uncached": "未缓存输入 Uncached input: {value}", "stats.hit": "命中 {percent}%", "stats.noData": "当前范围没有时间或用量样本", "stats.percent": "{percent}%", "stats.r.billed": "计费输入", "stats.r.decode": "解码时间", "stats.r.ended": "已结束", "stats.r.hit": "缓存命中", "stats.r.llm": "推理时间", "stats.r.output": "输出", "stats.r.running": "运行中", "stats.r.success": "成功率", "stats.r.tool": "工具时间", "stats.r.total": "子代理总数", "stats.r.totalTokens": "Token 合计", "stats.r.tps": "平均 tps", "stats.r.ttft": "首 token 平均", "stats.r.unknown": "状态不可得", "stats.region": "范围聚合统计", "stats.steps": "{steps} 步", "stats.successDetail": "{percent}%（{ok}/{decided}，另有 {unknown} 个不可得）", "stats.successPlain": "{percent}%（{ok}/{decided}）", "stats.title": "{scope} · {count} 个子代理", "stats.titleLine": "子代理用量 Subagent usage", "stats.tps": "{tps} tps", "stats.turns": "{turns} 轮", "stats.unavailable": "不可得", "stats.usage": "↑ {input} (未缓存 {uncached}) / ↓ {output}", "subagentBg": "子代理背景色", "subagentBgDarkTitle": "深色主题下的子代理背景色", "subagentBgLightTitle": "浅色主题下的子代理背景色", "summary.showing": "显示 {shown}/{total} 个", "tab.all": "全部", "tab.audit": "审计", "tab.implement": "实现", "tab.other": "其他", "tab.planning": "规划", "tab.test": "测试", "thinking": "思考中…", "toolCall": "工具调用", "type": "类型", "typeLoading": "类型待加载", "unauthorized": "未授权（宿主会话已失效，请刷新页面）", "uncategorized": "未分类", "unhide": "取消隐藏", "unhideSelectedTitle": "取消隐藏选中的子代理", "unhideShort": "👁 显示", "unknown": "未知", "unknownError": "未知错误", "unknownWorkspace": "未知工作区", "workspace.named": "工作区 · {name}"}
const en={"activeFloat.title": "Active subagents · {count}", "age.dAgo": "{d}d ago", "age.hmAgo": "{h}h {m}m ago", "age.mAgo": "{m}m ago", "age.sAgo": "{s}s ago", "batch": "Batch", "batch.delete": "Delete ({count})", "batch.hide": "Hide ({count})", "batchDeleteFailed": "Batch delete failed: ", "batchDeleteRequestFailed": "Batch delete request failed: ", "batchUnhide": "Unhide", "cachePurgeFailed": "The session was deleted, but the host cache could not be purged ({detail}); the row will reappear after a reload and is gone once dsh is restarted", "callTool": "⚙ Call tool ", "categoryNamePrompt": "Category name", "chip.count": "Subagents {active}/{total}", "clear": "Clear", "clearRemovedExternal": "Clear deletion memory ({count})", "clearRemovedExternalConfirm": "Clear the recorded {count} deletions? Once cleared, deleted external agents whose catalog records remain on the host may reappear.", "clearRemovedExternalTitle": "Forget the subagents this browser recorded as deleted, so external agents still listed in the host catalog show up again", "clearSearch": "Clear search", "collapseFilters": "⚙ Collapse ▴", "collapseFiltersFull": "Collapse filters & options", "command": "Command", "command.named": "⌘ {name}", "confirm.deleteCategory": "Delete category \"{name}\"?", "confirm.deleteMany": "Permanently delete the selected {count} subagents? This cannot be undone!", "confirm.deleteOne": "Permanently delete subagent \"{name}\"? This cannot be undone!", "confirm.deleteRunning": "Subagent \"{name}\" is still running; deleting will force-terminate it. Continue?", "confirm.pauseNamed": "Pause subagent \"{name}\"?", "confirm.pauseSelected": "Pause the selected {count} subagents?", "confirmHideAll": "Hide ALL currently filtered subagents?", "contextInjection": "Context injection · {name}", "continuable": "continuable", "continue": "▶ Continue", "continue.named": "Continue {name}", "continuePending": "Continuing…", "continuePrompt": "continue", "continueSubagent": "Send this subagent a continue instruction", "dark": "Dark", "delete.named": "Delete {name}", "deleteAll": "Delete all", "deleteCategory.named": "Delete category \"{name}\"", "deleteFailed": "Delete failed: ", "deleteForever": "Permanently delete this subagent", "deleteRequestFailed": "Delete request failed: ", "deleteTrash": "🗑 Delete", "done": "Done", "elapsed.hm": "{h}h{m}m", "elapsed.ms": "{m}m{s}s", "elapsed.s": "{s}s", "empty": "No subagents match the current filters.", "end.abnormal": "Ended abnormally", "end.abnormalNamed": "Ended abnormally · {name}", "end.normal": "Ended normally", "end.normalNamed": "Ended normally · {name}", "expandFilters": "⚙ Expand ▾", "expandFiltersFull": "Expand filters & options", "ext.confirm.stop": "Stop external agent \"{name}\"?", "ext.continueUnavailable": "An external agent is a one-shot execution and cannot be continued or messaged", "ext.duration": "{seconds}s", "ext.engine.claudeCode": "Claude Code", "ext.engine.codex": "Codex", "ext.engineUnknown": "engine unknown", "ext.family": "External agent", "ext.liveUnavailable": "An external agent has no local child session, so there is no live output, prompt or usage data", "ext.openUnavailable": "An external agent has no local session, so it cannot be opened", "ext.status.ended": "Ended ({reason})", "ext.status.endedDetail": "Ended ({reason} · {duration})", "ext.status.running": "Running", "ext.status.runningEngine": "Running · {engine}", "ext.status.unknown": "Status unavailable", "ext.stop": "⏹ Stop", "ext.stop.aborted": "aborted", "ext.stop.completed": "completed", "ext.stop.error": "error", "ext.stop.max-tokens": "max tokens", "ext.stop.named": "Stop external agent {name}", "ext.stop.refusal": "refused", "ext.stop.unknown": "reason unknown", "ext.stopFailed": "Stop failed: ", "ext.stopNotRunning": "This external agent is no longer running", "ext.stopUnsupported": "This host exposes no interrupt API, so an external agent cannot be stopped", "ext.stopping": "Stopping…", "ext.title.ended": "Ended: {reason} · engine {engine} (host lifecycle event)", "ext.title.running": "Running: engine {engine} (host lifecycle event)", "ext.title.unknown": "Status unavailable: this external execution published no observable lifecycle event", "external": "external", "filterSort": "Filter & sort", "forbidden": "Not permitted (a valid host session is required)", "group.active": "Active subagents", "group.allResults": "All results", "group.other": "Other", "group.otherSessions": "Other sessions", "grouping": "Grouping", "grouping.byCategory": "by category", "grouping.bySession": "by session", "grouping.byType": "by type", "grouping.byWorkspace": "by workspace", "grouping.current": "Group · {name}", "grouping.none": "none", "grouping.optionCategory": "Group: by category", "grouping.optionNone": "Group: none", "grouping.optionSession": "Group: by session", "grouping.optionType": "Group: by type", "grouping.optionWorkspace": "Group: by workspace", "head.summary": "Current session {session} · Current workspace {workspace} · Active {active}", "hidden": "hidden", "hide": "Hide", "hideActiveFloat": "Hide the active-subagents float", "hideAll": "Hide all", "hideLongInactive": "Hide long-inactive", "hideNote": "Hiding only removes it from the list; the session is not deleted", "hideOneShot": "Hide one-shot", "hideSelectedTitle": "Hide the selected subagents", "hideShort": "⊘ Hide", "hideTitle": "Hide (hides from the list only; the session is not deleted)", "lastActivity": "Last activity: {time}", "light": "Light", "liveOutput": "Live output", "liveOutputPrefix": "Live output: ", "loadHistoryTitle": "Load the latest messages from this subagent’s history", "loadLatest": "📥 Load latest messages", "loadMore": "Load next page ({remaining} left)", "loading": "⏳ Loading...", "managerTitle": "Subagent manager", "mode.label": "Type: {mode}", "model.label": "Model: {model}", "modelUnknown": "model unknown", "name": "name", "newAgent": "New subagent: {name}", "newCategory": "＋ New category", "noParent": "no parent session", "oneShot": "one-shot", "oneShotBadge": "⚡ one-shot", "openInSidebar": "Open in the sidebar", "openInSidebar.named": "Open {name} in the sidebar", "openInSidebarFailed": "Unable to open this subagent session in the sidebar.", "openInSidebarUnavailable": "This entry has no subagent address, so it cannot open in the sidebar", "openManager": "Open subagent manager", "openUnsupported": "This dsh version does not expose a session navigation API, so the subagent session cannot be opened.", "pause": "⏸ Pause", "pause.named": "Pause {name}", "pauseAll": "⏸ Pause all", "pauseAllActive": "Pause all active continuable subagents", "pauseSubagent": "Pause subagent", "pausing": "Pausing…", "prompt.collapse": "Collapse", "prompt.expand": "Expand", "prompt.expandCard": "Earlier messages are not loaded; expand this turn card to preview", "prompt.label": "Prompt: {prompt}", "prompt.limited": "The body on the page is itself truncated (ends with an ellipsis); this preview is incomplete", "prompt.notLoaded": "Earlier messages are not loaded yet — use “Load earlier” above, then retry", "prompt.preview": "Preview", "prompt.previewAria": "Open the rendered preview of this message", "prompt.raw": "Raw", "prompt.toggleAria": "Switch this message between rendered Markdown and the raw text", "prompt.truncated": "Too long to render in full: showing the first {shown} of {total} characters", "prompt.unavailable": "This message's raw text is outside the loaded event window", "promptPreview": "Render prompt Markdown", "promptPreviewTitle": "Off: show the raw text by default; each message keeps its own switch", "regexPrompt": "Match regex (e.g. ^audit|review)", "resetFilters": "Reset filters", "scope": "Scope", "scope.allDiscovered": "All discovered workspaces", "scope.allSessions": "All sessions", "scope.allWorkspaces": "All workspaces", "scope.currentSession": "Current session", "scope.currentUnavailable": "The current session publishes no workspace (cwd)", "scope.currentWorkspace": "Current workspace", "scope.custom": "Custom scope", "scope.noMatch": "No matching workspaces", "scope.searchPlaceholder": "Search workspace paths (substring match)", "scope.stale": "This workspace is no longer available", "scopeAria": "Scope", "searchPlaceholder": "Search names, titles, or workspaces; type id: to search Session IDs", "select.named": "Select {name}", "selectAll": "Select all", "selectHoursPrompt": "Select subagents from how many hours back?", "selectOld": "Select N hours ago", "session.currentDot": "Current session · {name}", "session.currentParen": "Current session ({name})", "session.currentWorkspaceDot": "Current workspace · {name}", "session.named": "Session · {name}", "showActiveFloat": "Show active float", "showDetails": "Show details", "showHidden": "Show hidden", "sort": "Sort", "sort.current": "Sort · {name}", "sort.name": "name", "sort.optionName": "Sort: name", "sort.optionRecent": "Sort: recent activity", "sort.optionType": "Sort: type", "sort.recent": "recent activity", "sort.type": "type", "stats.button": "📊 Stats", "stats.buttonTitle": "Show or hide the aggregate statistics for the current range", "stats.coverage": "{withData}/{total} rows with data", "stats.empty": "No subagents in this range, so there is nothing to aggregate", "stats.externalNote": "{count} external agents have no local usage data", "stats.f.billed": "Billed input 计费输入: {value}", "stats.f.cacheRead": "Cache read 缓存读取: {value}", "stats.f.cacheWrite": "Cache write 缓存写入: {value}", "stats.f.hit": "Cache hit 缓存命中: {value}", "stats.f.llm": "LLM time 模型耗时: {value}", "stats.f.output": "Output 输出: {value}", "stats.f.steps": "Steps 步数: {value}", "stats.f.tool": "Tool time 工具耗时: {value}", "stats.f.total": "Total 总量: {value}", "stats.f.tps": "TPS 输出速度: {value}", "stats.f.ttft": "TTFT 首字延迟: {value}", "stats.f.turns": "Turns 轮数: {value}", "stats.f.uncached": "Uncached input 未缓存输入: {value}", "stats.hit": "Hit {percent}%", "stats.noData": "No timing or usage samples in this range", "stats.percent": "{percent}%", "stats.r.billed": "Billed input", "stats.r.decode": "Decode time", "stats.r.ended": "Ended", "stats.r.hit": "Cache hit", "stats.r.llm": "Model time", "stats.r.output": "Output", "stats.r.running": "Running", "stats.r.success": "Success rate", "stats.r.tool": "Tool time", "stats.r.total": "Subagents", "stats.r.totalTokens": "Token total", "stats.r.tps": "Avg tps", "stats.r.ttft": "Avg first token", "stats.r.unknown": "Status unavailable", "stats.region": "Range aggregate statistics", "stats.steps": "{steps} stps", "stats.successDetail": "{percent}% ({ok}/{decided}, {unknown} unavailable)", "stats.successPlain": "{percent}% ({ok}/{decided})", "stats.title": "{scope} · {count} subagents", "stats.titleLine": "Subagent usage 子代理用量", "stats.tps": "{tps} tps", "stats.turns": "{turns} rnds", "stats.unavailable": "Unavailable", "stats.usage": "↑ {input} (miss {uncached}) / ↓ {output}", "subagentBg": "Subagent background color", "subagentBgDarkTitle": "Subagent background color in dark theme", "subagentBgLightTitle": "Subagent background color in light theme", "summary.showing": "Showing {shown}/{total}", "tab.all": "All", "tab.audit": "audit", "tab.implement": "implement", "tab.other": "Other", "tab.planning": "planning", "tab.test": "test", "thinking": "thinking…", "toolCall": "Tool call", "type": "type", "typeLoading": "type loading…", "unauthorized": "Not authorized (the host session expired — reload the page)", "uncategorized": "uncategorized", "unhide": "Unhide", "unhideSelectedTitle": "Unhide selected subagents", "unhideShort": "👁 Unhide", "unknown": "unknown", "unknownError": "unknown error", "unknownWorkspace": "Unknown workspace", "workspace.named": "Workspace · {name}"}

const promptMode = new Map()
const promptUnfolded = new Set()
const PROMPT_MODE_RENDERED = 'rendered'
const PROMPT_MODE_RAW = 'raw'
const promptSavedDefault = () => (load().promptPreview === false ? PROMPT_MODE_RAW : PROMPT_MODE_RENDERED)
let promptDefaultMode = promptSavedDefault()
const promptDefaultModeOf = () => promptDefaultMode
const promptSetDefaultMode = (mode) => {
  const next = mode === PROMPT_MODE_RAW ? PROMPT_MODE_RAW : PROMPT_MODE_RENDERED
  if (next === promptDefaultMode) return
  promptDefaultMode = next
  promptMode.clear()
}
const promptModeOf = (key) => {
  const own = promptMode.get(key)
  if (own === PROMPT_MODE_RAW || own === PROMPT_MODE_RENDERED) return own
  return promptDefaultMode
}
const PROMPT_BLOCK_ATTR = 'data-dsh-sam-prompt-block'
const PROMPT_HIDE_CLASS = 'dsh-sam-prompt-hide'
const PROMPT_NODE_SELECTOR = '[data-chat-flow-kind="user"], [data-chat-flow-kind="turn-trigger"]'
const promptNodeIsCard = (node) => node.getAttribute('data-chat-flow-kind') === 'turn-trigger'
const PROMPT_TRIGGER_ATTR = 'data-dsh-sam-prompt-trigger'
const PROMPT_TRIGGER_CLASS = 'dsh-sam-prompt-trigger'
const PROMPT_TRIGGER_ON_CLASS = 'dsh-sam-prompt-trigger-on'
const PROMPT_PRESS_GUARD_MS = 700
const PROMPT_BLOCK_HIDDEN_CLASS = 'dsh-sam-prompt-block-hidden'
const PROMPT_COPY_TEXT = /复制|cop(y|ied)/i
const PROMPT_ROW_SELECTOR = '[data-clock]'
const PROMPT_OFFICIAL_SELECTOR = '[data-slot="conversation.chat.node"]'
const PROMPT_BODY_SELECTOR = '[data-context-text="true"]'
const PROMPT_CHROME_SELECTOR = '[data-clock],button,time,svg,style,script,[aria-hidden="true"]'
const PROMPT_CLIPPED_MARK = /(?:…|⋯)\s*$/
const PROMPT_CARD_COLLAPSED_SELECTOR = '[data-turn-trigger] [aria-expanded="false"]'
const PROMPT_MAX_ANCHOR_HOPS = 12
const PROMPT_SYNC_DELAY = 80

const promptStoreCurrent = () => sessionsRt?.list?.getSnapshot?.()?.current || ''

const promptIsSubagent = (sessionId) => {
  if (!sessionId) return false
  const summary = sessionsRt?.list?.getSnapshot?.()?.byId?.[sessionId]
  return Boolean(summary && (summary.origin === 'subagent' || typeof summary.parentId === 'string'))
}

const promptContinueTexts = () => [zh['continuePrompt'], en['continuePrompt']].filter(Boolean)

const promptIsPreviewable = (message) => {
  if (!message.text.trim()) return false
  const stamp = message.text.trim()
  for (const candidate of promptContinueTexts()) if (candidate && stamp === candidate) return false
  return true
}

const promptSampleHash = (text) => {
  const step = text.length > 512 ? Math.floor(text.length / 8) : 1
  let hash = text.length
  for (let index = 0; index < text.length; index += step) hash = (hash * 31 + text.charCodeAt(index)) | 0
  return String(hash)
}

const promptNodeKey = (node) => node.getAttribute('data-chat-node-key') || ''
const promptSeqOfKey = (key) => {
  const hit = /^([0-9]+):/.exec(key)
  return hit ? Number(hit[1]) : null
}
const promptIdOfKey = (key) => {
  const cut = key.indexOf(':')
  if (cut < 0) return ''
  return key.slice(cut + 1).replace(/^[a-z][a-z-]*/, '')
}

const promptMessagesFromWindow = (win) => {
  const out = []
  const entries = win && Array.isArray(win.entries) ? win.entries : []
  for (const entry of entries) {
    if (!entry || entry.type !== 'event') continue
    const event = entry.event
    if (!event || event.type !== 'user/message' || event.surfaceOp !== 'append') continue
    const data = event.data
    if (!data) continue
    const blocks = Array.isArray(data.content) ? data.content : Array.isArray(data.message?.content) ? data.message.content : []
    let text = ''
    let textOnly = true
    for (const block of blocks) {
      if (!block) continue
      const kind = typeof block.type === 'string' ? block.type : ''
      if (kind && kind !== 'text') {
        textOnly = false
        continue
      }
      if (typeof block.text === 'string') text += block.text
    }
    const source = data.source
    out.push({
      seq: typeof event.seq === 'number' ? event.seq : null,
      id: typeof data.id === 'string' ? data.id : '',
      kind: typeof source?.kind === 'string' ? source.kind : '',
      text,
      textOnly,
    })
  }
  return out
}

const promptContainerFor = (anchor, sessionId) => {
  if (sessionId) {
    const bodies = document.querySelectorAll('[data-conversation-content][data-conversation-session]')
    for (const body of Array.from(bodies)) {
      if (body.getAttribute('data-conversation-session') !== sessionId) continue
      const scroll = body.querySelector('[data-conversation-scroll]')
      if (scroll) return scroll
    }
  }
  let node = anchor ? anchor.parentElement : null
  let hops = 0
  while (node && hops < PROMPT_MAX_ANCHOR_HOPS) {
    const found = node.querySelectorAll('[data-conversation-scroll]')
    if (found.length === 1) return found[0]
    if (found.length > 1) break
    node = node.parentElement
    hops += 1
  }
  const all = document.querySelectorAll('[data-conversation-scroll]')
  return all.length === 1 ? all[0] : null
}

const promptScrollerFor = (el) => {
  let node = el.parentElement
  let hops = 0
  while (node && hops < PROMPT_MAX_ANCHOR_HOPS) {
    const overflow = window.getComputedStyle(node).overflowY
    const scrolls = overflow === 'auto' || overflow === 'scroll' || overflow === 'overlay'
    if (scrolls && node.scrollHeight > node.clientHeight + 1) return node
    node = node.parentElement
    hops += 1
  }
  const doc = document.scrollingElement
  if (doc && doc.scrollHeight > doc.clientHeight + 1) return doc
  return null
}

const promptRevealBlock = (block) => {
  if (!block) return
  if (block.getAttribute('data-dsh-sam-prompt-state') !== PROMPT_MODE_RENDERED) return
  const scroller = promptScrollerFor(block)
  if (!scroller) return
  const box = block.getBoundingClientRect()
  if (!box.width && !box.height) return
  const frame = scroller.getBoundingClientRect()
  if (box.top >= frame.top && box.top <= frame.bottom) return
  scroller.scrollTop += box.top - frame.top
}

const promptActivateTrigger = (key, node, tr) => {
  promptSetMode(key, PROMPT_MODE_RENDERED, tr)
  promptRevealBlock(node ? node.querySelector('[data-dsh-sam-prompt-block]') : null)
}

const promptTriggerPress = new Map()

const promptChromeNode = (el) => el.matches(PROMPT_CHROME_SELECTOR) || promptIsOurs(el)

const promptTextClipped = (text) => PROMPT_CLIPPED_MARK.test(text)

const promptCollapsedCard = (node) => Boolean(node.querySelector(PROMPT_CARD_COLLAPSED_SELECTOR))

const promptTextOf = (el) => {
  let out = ''
  const walk = (node) => {
    if (node.nodeType === 3) {
      out += node.nodeValue || ''
      return
    }
    if (!(node instanceof Element)) return
    if (promptChromeNode(node)) return
    for (const child of Array.from(node.childNodes)) walk(child)
  }
  walk(el)
  return out
}

const promptLongestLeafNode = (root) => {
  let best = null
  let bestLength = 0
  const visit = (node) => {
    if (!(node instanceof Element)) return
    if (promptChromeNode(node)) return
    let branch = false
    for (const child of Array.from(node.children)) {
      if (!promptChromeNode(child)) branch = true
    }
    if (!branch) {
      const length = promptTextOf(node).trim().length
      if (length > bestLength) {
        bestLength = length
        best = node
      }
      return
    }
    for (const child of Array.from(node.children)) visit(child)
  }
  for (const child of Array.from(root.children)) visit(child)
  return best
}

const promptCommonAncestor = (els) => {
  let region = els.length ? els[0].parentElement : null
  while (region) {
    let covers = true
    for (const el of els) {
      if (el !== region && !region.contains(el)) {
        covers = false
        break
      }
    }
    if (covers) return region
    region = region.parentElement
  }
  return null
}

const promptOfficialText = (node) => {
  const marked = []
  for (const el of Array.from(node.querySelectorAll(PROMPT_BODY_SELECTOR))) {
    if (promptIsOurs(el)) continue
    if ((el.textContent || '').trim()) marked.push(el)
  }
  if (marked.length) {
    const region = promptCommonAncestor(marked)
    if (region && region !== node) {
      const merged = promptTextOf(region)
      if (merged.trim()) return merged
    }
    const parts = []
    for (const el of marked) {
      const part = promptTextOf(el)
      if (part.trim()) parts.push(part)
    }
    return parts.join('\n\n')
  }
  const leaf = promptLongestLeafNode(node)
  if (leaf) {
    const parent = leaf.parentElement
    if (parent && parent !== node && !promptChromeNode(parent)) {
      const outer = promptTextOf(parent)
      if (outer.trim().length >= promptTextOf(leaf).trim().length) return outer
    }
    return promptTextOf(leaf)
  }
  return promptTextOf(node)
}

const promptIsOurs = (el) => el.hasAttribute(PROMPT_BLOCK_ATTR) || el.hasAttribute(PROMPT_TRIGGER_ATTR)

const promptButtonLabel = (button) => String(button.getAttribute('aria-label') || '') + ' ' + String(button.getAttribute('title') || '')

const promptCopyButton = (node) => {
  const buttons = Array.from(node.querySelectorAll('button')).filter(button => !promptIsOurs(button))
  for (const button of buttons) {
    if (PROMPT_COPY_TEXT.test(promptButtonLabel(button))) return button
  }
  return null
}

const promptActionAnchor = (node) => {
  const copy = promptCopyButton(node)
  if (copy) return copy
  const row = node.querySelector(PROMPT_ROW_SELECTOR)
  if (!row) return null
  const buttons = Array.from(row.querySelectorAll('button')).filter(button => !promptIsOurs(button))
  return buttons.length ? buttons[buttons.length - 1] : row
}

const promptApplyTrigger = (trigger, tr) => {
  const key = trigger.getAttribute('data-dsh-sam-prompt-key') || ''
  const state = promptModeOf(key)
  trigger.setAttribute('data-dsh-sam-prompt-state', state)
  trigger.classList.toggle(PROMPT_TRIGGER_ON_CLASS, state === PROMPT_MODE_RAW)
  const label = tr('prompt.previewAria')
  if (trigger.textContent !== tr('prompt.preview')) trigger.textContent = tr('prompt.preview')
  if (trigger.getAttribute('aria-label') !== label) trigger.setAttribute('aria-label', label)
  if (trigger.getAttribute('title') !== label) trigger.setAttribute('title', label)
}

const promptRowChild = (node, el) => {
  const row = node.querySelector(PROMPT_ROW_SELECTOR)
  if (!row) return null
  let current = el
  while (current && current.parentElement && current.parentElement !== row) current = current.parentElement
  if (!current || current.parentElement !== row) return null
  return current
}

const promptTriggerFor = (key, node, tr) => {
  const trigger = document.createElement('button')
  trigger.type = 'button'
  trigger.className = PROMPT_TRIGGER_CLASS
  trigger.setAttribute(PROMPT_TRIGGER_ATTR, '')
  trigger.setAttribute('data-dsh-sam-prompt-key', key)
  promptApplyTrigger(trigger, tr)
  trigger.addEventListener('mousedown', event => event.stopPropagation())
  trigger.addEventListener('pointerdown', event => {
    promptTriggerPress.set(key, Date.now())
    promptActivateTrigger(key, node, tr)
  })
  trigger.addEventListener('click', event => {
    event.preventDefault()
    event.stopPropagation()
    if (Date.now() - (promptTriggerPress.get(key) || 0) < PROMPT_PRESS_GUARD_MS) return
    promptActivateTrigger(key, node, tr)
  })
  const anchor = promptActionAnchor(node)
  const rowChild = anchor ? promptRowChild(node, anchor) : null
  if (rowChild) rowChild.after(trigger)
  else if (anchor && anchor.tagName === 'BUTTON') anchor.after(trigger)
  else if (anchor) anchor.appendChild(trigger)
  else {
    const official = node.querySelector(PROMPT_OFFICIAL_SELECTOR)
    if (official) official.appendChild(trigger)
    else node.appendChild(trigger)
  }
  return trigger
}

const promptBlockFor = (spec) => {
  const tr = spec.tr
  const wrapper = document.createElement('div')
  wrapper.className = 'dsh-sam-prompt'
  wrapper.setAttribute(PROMPT_BLOCK_ATTR, '')
  wrapper.setAttribute('data-dsh-sam-prompt-key', spec.key)
  wrapper.setAttribute('data-dsh-sam-prompt-source', spec.source)
  wrapper.setAttribute('data-dsh-sam-prompt-sig', promptBlockSignature(spec))
  const bar = document.createElement('div')
  bar.className = 'dsh-sam-prompt-bar'
  if (!spec.text) {
    wrapper.setAttribute('data-dsh-sam-prompt-kind', 'notice')
    wrapper.setAttribute('data-dsh-sam-prompt-state', 'notice')
    const note = document.createElement('span')
    note.className = 'dsh-sam-prompt-notice'
    note.textContent = spec.notice || tr('prompt.unavailable')
    wrapper.appendChild(note)
    promptApplyState(wrapper, spec.tr)
    return wrapper
  }
  if (spec.head) {
    const head = document.createElement('div')
    head.className = 'dsh-sam-prompt-head'
    head.textContent = spec.head
    wrapper.appendChild(head)
  }
  wrapper.setAttribute('data-dsh-sam-prompt-kind', 'preview')
  const lines = spec.text.split('\n').length
  const foldable = spec.text.length > PROMPT_FOLD_CHARS || lines > PROMPT_FOLD_LINES
  wrapper.setAttribute('data-dsh-sam-prompt-foldable', foldable ? 'true' : 'false')
  wrapper.setAttribute('data-dsh-sam-prompt-limited', spec.limited ? 'true' : 'false')
  wrapper.setAttribute('data-dsh-sam-prompt-hide-official', spec.textOnly ? 'true' : 'false')
  const raw = document.createElement('button')
  raw.type = 'button'
  raw.className = 'dsh-sam-prompt-tab'
  raw.setAttribute('data-dsh-sam-prompt-mode', PROMPT_MODE_RAW)
  raw.title = tr('prompt.toggleAria')
  raw.textContent = tr('prompt.raw')
  bar.appendChild(raw)
  if (foldable) {
    const fold = document.createElement('button')
    fold.type = 'button'
    fold.className = 'dsh-sam-prompt-fold'
    fold.setAttribute('data-dsh-sam-prompt-fold', '')
    bar.appendChild(fold)
  }
  const body = document.createElement('div')
  body.className = 'dsh-sam-prompt-body'
  body.setAttribute('data-dsh-sam-prompt-body', '')
  const dropped = promptBodyInto(body, spec.text)
  if (dropped > 0) {
    const cut = document.createElement('span')
    cut.className = 'dsh-sam-prompt-cut'
    cut.textContent = tr('prompt.truncated', { shown: String(PROMPT_RENDER_MAX_CHARS), total: String(spec.text.length) })
    wrapper.appendChild(cut)
  }
  if (spec.limited) {
    const clipped = document.createElement('span')
    clipped.className = 'dsh-sam-prompt-cut dsh-sam-prompt-limited'
    clipped.textContent = tr('prompt.limited')
    wrapper.appendChild(clipped)
  }
  wrapper.appendChild(bar)
  wrapper.appendChild(body)
  wrapper.addEventListener('mousedown', event => event.stopPropagation())
  wrapper.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null
    if (!target) return
    const mode = target.closest('[data-dsh-sam-prompt-mode]')
    if (mode) {
      event.preventDefault()
      event.stopPropagation()
      promptSetMode(spec.key, mode.getAttribute('data-dsh-sam-prompt-mode') || PROMPT_MODE_RENDERED, spec.tr)
      promptRevealBlock(wrapper)
      return
    }
    if (target.closest('[data-dsh-sam-prompt-fold]')) {
      event.preventDefault()
      event.stopPropagation()
      promptToggleFold(spec.key, spec.tr)
    }
  })
  promptApplyState(wrapper, spec.tr)
  return wrapper
}

const promptBlockSignature = (spec) => {
  const kind = spec.text ? 'preview' : 'notice'
  const text = spec.text ? promptSampleHash(spec.text) : ''
  return [kind, spec.source, spec.text.length, text, spec.textOnly ? 't' : 'm', spec.limited ? 'c' : '', spec.notice, spec.head, spec.tr('prompt.raw')].join('|')
}

const promptApplyState = (block, tr) => {
  const key = block.getAttribute('data-dsh-sam-prompt-key') || ''
  const state = promptModeOf(key)
  const rendered = state === PROMPT_MODE_RENDERED
  block.setAttribute('data-dsh-sam-prompt-state', state)
  block.classList.toggle(PROMPT_BLOCK_HIDDEN_CLASS, !rendered)
  const body = block.querySelector('[data-dsh-sam-prompt-body]')
  if (body) {
    const foldable = block.getAttribute('data-dsh-sam-prompt-foldable') === 'true'
    const folded = foldable && !promptUnfolded.has(key)
    body.classList.toggle('dsh-sam-prompt-body-hidden', !rendered)
    body.classList.toggle('dsh-sam-prompt-folded', folded)
    const fold = block.querySelector('[data-dsh-sam-prompt-fold]')
    if (fold) fold.textContent = folded ? tr('prompt.expand') : tr('prompt.collapse')
  }
  const tab = block.querySelector('[data-dsh-sam-prompt-mode="' + PROMPT_MODE_RAW + '"]')
  if (tab) tab.textContent = tr('prompt.raw')
  const attachPoint = block.parentElement
  if (!attachPoint) return
  const hide = rendered && block.getAttribute('data-dsh-sam-prompt-hide-official') === 'true'
  for (const child of Array.from(attachPoint.children)) {
    if (child === block || promptIsOurs(child)) continue
    child.classList.toggle(PROMPT_HIDE_CLASS, hide)
  }
  for (const trigger of Array.from(attachPoint.querySelectorAll('[' + PROMPT_TRIGGER_ATTR + ']'))) {
    if (trigger.getAttribute('data-dsh-sam-prompt-key') === key) promptApplyTrigger(trigger, tr)
  }
}

const promptRefreshKey = (key, tr) => {
  const blocks = document.querySelectorAll('[' + PROMPT_BLOCK_ATTR + ']')
  for (const block of Array.from(blocks)) {
    if (block.getAttribute('data-dsh-sam-prompt-key') !== key) continue
    promptApplyState(block, tr)
  }
  const triggers = document.querySelectorAll('[' + PROMPT_TRIGGER_ATTR + ']')
  for (const trigger of Array.from(triggers)) {
    if (trigger.getAttribute('data-dsh-sam-prompt-key') !== key) continue
    promptApplyTrigger(trigger, tr)
  }
}

const promptSetMode = (key, mode, tr) => {
  if (mode !== PROMPT_MODE_RAW && mode !== PROMPT_MODE_RENDERED) return
  promptMode.set(key, mode)
  promptRefreshKey(key, tr)
}

const promptToggleFold = (key, tr) => {
  if (promptUnfolded.has(key)) promptUnfolded.delete(key)
  else promptUnfolded.add(key)
  promptRefreshKey(key, tr)
}

const promptSyncs = new Set()
const promptPreviewRefresh = () => {
  for (const sync of Array.from(promptSyncs)) {
    try {
      sync()
    } catch (error) {
      console.warn('subagent-workspace-ui: unable to refresh the prompt preview', error)
    }
  }
}

const promptPreviewAttach = (anchor, propSessionId, translate) => {
  const blocks = new Map()
  const triggers = new Map()
  const hidden = new Set()
  let container = null
  let feed = null
  let unsubscribe = null
  let disposed = false
  let scheduled = false
  let timer = null

  const detachFeed = () => {
    if (unsubscribe) {
      try {
        unsubscribe()
      } catch (error) {
        console.warn('subagent-workspace-ui: unable to release the event feed subscription', error)
      }
      unsubscribe = null
    }
    feed = null
  }
  const restoreOfficial = () => {
    for (const child of Array.from(hidden)) child.classList.remove(PROMPT_HIDE_CLASS)
    hidden.clear()
  }
  const dropBlocks = () => {
    for (const block of Array.from(blocks.values())) if (block.parentNode) block.parentNode.removeChild(block)
    blocks.clear()
    for (const trigger of Array.from(triggers.values())) if (trigger.parentNode) trigger.parentNode.removeChild(trigger)
    triggers.clear()
  }
  const clearAll = () => {
    dropBlocks()
    restoreOfficial()
  }

  const sync = () => {
    if (disposed) return
    const tr = translate()
    const sessionId = propSessionId || promptStoreCurrent()
    if (!sessionId || !promptIsSubagent(sessionId)) {
      detachFeed()
      clearAll()
      container = null
      return
    }
    const nextContainer = promptContainerFor(anchor, sessionId)
    if (nextContainer !== container) {
      clearAll()
      container = nextContainer
    }
    if (!container) return
    const source = liveBindingFor(sessionId)?.eventSource || null
    if (source !== feed) {
      detachFeed()
      feed = source
      if (source && typeof source.subscribe === 'function') {
        const off = source.subscribe(schedule)
        unsubscribe = typeof off === 'function' ? off : null
      }
    }
    const win = source && typeof source.getSnapshot === 'function' ? source.getSnapshot() || null : null
    const records = promptMessagesFromWindow(win)
    const bySeq = new Map()
    const byId = new Map()
    for (const message of records) {
      if (message.seq !== null && !bySeq.has(message.seq)) bySeq.set(message.seq, message)
      if (message.id && !byId.has(message.id)) byId.set(message.id, message)
    }
    const used = new Set()
    const nodes = Array.from(container.querySelectorAll(PROMPT_NODE_SELECTOR))
    const addressed = new Set()
    const mapped = nodes.map((node, index) => {
      const key = promptNodeKey(node)
      const id = promptIdOfKey(key)
      if (id) {
        addressed.add(index)
        const hit = byId.get(id)
        if (hit && !used.has(hit)) {
          used.add(hit)
          return hit
        }
        return null
      }
      const seq = promptSeqOfKey(key)
      if (seq !== null) {
        const hit = bySeq.get(seq)
        if (hit && !used.has(hit)) {
          used.add(hit)
          return hit
        }
      }
      return null
    })
    const freeNodes = []
    mapped.forEach((hit, index) => {
      if (!hit && !addressed.has(index)) freeNodes.push(index)
    })
    const freeMessages = records.filter(message => !used.has(message))
    if (freeMessages.length && freeNodes.length) {
      const count = Math.min(freeMessages.length, freeNodes.length)
      const nodeStart = freeNodes.length - count
      const messageStart = freeMessages.length - count
      for (let step = 0; step < count; step += 1) mapped[freeNodes[nodeStart + step]] = freeMessages[messageStart + step]
    }
    const paged = Boolean(win && win.hasMore)
    let headPending = paged
    const seen = new Set()
    nodes.forEach((node, index) => {
      const key = promptNodeKey(node) || 'node:' + index
      seen.add(key)
      const message = mapped[index]
      const preview = message ? promptIsPreviewable(message) : false
      if (message && !preview) {
        const existing = blocks.get(key)
        if (existing) {
          if (existing.parentNode) existing.parentNode.removeChild(existing)
          blocks.delete(key)
        }
        return
      }
      let text = ''
      let sourceKind = 'events'
      let textOnly = true
      let limited = false
      let notice = ''
      if (message) {
        text = message.text
        textOnly = message.textOnly && !promptNodeIsCard(node)
      } else {
        const dom = promptOfficialText(node)
        if (dom.trim()) {
          text = dom
          sourceKind = 'dom'
          limited = promptTextClipped(text)
          textOnly = !node.querySelector('img') && !promptNodeIsCard(node)
        } else if (promptCollapsedCard(node)) {
          notice = tr('prompt.expandCard')
        } else {
          notice = paged ? tr('prompt.notLoaded') : tr('prompt.unavailable')
        }
      }
      const head = text && headPending ? tr('prompt.notLoaded') : ''
      if (text) headPending = false
      const spec = { key, tr, text, source: sourceKind, textOnly, limited, notice, head }
      const signature = promptBlockSignature(spec)
      const trigger = triggers.get(key)
      if (trigger && trigger.isConnected) promptApplyTrigger(trigger, tr)
      else triggers.set(key, promptTriggerFor(key, node, tr))
      const existing = blocks.get(key)
      if (existing && existing.parentElement === node && existing.getAttribute('data-dsh-sam-prompt-sig') === signature) {
        promptApplyState(existing, tr)
        return
      }
      if (existing) {
        if (existing.parentNode) existing.parentNode.removeChild(existing)
        blocks.delete(key)
      }
      const block = promptBlockFor(spec)
      node.appendChild(block)
      blocks.set(key, block)
    })
    for (const key of Array.from(blocks.keys())) {
      if (seen.has(key)) continue
      const block = blocks.get(key)
      if (block && block.parentNode) block.parentNode.removeChild(block)
      blocks.delete(key)
    }
    for (const key of Array.from(triggers.keys())) {
      if (seen.has(key)) continue
      const trigger = triggers.get(key)
      if (trigger && trigger.parentNode) trigger.parentNode.removeChild(trigger)
      triggers.delete(key)
    }
    for (const block of Array.from(blocks.values())) promptApplyState(block, tr)
    const claimed = new Set()
    for (const block of Array.from(blocks.values())) {
      if (block.getAttribute('data-dsh-sam-prompt-state') !== PROMPT_MODE_RENDERED) continue
      if (block.getAttribute('data-dsh-sam-prompt-hide-official') !== 'true') continue
      const owner = block.parentElement
      if (!owner) continue
      for (const child of Array.from(owner.children)) {
        if (child === block || promptIsOurs(child)) continue
        claimed.add(child)
      }
    }
    for (const child of Array.from(hidden)) {
      if (claimed.has(child)) continue
      child.classList.remove(PROMPT_HIDE_CLASS)
      hidden.delete(child)
    }
    for (const child of Array.from(claimed)) hidden.add(child)
  }

  const run = () => {
    try {
      sync()
    } catch (error) {
      console.warn('subagent-workspace-ui: prompt preview sync failed', error)
    }
  }

  function schedule() {
    if (disposed || scheduled) return
    scheduled = true
    timer = setTimeout(() => {
      scheduled = false
      timer = null
      run()
    }, PROMPT_SYNC_DELAY)
  }

  promptSyncs.add(run)
  const observer = new MutationObserver(schedule)
  observer.observe(document.body, { childList: true, subtree: true })
  run()
  return () => {
    disposed = true
    promptSyncs.delete(run)
    observer.disconnect()
    detachFeed()
    if (timer) clearTimeout(timer)
    clearAll()
  }
}

function PromptPreview({ t: tr, sessionId }) {
  const hostRef = React.useRef(null)
  const trRef = React.useRef(tr)
  trRef.current = tr
  React.useEffect(() => {
    const host = hostRef.current
    if (!host) return
    return promptPreviewAttach(host, sessionId || '', () => trRef.current)
  }, [sessionId])
  React.useEffect(() => {
    promptPreviewRefresh()
  }, [tr])
  return jsx('span', { ref: hostRef, className: 'dsh-sam-prompt-host', 'aria-hidden': 'true' })
}

const uiWorkspaceOf=ctx=>{try{const ws=ctx.get?.('uiWorkspace');return typeof ws?.openSession==='function'?ws:null}catch{return null}}
const serviceOf=(ctx,name)=>{try{const value=ctx.get?.(name);return value??null}catch(error){console.warn('subagent-workspace-ui: service probe failed for',name,error);return null}}
const LineageShadow=({displayTitle,lineageSessionId,useSessions,openTitle})=>{
  const isSubagent=typeof useSessions==='function'?useSessions(s=>s?.byId?.[lineageSessionId]?.origin==='subagent'):false
  if(!isSubagent||!displayTitle)return null
  const open=typeof openTitle==='function'?openTitle:null
  return jsx('button',{type:'button',className:open?'dsh-sam-lineage-title':'dsh-sam-lineage-title dsh-sam-lineage-current',disabled:!open,title:displayTitle,onClick:open||undefined,children:displayTitle})
}
const CatalogShadow=()=>null
const registerShadow=(ctx,slot,options,component)=>ctx.slots.inject(slot,()=>{
  try{return ctx.slots.register(options,component)}
  catch(error){console.warn('subagent-workspace-ui: unable to shadow',options.id??slot,error);return()=>{}}
})
const SUBAGENT_CHAT_PREFIX='dsh-resource://subagentchat/session/'
const subagentChatAddressOf=address=>`${SUBAGENT_CHAT_PREFIX}${encodeURIComponent(address.childSessionId)}?${new URLSearchParams({parent:address.parentSessionId,mode:address.mode})}`
function apply(ctx){
  sessionsRt=ctx.sessions
  ctx.effect(()=>ctx.locale.register(NS,{zh,en}),'subagent-workspace-ui: dictionaries')
  ctx.effect(()=>()=>retainReleaseAll(),'subagent-workspace-ui: retained live bindings')
  const fireAndForget=pending=>{if(pending&&typeof pending.catch==='function')pending.catch(error=>console.warn('subagent-workspace-ui: unable to refresh session projections',error))},
    refreshCatalog=p=>{if(typeof ctx.sessions?.refreshProjections==='function'){fireAndForget(ctx.sessions.refreshProjections(p));return}if(typeof ctx.sessions?.refreshSubagents==='function')fireAndForget(ctx.sessions.refreshSubagents(p))}
  const actions={openChild:a=>{if(typeof ctx.sessions?.openSubagent==='function'){ctx.sessions.openSubagent(a);return true}const ws=uiWorkspaceOf(ctx);if(ws){ws.openSession(a);return true}if(a?.childSessionId)return actions.openSession(a.childSessionId);return false},openSession:id=>{if(typeof ctx.sessions?.open==='function'){ctx.sessions.open(id);return true}const ws=uiWorkspaceOf(ctx);if(ws){ws.openSession(id);return true}return false},refresh:refreshCatalog,setCatalogOpen:(p,o)=>{if(typeof ctx.sessions?.setSubagentCatalogOpen==='function')ctx.sessions.setSubagentCatalogOpen(p,o)}}
  const sidebarServices=()=>{const sidebarRight=serviceOf(ctx,'sidebarRight'),tabs=serviceOf(ctx,'sidebarRightTabs'),sessions=ctx.sessions;return typeof sidebarRight?.openResource==='function'&&typeof tabs?.candidates==='function'&&typeof sessions?.subagentAddress==='function'?{sidebarRight,tabs,sessions}:null},
    asideAddressOf=row=>{
      const services=sidebarServices()
      if(!services)return undefined
      try{
        const address=services.sessions.subagentAddress(row.id)
        if(!address||!address.parentSessionId||!address.childSessionId||!address.mode)return null
        const value=subagentChatAddressOf(address)
        if(services.tabs.candidates(value).length===0)return null
        return value
      }catch(error){console.warn('subagent-workspace-ui: unable to resolve a sidebar address',error);return null}
    },
    openAside=address=>{
      const services=sidebarServices()
      if(!services)return false
      try{services.sidebarRight.openResource(address,{preferNewPane:true});return true}catch(error){console.warn('subagent-workspace-ui: unable to open the sidebar resource',address,error);return false}
    },
    face=()=>({...actions,asideAddressOf,openAside})
  ctx.slots.inject('conversation.session.header.actions',()=>ctx.slots.register({name:'conversation.session.header.actions',id:'subagent-workspace-manager',order:100,locale:NS,inject:face},Manager))
  ctx.slots.inject('conversation.session.header.actions',()=>ctx.slots.register({name:'conversation.session.header.actions',id:'subagent-prompt-preview',order:101,locale:NS},PromptPreview))
  registerShadow(ctx,'conversation.session.header.actions',{name:'conversation.session.header.actions',id:'subagent-catalog',priority:-1},CatalogShadow)
  registerShadow(ctx,'conversation.session.header.lineage',{name:'conversation.session.header.lineage',priority:-1},LineageShadow)
}
    return {inject:['sessions','slots','locale'],apply}
  }
})
