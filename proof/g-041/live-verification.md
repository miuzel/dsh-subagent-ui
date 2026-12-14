# g-041 真机验证记录（dsh 0.3.0-rc.2 与 0.2.3-alpha.3 同组对照）

时间：2026-12-14 20:35–21:00（Asia/Shanghai）
插件：本仓库 `1.14.0`，`lib/client.js` sha256 `8f5da2584a75be1a1f6bcedae44c7c562de9a39de34ed3f3a4aecbb14b83ac4b`（与 HEAD 相同）

## 0. 实例与数据

| 项 | rc.2 实例 | alpha.3 实例 |
|----|-----------|--------------|
| 宿主 | `@deepseek-ai/dsh@0.3.0-rc.2`（`tmp/rc2-install`，Node v26.13.1） | 本机全局 `dsh 0.2.3-alpha.3` |
| HOME | `DSH_HOME=$PWD/tmp/dsh-rc2` | `DSH_HOME=$PWD/tmp/dsh-a3`（`tmp/smoke-merged-a3` 副本） |
| 端口 | 8098 | 8099 |
| 插件安装 | `npx --yes pnpm@10 add "file:$PWD" --dir tmp/dsh-rc2/profiles/web` + 手写 `cordis.patch.yml` 的 `insert`（规避 `ERR_PNPM_STORE_DIR_OPEN_OPERATION_LOCK`） | 沿用 smoke HOME 内既有 `file:` 安装 |
| 数据 | 真实会话目录只读副本（父会话 `session-8b3a894d…`，带 10 个 catalog 子代理），删除 `session.lock` | 同源副本（同一父会话/10 个子代理） |
| 启动 | `node tmp/rc2-install/node_modules/@deepseek-ai/dsh/lib/bin.js web --no-open --port 8098` | `dsh web --no-open --port 8099` |

console 采集：在页面加载前用 CDP `Page.addScriptToEvaluateOnNewDocument` 包装
`console.error`/`console.warn`/`window.onerror`/`unhandledrejection`，`Page.reload` 后读取。

**console error/warn 计数：rc.2 = 0，alpha.3 = 0（整个验证过程，含删除/侧栏/预览/几何操作）。**
两侧启动日志均出现：

```
[dsh-subagent-workspace-ui] host plugin loaded
[dsh-subagent-workspace-ui] external-agent and delete routes served on connection
```

## 1. 功能对照（同一父会话、同一 10 个子代理）

| 检查项 | rc.2 实测 | alpha.3 实测 | 结论 |
|--------|-----------|--------------|------|
| 版本徽标 | 面板头部 `ver: 1.14.0` | `ver: 1.14.0` | 一致 |
| chip 计数 | 初始 `🧩 子代理 0/10` | 初始 `🧩 子代理 0/10` | 一致 |
| 面板行数 | 当前会话 10 行；切「当前工作区」后 `显示 10/10`→按工作区 40/66 行分页 | 当前会话 10 行；按工作区 40/65 行分页 | 功能一致（工作区总数含运行期新增会话，见备注） |
| 工作区自动完成 | 输入 `subagent-ui` → 3 个候选（当前工作区 `/home/…/dsh-subagent-ui`、全部工作区、`dsh-subagent-ui` `/home/…/personal`）；点选后 summary 变 `当前工作区 66 个` | 输入 `subagent` → 3 个同类候选；点选后 summary 变 `当前工作区 65 个` | 两侧均出现候选并可切换 |
| 提示词预览 | 打开子会话后 `[data-dsh-sam-prompt-block]` 1 个，`source=events`，正文为用户消息原文；`预览` 触发后 `state=rendered`、官方节点隐藏 1 个；块内 `原文` 切回 `state=raw`、隐藏 0 个；`展开`→`收起` | 同左（`source=events`、rendered/raw 双向、fold 双向） | 一致 |
| ◫ 侧栏 | 点击行内 `◫` → 右侧栏出现该子会话 tab，标题=子会话 id，正文=子会话对话 | 同左 | 一致 |
| 隐藏/恢复 | `⊘ 隐藏` 写入 localStorage `archived=[f061825d…]`；关闭「显示已隐藏」后 10→8 行；开启后 2 行带 🙈、2 个「显示」按钮；点击恢复后 archived=[] | 同左（该 origin 的 `showArchived` 原为 true，隐藏后 1 行带 🙈；恢复后 archived=[]） | 一致 |
| 删除 | `🗑 删除`+确认 → 宿主删除 `4be22d84…` 目录（HOME 内已不存在）；行 10→9、chip `0/9`、summary `当前会话 9 个` | 同左（目录删除、9 行、chip `0/9`） | 一致 |
| 实时输出 | 首个子代理行详情：`模型 newapi-aseit/DeepSeek-V4.1-Flash · high`、`↑652.4k(未缓存71.1k)/↓4.9k · 命中89% · 150tps · 1轮14步`、`实时输出：✓ bash …` 事件 | 同左（数值/事件完全一致） | 一致 |
| header shadow | lineage 槽无子元素（stock 下拉未出现）；actions 槽含插件 chip；无 stock catalog 入口 | 同左 | 一致 |
| 宿主自带 Session 面板 | 显示「子智能体 10 / 共 10 项」（rc.2 新 activity API） | 显示对应 section 条目 | 宿主自身 UI，均能渲染 |

备注：① 工作区总数 66（rc.2）与 65（alpha.3）的差异来自两个隔离 HOME 在验证期间新增/删除的会话不同。② 表中的 66 / 65 是**工作区候选选中后**的计数；截图拍的是默认 base 范围「当前工作区 9 / 当前会话 9」，两者不矛盾。③ `console error/warn = 0` 由运行时 CDP 量测得出，未落盘原始抓取件（实例已关闭，无法补抓）——按 UNVERIFIED 边界理解。
（rc.2 侧先完成删除操作，alpha.3 侧工作区快照取自其自身运行期索引）；同一父会话的计数与删除前后变化两侧一致。

## 2. 几何量值（C6）

方法：CDP `Emulation.setDeviceMetricsOverride` 设置视口；先量 `.dsh-sam-backdrop`（popover 元素）与
`.dsh-sam-panel`（其子元素）的 `getBoundingClientRect()`、`:popover-open`、computed `margin`/`border-width`。
注意：后台标签页会暂停 rAF，alpha.3 的 `data-sidebar-drawer` 首测滞后；`Page.bringToFront`
（focus emulation）后复测。两侧表内数据均为 focus 后的最终值。

| 宿主 | 视口 | drawer | 遮罩 rect (x,y,w,h) | `:popover-open` | margin / border | 面板 rect (x,y,w,h) |
|------|------|--------|----------------------|-----------------|-----------------|----------------------|
| rc.2 | 720×900 | true | (0, 0, 720, 900) | true | 0px / 0px | (40, 0, 680, 900) |
| rc.2 | 600×800 | true | (0, 0, 600, 800) | true | 0px / 0px | (0, 0, 600, 800) |
| rc.2 | 1280×900 | false | (0, 0, 1280, 900) | true | 0px / 0px | (600, 0, 680, 900) |
| alpha.3 | 720×900 | true | (0, 0, 720, 900) | true | 0px / 0px | (40, 0, 680, 900) |
| alpha.3 | 600×800 | true | (0, 0, 600, 800) | true | 0px / 0px | (0, 0, 600, 800) |
| alpha.3 | 1280×900 | false | (0, 0, 1280, 900) | true | 0px / 0px | (600, 0, 680, 900) |

说明：插件 CSS 为 `.dsh-sam-panel{height:100%;width:min(680px,100vw)}`，父级 `.dsh-sam-backdrop`
为 `display:flex;justify-content:flex-end`，因此 720 宽时面板 680 宽、右对齐（x=40）、高=视口高；
600 宽时 `min(680px,100vw)=600`、落在 (0,0) 并覆盖视口。遮罩本身在两档均 (0,0)+覆盖视口，
`offsetParent=null`（top layer），面板 `offsetParent` 非 null 且 `offsetWidth/Height>0`（可见）。
两宿主量值逐项相同 ⇒ g-028/g-029 的 popover 方案在 rc.2 仍成立。

## 3. 截图（`proof/g-041/`）

| 文件 | 内容 |
|------|------|
| `rc2-panel-1280.png` | rc.2 面板 1280×900（10 行） |
| `rc2-panel-720x900.png` | rc.2 抽屉模式 720×900 |
| `rc2-panel-600x800.png` | rc.2 抽屉模式 600×800 |
| `rc2-prompt-preview.png` | rc.2 子会话提示词预览（rendered + 展开） |
| `rc2-final-1280.png` | rc.2 删除后 9 行、1280×900 |
| `a3-panel-1280.png` | alpha.3 面板 1280×900（9 行） |
| `a3-panel-720x900.png` | alpha.3 抽屉模式 720×900 |
| `a3-panel-600x800.png` | alpha.3 抽屉模式 600×800 |

## 4. 未验证项（如实标注）

1. **运行中子代理的增量流式追加**：隔离实例没有活跃子代理（无法在不调用真实模型的情况下造出 running child），
   只验证了 `LiveOutput` 对子会话事件流的渲染（结束态自动载入）。流式增量路径未被实测。
   该项属测试数据限制；判定为 **UNVERIFIED（增量） / VERIFIED（事件流渲染）**。
2. **毫秒级模块注册时序**：未打点；以「console 0 error + UI 正常渲染」作为结果证据。
3. **宿主新增全屏 API、device hub、chat import 等非插件面**：未逐一真机验证（不在调用面）。
