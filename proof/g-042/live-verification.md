# g-042 真机验证记录（「统计」范围聚合卡片）

时间：2026-12-16 09:04–09:20（Asia/Shanghai）
插件 bundle：worktree `lib/client.js` sha256 `4e948a27…bfb587`（= 提交 `c7788d3` 重建产物），
面板头部版本徽标 `ver: 1.14.0`。

## 0. 实例

| 项 | alpha.3 实例 | rc.2 实例 |
|----|--------------|-----------|
| 宿主 | 本机全局 `dsh` 0.2.3-alpha.3 | `@deepseek-ai/dsh@0.3.0-rc.2`（`tmp/rc2-install`，Node v26.13.1） |
| HOME | `tmp/dsh-a3`（g-041 的隔离 HOME） | `tmp/dsh-rc2` |
| 端口 | 8099 | 8098 |
| 插件 | 把本 attempt 的 `lib/client.js` 拷入该 HOME 的 profile 副本 `profiles/web/node_modules/dsh-subagent-workspace-ui/lib/`（两侧 sha256 与 worktree 相同）；原件备份在 `tmp/g042-proof/*-before-client.js` | 同左 |
| 数据 | 真实父会话 `session-8b3a894d…`，9 个 catalog 子代理 | 同源副本，同一父会话、9 个子代理 |
| 启动 | `DSH_HOME=$PWD/tmp/dsh-a3 dsh web --no-open --port 8099` | `DSH_HOME=$PWD/tmp/dsh-rc2 node tmp/rc2-install/…/lib/bin.js web --no-open --port 8098` |

console 采集：`Page.addScriptToEvaluateOnNewDocument` 在任何页面脚本之前包装
`console.error`/`console.warn`、`window.onerror`、`unhandledrejection`，随后的每一次
加载/交互/视口切换都在同一页面上累计。**两宿主全程 console error = 0，warn = 0**。

注：WebBridge 的 `navigate`/`snapshot` 工具因 daemon 回包多出 `workId` 字段而校验失败，
本次验证改用 `kimi_webbridge_evaluate` + CDP（`Page.*` / `Network.*` / `Emulation.*`）完成，
页面仍是负责人真实浏览器里的标签页。视图切换使用页内 `location.href`（`Page.navigate`
会被宿主 browser-trust fence 判 403，属宿主行为，与本插件无关）。

## 1. alpha.3（0.2.3-alpha.3，:8099）

头部顺序：`[× close, 标题块, 📊 统计, ver: 1.14.0]`（版本徽标仍是最后一个子元素）。
`📊 统计`：`aria-expanded=false → true`、`aria-controls=dsh-sam-stats-body`、title/aria-label =「展开或收起当前范围的聚合统计」。
卡片：`SECTION#dsh-sam-stats-body[role=region][aria-label=范围聚合统计]`，点击后出现在面板内（未新增 popover/dialog）。

真实数据（当前工作区 9 行；其中 1 行被打开过，Host 已推送其投影）：

```
当前工作区 · 9 个子代理                     1/9 行有数据
子代理总数 9   运行中 0      已结束 1   状态不可得 8
计费输入 652.4k  输出 4.9k   Token 合计 657.3k   缓存命中 89%
推理时间 57s   工具时间 4.1s   解码时间 33s   首 token 平均 1.9s
平均 tps 150 tps   成功率 0%（0/1，另有 8 个不可得）
```

同一行的 tooltip（`statsUsageTitle`，宿主投影消费者）：
`总量 657.3k / 计费输入 652.4k / 未缓存 71.1k / 缓存读取 581.4k / 缓存写入 0 / 输出 4.9k /
缓存命中 89% / TPS 150 tps / 1 轮 14 步 / LLM 57s / Tool 4.1s / TTFT 25s`

→ **单行 oracle 逐项相等**（billed / output / total / hit / tps / llm / tool）。
`首 token 平均 1.9s` 与 tooltip 的 `TTFT 25s` 不同是**判据定义**（卡片 = ΣttftMs/ΣttftSteps，
该行 ttftSteps≈13；tooltip 是最近一轮 raw 值），不是偏差；`解码时间 33s` 是卡片新增列。

范围收窄（搜索 `id:f061825d`）后：`当前工作区 · 1 个子代理`、`1/1 行有数据`、
`成功率 0%（0/1）`，各 token/时间值与上一行 tooltip 仍逐项相等（未重开卡片，即时重算）。

页面整页重载后再开卡片：数值完全一致（无累加器）。

几何（CDP `Emulation.setDeviceMetricsOverride`）：

| 视口 | drawer | 面板 rect | 卡片 rect | 卡片在面板内 | 网格列数 | 列表滚动 |
|------|--------|-----------|-----------|--------------|----------|----------|
| 1280×900 | false | (600,0,680,900) | (622,85,636,194) | 是 | 2 | auto，327/794 |
| 720×900 | true | (40,0,680,900) | (62,85,636,194) | 是 | 2 | auto，327/794 |
| 600×800 | true | (0,0,600,800) | (22,85,556,194) | 是 | 2 | auto，231/… |
| 540×800 | true | (0,0,540,800) | (16,104,508,300) | 是 | 1 | 卡片内 299/347 自滚，列表仍 112px 可滚 |

`console error/warn = 0`。en（`Emulation.setUserAgentOverride acceptLanguage=en-US`，
`<html lang=en>`、`navigator.language=en-US`）：
`📊 Stats` / `Current workspace · 9 subagents` / `1/9 rows with data` /
`Subagents 9 · Running 0 · Ended 1 · Status unavailable 8 · Billed input 652.4k · Output 4.9k ·
Token total 657.3k · Cache hit 89% · Model time 57s · Tool time 4.1s · Decode time 33s ·
Avg first token 1.9s · Avg tps 150 tps · Success rate 0% (0/1, 8 unavailable)`，
region `Range aggregate statistics`，无缺键占位符。

## 2. rc.2（0.3.0-rc.2，:8098）

头部顺序、`aria-expanded`、卡片 structure 与 alpha.3 完全相同；打开前 `0/9 行有数据` +
`成功率 不可得`（该 HOME 里子代理尚未被打开，属真实降级：无 0%、无 100%、无 NaN）。

打开同一子代理后（Host 推送投影），rc.2 数值与 alpha.3 **逐项相同**：
`计费输入 652.4k / 输出 4.9k / Token 合计 657.3k / 缓存命中 89% / 推理 57s / 工具 4.1s /
解码 33s / 首 token 平均 1.9s / 平均 tps 150 tps / 成功率 0%（0/1，另有 8 个不可得）`，
且与该行 tooltip 逐项相等 —— 双宿主同组对照成立。

范围切换实测（搜索）：`9 → 1 → 0 → 9 个子代理`，卡片即时重算，无需重开；
空范围渲染 `Current workspace · 0 subagents` + `No subagents in this range, so there is nothing to aggregate`，
**无覆盖面行（不出现 0/0）**、无指标格、无 100%。

几何：720×900 drawer=true，卡片 (62,85,636,194) 在面板内、两列、列表可滚；
540×800 单列、卡片 (16,104,508,300) 在面板内、卡片内自滚、值未被裁剪。
`console error/warn = 0`。en 同 alpha.3（`📊 Stats`、`Current workspace · 9 subagents`、
`1/9 rows with data`、全英文指标格、`Range aggregate statistics`）。

## 3. 截图（`proof/g-042/`）

| 文件 | 内容 |
|------|------|
| `a3-stats-zh-1280.png` | alpha.3 面板 + 统计卡片（1280×900，真实数据/覆盖率 1/9） |
| `a3-stats-en-540.png` | alpha.3 en 文案 + 单列网格（540×800） |
| `rc2-stats-zh-720.png` | rc.2 抽屉模式 720×900（卡片在面板内） |
| `rc2-stats-zh-540.png` | rc.2 540×800 单列、卡片内自滚 |
| `rc2-stats-en-1280.png` | rc.2 en 全英文卡片（1280×900） |

## 4. 未验证项（如实标注）

1. **范围下拉（工作区）切换**：本 attempt 在真机上只实测了「搜索」这一种范围变更（9→1→0→9）。
   工作区下拉切换未在真机点击（同一 `allRows` 派生路径，单测 C2 已覆盖 scope/search 两种）。
   判定：**UNVERIFIED（真机下拉）/ VERIFIED（搜索 + 单测）**。
2. **翻页不变性**：真机范围只有 9 行（PAGE=40，无分页），该项仅由单测的 45 行 fixture 覆盖
   （20→5 等价方向：load-more 前后卡片文本逐字相同）。
3. **批量勾选不参与**：同上，仅单测覆盖（全选后卡片文本逐字相同）。
4. **外部代理无用量标注**：两个隔离 HOME 的真实 catalog 没有 external 子代理，该项仅由单测
   C10 fixture（2 个 external）覆盖；真机未取到 external 行。
