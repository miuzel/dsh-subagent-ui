# v1.15.0 发版说明可直接引用的「0.3.0-rc.2 实测结论」

以下文本可直接粘进 v1.15.0 的 release note / 兼容性段（中文版）：

---

**兼容性：已在 dsh 0.3.0-rc.2 实测通过，插件零改动。**

v1.15.0 以 `0.3.0-rc.2`（npm `latest`）为跨 minor 验证目标、以 `0.2.3-alpha.3` 为基线逐包核对
（源码树 + 构建产物 + 前端 dist 三重）：本插件实际读取/调用的宿主面（
`sessions` 的 `retain`/`binding`/`subagentAddress`、`subagentCatalog`/`subagent`/`subagentTiming`/
`sessionStats`/`tokenUsage`/`modelSelection` 投影、`conversation.session.header.lineage|actions` 两条
slot 声明与 cell 选举语义、Session 面板 section 槽、`sidebarRight.openResource`/`candidates` 与
`subagentchat` 地址、主题 `--dsw-*` token、聊天 DOM 锚点、`__ModuleLoader__` 加载壳、
`HostConnectionService`/`ConnectionAuthentication` 授权面）全部保持，多数逐字节相同；
**无必需适配，`src/` 与 peer 依赖均未改动**。

rc.2 的实质变化与本插件正交：React 从前端壳内种子改由新增的 `immediately` 行
`@deepseek-ai/dsh-client-ui-react` 通过模块表 `provides` 提供（插件 bundle 的 `require('react')`
仍由宿主模块表回答，真机 console error 0）；Session 面板新增 activity API（旧
`conversation.session.panel.section` 槽保留，本插件不使用）；`sidebarRight` 新增全屏控制方法；
drawer 打开态 `transform` 由 `translateX(0)` 改为 `none`（固定层包含块问题反而消除，
popover 方案仍正确）；`subagentTiming` 仅新增可选 `lastTurnEndedAt`（stateVersion 仍 3）。

隔离实例真机（rc.2，真实会话目录副本，10 个子代理，console error/warn 0）：chip 计数、面板行数、
工作区自动完成、提示词预览「渲染/原文」与展开/收起、`◫` 打开子会话右侧栏、隐藏/恢复、
删除（宿主目录删除 + 行消失）、实时输出事件流、`ver: 1.14.0` 徽标均可用；<768px 两档
（720×900、600×800）遮罩均 `(0,0)` 覆盖视口、`:popover-open=true`、margin/border 0px，
1280×900 正常。alpha.3 侧同组回归数值与行为一致。`pnpm run check` exit 0（bundle 字节不变）、
`pnpm run test` 在 alpha.3 上 exit 0、SKIP 0。

已知未验证：隔离实例中无运行中子代理，未实测「运行态增量流式追加」；只验证了 `LiveOutput`
对子会话事件流的渲染。宿主新增的全屏控制/device hub 等非本插件调用面未真机覆盖。

---

英文一句话版本（可选）：

> Verified on dsh 0.3.0-rc.2 with zero plugin changes: all host surfaces this plugin reads are intact
> (byte-identical in most cases); the rc.2 changes (React provided by the new `ui-react` row, Session
> panel activity API, sidebarRight fullscreen methods, drawer `transform:none`, additive
> `subagentTiming.lastTurnEndedAt`) are orthogonal. Live checks on an isolated rc.2 instance and the
> 0.2.3-alpha.3 baseline pass with 0 console errors; `check` and `test` are green.
