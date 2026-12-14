# dsh 0.2.3-alpha.3 → 0.3.0-rc.2 宿主面差异核对（面向 dsh-subagent-workspace-ui）

收集时间：2026-12-14
基线：`@deepseek-ai/*@0.2.3-alpha.3`（本机当前宿主），解包于 `tmp/hostdiff/pkg233/<pkg>`
对照：`@deepseek-ai/*@0.3.0-rc.2`（本次锁定版本），解包于 `tmp/hostdiff/pkg-r02/<pkg>`
（两者都是 npm tarball 解包：源码树 `src/`、构建产物 `lib/`、前端 `dsh-web-frontend/dist/`；`tmp/` 已 gitignore。
抓包/解包命令见 §5。0.3.0-rc.1 与 0.2.3-alpha.4 未被取证。）

方法：① 逐包 `diff -r` 比较 `src/` 与 `lib/`；② 关键面按文件 `cmp`/sha256 字节比对；③ 构建产物与前端 dist 按哈希与关键串比对；
④ 真机行为在 `proof/g-041/live-verification.md` 单独记录，本文只收静态证据。

**结论（TL;DR）：0.3.0-rc.2 上本插件「零改动可用」，不存在必需适配项。**
本插件实际读取/调用的宿主面（`sessions` retain/binding/subagentAddress、五个投影、
两条 header slot 声明与选举语义、Session 面板 section 槽、sidebarRight `openResource`/`candidates`、
主题 `--dsw-*` token、聊天 DOM 锚点、`__ModuleLoader__` 壳、授权面、workspace 导航）在 rc.2 全部保持；
rc.2 的实质变化是 **React 从壳内种子改由 `dsh-client-ui-react`（immediately 行）提供**、
**Session 面板新增 activity API（旧 section 槽保留）**、**sidebarRight 新增全屏控制**、
**drawer 打开态 `transform` 由 `translateX(0)` 改为 `none`**，以及若干加性字段/内部重构，均与本插件正交。

| # | 宿主面 | 结论 | 对插件 | 证据 |
|---|--------|------|-----------|------|
| 1 | `sessions` 契约：`retain` / `binding` / `subagentAddress` / `refreshProjections` | 未变（逐字节） | 无 | `dsh-api-session-controller/src/client/contract/sessions.ts` sha256 相同；`:76,:117,:189` |
| 2 | `subagentCatalog` / `subagent` 身份投影 | 未变（逐字节） | 无 | `dsh-subagent/src/catalog.ts` sha256 相同；`projection.ts:181,192`（`subagent` stateVersion 2） |
| 3 | `subagentTiming` 投影 | **加性变化** | 无（读法兼容） | `projection.ts:67,114-116`、`projection-types.ts:58-68` 新增可选 `lastTurnEndedAt`；stateVersion 仍 3 |
| 4 | `sessionStats` / `tokenUsage` / `modelSelection` 投影 | 未变（逐字节） | 无 | `dsh-session-stats/src/projection.ts` 整包 src 同哈希；`dsh-token-meter/src/usage-projection.ts` 同哈希；`dsh-agent/src/model-selection.ts` 同哈希 |
| 5 | 两条 header slot 声明与 slots 核心 | 未变（声明位置/kind/scope 不变；slots 整包同哈希） | 两个 shadow 语义不变 | `dsh-client-ui-conversation/src/client/contract/slots.ts:248-260`、`apply.ts:458-459`；`dsh-client-ui-slots/src` 同哈希 |
| 6 | stock `ui-subagent` 的 header 注册 | 未变（仍只注册 lineage，无 actions；无 priority） | lineage shadow（-1）继续赢；actions 仍无竞争 | `dsh-client-ui-subagent/src/client/index.ts:166-173`（rc.2）/`:92-97`（alpha.3），两版都无 `priority` 与 actions 注册 |
| 7 | Session 面板 section 槽 | **变化**：旧 section 槽仍声明；stock 与 agent-team 改注册到新 `sessionPanelActivities`；`panel.indicator` 槽被移除 | 无（本插件不注册该槽） | `dsh-client-ui-session-panel/src/client/slots.ts:78`（section 仍在）、rc.2 不再有 `panel.indicator`（alpha.3 `:44`）；`ui-subagent/src/client/index.ts:60-166`；`ui-agent-team/src/client/mount.ts:72-112` |
| 8 | sidebarRight `openResource` / `candidates` / `subagentchat` 地址 | 未变（仅新增全屏方法） | `◫` 逻辑不变（真机复验） | `sidebar-right/src/client/tab-registry.ts` 同哈希；`service.ts:288-300,648-670` 仅新增 `isFullscreen/enterFullscreen/exitFullscreen`；`openResource` 选项含 `preferNewPane` 未变 |
| 9 | 用到的 `--dsw-*` token | 未变（主题 CSS 同哈希） | 插件 22 个 token：20 个有定义，2 个两版都缺（既有降级） | `dsh-client-ui-theme/src/styles/design-platform.css` sha256 相同；两版 `--dsw-*` 唯一名数均 457（`design-platform.css` 单文件 240） |
| 10 | `AppFrame.module.css` 抽屉 transform | **变化**：打开态 `translateX(0)` → `none` | 有利：固定层不再被抽屉列当包含块；popover 方案仍有效（真机几何复验） | `dsh-client-ui-layout/src/client/AppFrame.module.css:314-327`（注释 + `transform: none`）；折叠态 `translateX(-100%)` 仍在 `:333` |
| 11 | 聊天 DOM 锚点 | 未变（关键串及出现次数一致） | 提示词预览选择器仍命中 | `data-chat-node-key` `ChatNodeSeat.tsx:169`；`data-turn-trigger` `TurnTriggerNodeView.tsx:44`；`data-context-text` `ContextBody.tsx:150`；`data-clock` `MessageIconActions.tsx:58`；`[data-conversation-scroll]`/`[data-conversation-content]`/`[data-conversation-session]` `ConversationContent.tsx:219-228` |
| 12 | `__ModuleLoader__` 壳 / `load({id,factory})` | 未变（壳到尾 724 行 sha256 相同） | bundle 加载不变 | `dsh-client-modules/src/index.ts:624` 起至文件尾，sha256 `24c6ea8f…`（两版相同） |
| 13 | React 平台种子 | **变化**（跨 minor 最大变化） | 无（`require('react')` 仍由模块表回答；真机 0 error） | `dsh-client-web/src/seed.ts:30-35` 只剩 cordis/zod/client-store；`platform.ts:13-25` 仍列 11 个名字；`dsh-web-app/cordis.patch.yml:310-312` 新增 `ui-react` 行；`dsh-client-ui-react/lib/client.js` 首行 `provides:{react,react/jsx-runtime,react-dom,react-dom/client,@tanstack/react-virtual}` |
| 14 | 宿主授权面（HostConnectionService / ConnectionAuthentication） | 未变（类与 `admit` 均在；改动为加性） | 插件路由注册与 `admit` 门禁不变（真机 PLUGIN loaded） | `dsh-client-connection/src/authentication.ts`、`rpc-host.ts` 同哈希；`rpc.ts:225-229` 的 `admit` 声明两版相同；新增仅为 `rpc.ts` GET/HEAD 注释与 `http-bridge.ts` 无 body 分支、`followsBrowserNetwork`；`dsh-host-webserver/src` 同哈希 |
| 15 | workspace 导航 `uiWorkspace.openSession` | 未变（新增加性方法） | openChild 回退面不变（真机导航复验） | `dsh-client-ui-workspace/src/client/navigation.ts:47` 接口、`:309` 实现；新增 `archiveAllSessions`（`:116-124,424-430`） |
| 16 | `dsh.client` 清单 / bundle patch 机制 | 未变（新增可选 `provides`） | 本插件 `inject/platform` 照旧 | `dsh-package-manifest/src/client-module.ts` 仅新增可选 `provides` 字段；真机插件 bundle 与路由均加载 |
| 17 | 前端壳 dist | **变化**：shell JS 709,548 → 459,556 B；CSS 同哈希 | 无（壳变小是 React 移出所致） | `dsh-web-frontend/dist/index.html` 仅 script 文件名变化；`assets/index-B-Ft6Qw2.css` 两版相同；`assets/index-BeE8uOOg.js` → `index-DhwETCdw.js`，`react/jsx-runtime` 出现次数 2 → 0 |
| 19 | 包清单 | 变：rc.2 比 alpha.3 多 2 个包 | 无 | 新增 `dsh-client-ui-react`（前端 React 供应，见 #13）与 `dsh-root`（docs/meta，仅打包元数据，不在插件调用面，未逐文件核对） |
| 18 | 内部重构（不构成插件面） | 变 | 无 | `dsh-session` 拆出 `session.ts`/`store.ts`、移除 `preparation.ts` 等；`dsh-session-reference` 把 URI 编码拆到 `grammar.ts`（scheme/编码未变）；`dsh-token-meter` 改从 `dsh-session-store` 取 `canonicalHeader`；`dsh-api-session-controller` 内部 removed/blank 处理与 attachment 解码 |

---

## 1. 未变（字节相同或结构相同）

### 1.1 sessions：retain / binding / subagentAddress
- `dsh-api-session-controller/src/client/contract/sessions.ts` 两版 sha256 相同（`73548703c7a65b06…`）。
- 关键声明位置一致：`retain(target, options)` `:76`、`subagentAddress(id)` `:117`、`binding(id)` `:189`；
  `SessionRetainOptions`（`connection`/`facets`/`signal`）与 `SessionReference` 接口未变。
- 实现侧 `client/sessions/manager.ts` 的差异只在 `handleRemoved(true/false)` 与列表刷新时的 `handleBlank` 顺序
  （`manager.ts:431,655,695`），`retain`/`binding` 的取得与释放路径未被触碰。
- `client/contract/snapshot.ts` 仅给 `removed` 补注释（`:77`），`byId`/`projectionsBySession` 形状未变。

### 1.2 五个投影
- `dsh-subagent/src/catalog.ts` 两版 sha256 相同（`66cc05b048fa275b…`），`subagentCatalog` 仍 `stateVersion: 6`（`:131,138`）。
- `dsh-subagent/src/projection.ts` 的 `subagent` 身份投影仍 `stateVersion: 2`（`:181,192`）。
- `dsh-session-stats/src` 整包 src 同哈希：`sessionStats` 仍 `summary: false`（`projection.ts:205`）。
- `dsh-token-meter/src/usage-projection.ts` 同哈希：`tokenUsage` 仍 `stateVersion: 2`（`:112-113`）；
  （改动的 `breakdown-projection.ts`/`measurement-projection.ts` 是 `contextBreakdown`/`tokenMeasurement`，本插件不读。）
- `dsh-agent/src/model-selection.ts` 同哈希（`stateVersion: 3`，`:73-75`），`next ?? lastUsed` 读法不变。

### 1.3 header slot 与 slots 核心
- `conversation.session.header.lineage` 仍 `single/session`、`actions` 仍 `list/session`
  （`contract/slots.ts:248-260`）；装配声明两版同哈希（`apply.ts:458-459`）。
- `dsh-client-ui-slots/src` 整包同哈希（`9a272d8a7a24fb3e…`）：同 cell + 同 priority 抛错、按 priority 升序选举、
  `entriesOfSlot` 的语义未变 ⇒ 本插件 lineage shadow（`priority: -1`）仍胜 stock 的默认 0。
- stock `ui-subagent` 两版都只注册 `conversation.session.header.lineage`（无 `priority`），
  **不注册** `conversation.session.header.actions`（rc.2 `src/client/index.ts:166-173`；alpha.3 `:92-97`）。

### 1.4 sidebarRight 与 `subagentchat`
- `sidebar-right/src/client/tab-registry.ts` 同哈希：`candidates(address)` 选择逻辑与 `openResource` 解析不变。
- `openResource` 选项（含 `preferNewPane`）在 `service.ts:160,525,540` 仍在；rc.2 只把全屏开关拆成
  `isFullscreen/enterFullscreen/exitFullscreen`（`:288-300,648-670`），与 `openResource` 正交。

### 1.5 主题 token、布局、聊天锚点
- `dsh-client-ui-theme/src/styles/design-platform.css` 同哈希（`df38e571f894c0af…`）；两版 `--dsw-*` 名集均为 **457** 个（口径：`dsh-client-ui-theme/src` 全目录去重；`design-platform.css` 单文件 240 个）。
  插件用 22 个：20 个有定义；`--dsw-alias-interactive-label-brand`、`--dsw-alias-state-warning-primary`
  两版都未定义（既有 fallback，非回归）。
- 聊天锚点按关键串计数两版完全一致：`data-chat-flow-kind` 43、`data-chat-node-key` 1、`data-turn-trigger` 1、
  `data-context-text` 1、`data-clock` 2、`data-conversation-scroll` 16、`data-conversation-content` 3、
  `data-conversation-session` 2、`data-slot` 36。位置见总表 #11。
- `dsh-client-connection/src/authentication.ts`、`rpc-host.ts` 与 `dsh-host-webserver/src` 同哈希；
  `HostConnectionService.admit(request)` 声明仍在 `rpc.ts:225-229`。

### 1.6 加载壳
- 从 `window.__ModuleLoader__={` 到 `dsh-client-modules/src/index.ts` 文件尾，两版 724 行逐字节相同
  （sha256 `24c6ea8fc2fd3a4e7ed77d3d8b6fb2d5e2bdff2cc72abf65677dd1b2289b0fb2`）；
  `mode:"queue"` 的 `load({id, factory})` 注册协议未变。

---

## 2. 变（含对本插件的影响判断）

### 2.1 React 种子移出壳：新增 `immediately` 行 `dsh-client-ui-react`（仓内最大变化）
- alpha.3 的 `dsh-client-web/src/seed.ts:5-9,27-42` 直接 seed `react`、`react/jsx-runtime`、`react-dom`、
  `react-dom/client`、`@tanstack/react-virtual` 等 8 项。
- rc.2 的 `seed.ts:30-35` 只 seed `cordis`、`zod`、`@deepseek-ai/dsh-client-store` 三项；
  `platform.ts:13-25` 的 `PLATFORM_MODULES` 名字列表仍是 11 项（用于 external 声明）；
  `dsh-web-app/cordis.patch.yml:310-312` 新增 `id: ui-react` 行；`dsh-client-ui-react/package.json` 的
  `dsh.client = {platform:'web', immediately:true}`；其 `lib/client.js` 首行以
  `provides:{"react":…,"react/jsx-runtime":…,"react-dom":…,"react-dom/client":…,"@tanstack/react-virtual":…}` 注册。
- `dsh-package-manifest/src/client-module.ts` 新增可选 `provides` 字段（只有 `immediately` 行可携带）。
- **对本插件：无影响。** 插件 bundle 只 `require('react')` 与 `react/jsx-runtime`；两者由模块表的
  `provides` 回答，且 `immediately` 行先于普通 bundle 注册。真机证据：rc.2 隔离实例插件样式注入成功、
  chip/面板可用、console error/warn 0（见 live-verification）。
- **适配结论：不引入任何探测或版本判断。** 若未来宿主把 React 供应再挪走，失败面是 `require` 抛错，
  属于整个 bundle 加载失败，插件层无可降级点；当前有真机证据，无需防御性代码。

### 2.2 Session 面板：新增 activity API，旧 section 槽保留、indicator 槽移除
- rc.2 `dsh-client-ui-session-panel/src/client/slots.ts` 新增
  `conversation.session.panel.activity.icon/item.status/item.details/item.content/item.actions` 五个 keyed 槽（`:15-77`），
  并保留 `conversation.session.panel.section`（`:78`）；**删除了** `conversation.session.panel.indicator`
  （alpha.3 `:44`）。
- stock `ui-subagent` 从「注册 section + section.actions + indicator」（alpha.3 `index.ts:100-124`）
  改为「注册 `sessionPanelActivities` activity（order 200）+ activity.icon + activity.item.actions」
  （rc.2 `index.ts:60-166`）；`dsh-client-ui-agent-team` 同样从 section 迁到 activity（`mount.ts:72-112`）。
- **对本插件：无影响。** 本插件不注册 `conversation.session.panel.*` 任何槽，只依赖 stock 插件的
  header lineage 与 `subagentchat` 右侧栏 tab；后者未变（§1.4）。真机上宿主面板的「子智能体 10」照常显示。

### 2.3 sidebarRight：新增全屏控制器方法
- `service.ts` 新增 `isFullscreen()`/`enterFullscreen()`/`exitFullscreen()`（`:288-300` 接口、`:648-670` 实现），
  `toggleFullscreen` 改为调用它们（`:804-808`）；`openResource`/`openResourceIn`/`candidates` 未改。
- **对本插件：无影响**；`◫` 的「重建地址 → `candidates` 校验 → `openResource(...,{preferNewPane:true})`」流程
  在 rc.2 真机复验通过。

### 2.4 AppFrame 抽屉打开态 `transform: none`
- rc.2 `dsh-client-ui-layout/src/client/AppFrame.module.css:314-327`：打开抽屉时 `.sidebarCol` 由
  `transform: translateX(0)` 改为 `transform: none`，注释明确「任何非 none 值（即使 identity translate）
  都会成为 fixed 后代的包含块」；折叠态 `translateX(-100%)` 仍在 `:333`。
- **对本插件：有利，不构成必需适配。** g-028/g-029 的 popover/top-layer 方案仍保留且仍正确：
  rc.2 真机 720×900 / 600×800 下 backdrop 仍在 top layer、`:popover-open=true`、rect 覆盖视口（见 live-verification）。

### 2.5 `subagentTiming` 新增可选 `lastTurnEndedAt`（stateVersion 仍 3）
- `dsh-subagent/src/projection.ts:25-52,96-116` 与 `projection-types.ts:58-68`：新增可选的
  `lastTurnEndedAt`，`lastTurnCompleted` 仍在；注释明确「Keep stateVersion 3」。
- **对本插件：无影响。** `terminalOf` 只读 `lastTurnCompleted` + `active`；rc.2 真机面板仍显示
  「异常结束」等终态点（见 live-verification 的 dot title）。

### 2.6 `dsh-session` / `dsh-session-reference` / `dsh-token-meter` 内部重构
- `dsh-session` 新增 `session.ts`、`store.ts`，删除 `preparation.ts`、`request-header.ts`、`tool-history.ts`，
  `types.ts`/`validation.ts`/`surface.ts` 有改动；`dsh-session-store` 成为新的共享包。
- `dsh-session-reference` 把 URI 编码/mention 格式化搬到 `grammar.ts`；`SESSION_REFERENCE_SCHEME` 与
  base64url(JSON) 编码语义未变（旧 `Buffer.toString('base64url')` → 新 `TextEncoder` + 显式 base64url 替换，
  输出等价），并移除了对
  `sessionProjectionCache` 的标签依赖。
- `dsh-token-meter` 改为从 `dsh-session-store` 取 `canonicalHeader`/`headerEquals`。
- **对本插件：无影响。** 插件不 import 这些宿主包；sessions 契约与 `subagentAddress` 由 §1.1 证明未变。

### 2.7 授权面：加性变化
- `dsh-client-connection`：`rpc.ts` 仅补 GET/HEAD 无 body 的注释；`http-bridge.ts:57-110` 对 GET/HEAD
  不再走 streaming body；`client/connection.ts` 新增 `followsBrowserNetwork`；`client/index.ts` 用它决定
  是否监听浏览器网络。`authentication.ts`/`rpc-host.ts`/`peer.ts` 未变。
- `dsh-host-authentication-token` 新增 `login-management.ts`/`login-peers.ts`/`login-store.ts`，
  `browser-auth.ts`/`index.ts` 改动为登录管理；cookie/`admit` 形态仍由 `connection.admit` 承担。
- **对本插件：无影响。** 插件 host 入口只依赖 `connection.fetch.register` 与 `connection.admit`；
  rc.2 真机启动日志出现 `host plugin loaded` 与 `external-agent and delete routes served on connection`，
  页面会话列表（受 `admit` 保护）返回 200，说明门禁链路可用；`test/auth.test.mjs` 在当前 alpha.3 上仍 exit 0。

### 2.8 前端壳
- `dsh-web-frontend/dist/index.html` 只换了入口 JS 文件名（`index-BeE8uOOg.js` → `index-DhwETCdw.js`）；
  CSS 同哈希；shell JS 从 709,548 B 降到 459,556 B，`react/jsx-runtime` 出现次数 2 → 0（React 已移出壳）。
- **对本插件：无影响**；插件 bundle 仍由宿主 `/plugins/…` 提供并正常执行（真机 0 error）。

### 2.9 workspace / 其它加性变化（记录，不构成影响）
- `dsh-client-ui-workspace`：`WorkspacePicker`/`RenameSession`/`ArchiveSession`/toast/rows 改动，
  `navigation.ts` 新增 `archiveAllSessions`；`openSession` 签名与实现不变（接口 `:47`、实现 `:309`）。
- `dsh-client-ui-workspace/src/client/contract/slots.ts`/`toast.ts` 为新增槽/能力；插件不使用。
- `dsh-api-workspace-controller` 6 个 src 文件变化（workspace 列表/目录流），插件只用 client `uiWorkspace`。
- `dsh-client-ui-sidebar` 仅 `SidebarRoot.tsx`；`dsh-client-locale` 仅 `LanguageRow.tsx`；`dsh-client-ui-session` src 0 变化。
- `dsh-client-ui-primitives` 自身重构（802 变更行），插件不直接 require（只经宿主组件与 CSS token）。
- Node engines 未变（`^24.22.3 || >=26.13.1`）；宿主 cordis 依赖 `~4.2.0`，实测安装 4.2.0，
  插件 peer `^4.0.1 || >=4.2.0-alpha.1 <5` 仍满足 ⇒ **peer 不动**。

### 2.10 逐包 src 改动量（快速定位，行数含 +/-）

| 包 | 改动行 | 说明 |
|----|-------|------|
| dsh-session | 1630 | 内部拆包（session/store）、类型/校验 |
| dsh-client-ui-session-panel | 1368 | activity API、面板重构 |
| dsh-client-ui-primitives | 802 | 原语重构（插件不使用） |
| dsh-client-ui-subagent | 725 | 面板 activity 化、行操作、拖拽 |
| dsh-session-projection | 693 | 投影内部 |
| dsh-client-ui-conversation | 531 | memo/焦点/View 细节，slot 声明未变 |
| dsh-client-ui-agent-team | 477 | section → activity |
| dsh-agent-loop / dsh-agent | 476 / 81 | 模型循环内部；`model-selection.ts` 同哈希 |
| dsh-client-ui-chat | 445 | 组件/样式；锚点未变 |
| dsh-api-session-controller | 443 | sessions 实现内部；契约同哈希 |
| dsh-client-ui-workspace | 416 | picker/toast/导航加性 |
| dsh-host-authentication-token | 309 | 登录管理新增 |
| dsh-subagent | 276 | provider 重构、timing 加性；catalog 同哈希 |
| dsh-client-ui-layout | 116 | drawer transform=none、全屏/inert |
| dsh-client-ui-sidebar-right | 87 | 全屏控制加性 |
| dsh-client-ui-model-selection | 61 | UI 层（投影在 dsh-agent，未变） |
| dsh-connection / client-web | 36 / 19 | 加性 / seed 变化 |
| client-ui-slots / session-stats / host-webserver | 0 | 逐字节相同 |

---

## 3. 无法判断 / 只能真机确认

1. **`immediately` 行的实际注册时序**：静态只能证明 `ui-react` 是 `immediately` + `provides` 五模块；
   「插件 bundle 执行时 React 一定已在模块表」由真机 console error 0 + UI 渲染作证，未做毫秒级时序打点。
2. **sidebarRight 的实际提供时刻**：rc.2 仍是「插件 apply 之后由宿主行填充」的模型（宿主 `ui-sidebar-right`
   的 inject 链决定），本插件按行/按点击能力探测，正确性不依赖时序；未测「提供时刻」本身。
3. **运行中子代理的增量流式输出**：隔离实例里没有活跃子代理，只验证了 `LiveOutput` 对已结束子会话的
   事件流渲染（自动载入路径）；未观察到运行态增量追加。这是测试数据限制，不是静态面问题。
4. **宿主新增全屏/移动端行为的视觉**：`enterFullscreen` 等未被本插件调用；`◫` 的打开行为已真机验证。
5. **0.3.0-rc.2 其它未被本插件使用的宿主面**（device hub、chat import、directory picker 等）未逐一真机验证，
   它们不在本插件调用面内。

---

## 4. 适配结论

- **无必需适配**：本插件调用的宿主面全部保持（多数逐字节相同）；rc.2 的实质变化均为加性、内部重构或
  「React 供应位置」这种由宿主模块表透明承接的变化。
- **本轮不改 `src/`、不改 peer、不改 `lib/index.js`、不动功能语义/UI**。结论以「rc.2 真机可用 +
  alpha.3 同组回归无差异」双证据为准（见 `live-verification.md`、`test-evidence.md`）。
- 若未来宿主移除/改名任意面，插件现有的 `ctx.get`/`typeof`/`candidates()` 能力探测会降级，
  不按版本号判断（AGENTS.md 硬约定）。

---

## 5. 复核命令

```bash
cd /home/miuzel/workspace/personal/dsh-subagent-ui
mkdir -p tmp/hostdiff && cd tmp/hostdiff

# 1) 抓包（alpha.3 已存在 pkg233；rc.2 直接用 npm 公开 tarball URL，避免 npm pack 的顺序元数据请求）
for p in $(cat pkgs-a3.txt); do
  curl -fsS --retry 3 -o "deepseek-ai-${p}-0.3.0-rc.2.tgz" \
    "https://registry.npmjs.org/@deepseek-ai/${p}/-/${p}-0.3.0-rc.2.tgz"
  mkdir -p "pkg-r02/$p" && tar xzf "deepseek-ai-${p}-0.3.0-rc.2.tgz" -C "pkg-r02/$p" --strip-components=1
done

# 2) 逐包差异
diff -rq pkg233/dsh-client-ui-slots/src pkg-r02/dsh-client-ui-slots/src   # 0 行
diff -rq pkg233/dsh-client-ui-slots/lib pkg-r02/dsh-client-ui-slots/lib      # 构建产物，0 行
diff -rq pkg233/dsh-session-stats/lib pkg-r02/dsh-session-stats/lib          # 构建产物，0 行
diff -rq pkg233/dsh-client-modules/lib pkg-r02/dsh-client-modules/lib        # 构建产物，0 行
diff -rq pkg233/dsh-session-stats/src pkg-r02/dsh-session-stats/src       # 0 行
diff -ru pkg233/dsh-api-session-controller/src/client/contract/sessions.ts \
         pkg-r02/dsh-api-session-controller/src/client/contract/sessions.ts   # 无输出

# 3) 关键面字节比对
cmp pkg233/dsh-subagent/src/catalog.ts pkg-r02/dsh-subagent/src/catalog.ts
cmp pkg233/dsh-agent/src/model-selection.ts pkg-r02/dsh-agent/src/model-selection.ts
cmp pkg233/dsh-token-meter/src/usage-projection.ts pkg-r02/dsh-token-meter/src/usage-projection.ts
cmp pkg233/dsh-client-connection/src/authentication.ts pkg-r02/dsh-client-connection/src/authentication.ts
cmp pkg233/dsh-client-ui-theme/src/styles/design-platform.css pkg-r02/dsh-client-ui-theme/src/styles/design-platform.css
cmp pkg233/dsh-client-ui-conversation/src/client/apply.ts pkg-r02/dsh-client-ui-conversation/src/client/apply.ts
cmp pkg233/dsh-client-ui-sidebar-right/src/client/tab-registry.ts pkg-r02/dsh-client-ui-sidebar-right/src/client/tab-registry.ts

# 4) 加载壳尾部逐字节相同
awk '/window.__ModuleLoader__=\{/{f=1} f{print} f&&/^\}\)\(\)$/{exit}' pkg233/dsh-client-modules/src/index.ts > shell-a3.txt
awk '/window.__ModuleLoader__=\{/{f=1} f{print} f&&/^\}\)\(\)$/{exit}' pkg-r02/dsh-client-modules/src/index.ts > shell-r02.txt
wc -l shell-a3.txt shell-r02.txt    # 724 / 724
sha256sum shell-a3.txt shell-r02.txt

# 5) React 种子迁移证据
grep -n "getStaticModules" -A 8 pkg-r02/dsh-client-web/src/seed.ts
grep -n "ui-react" pkg-r02/dsh-web-app/cordis.patch.yml
head -1 pkg-r02/dsh-client-ui-react/lib/client.js

# 6) 抽屉 transform
grep -n "transform" pkg-r02/dsh-client-ui-layout/src/client/AppFrame.module.css | sed -n '1,12p'
```
