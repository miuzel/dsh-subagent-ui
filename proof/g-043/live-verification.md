# g-043 真机验证记录（scope `session:` 修复 + 540px 统计卡片）

时间：2026-12-16 14:56–15:08（Asia/Shanghai）
插件 bundle：worktree `lib/client.js`，sha256 `4faddac6…f949b`（两侧 profile 副本同 sha）。
面板版本徽标 `ver: 1.14.0`。

## 0. 实例

| 项 | alpha.3 | rc.2 |
|----|---------|------|
| 宿主 | 本机全局 `dsh` 0.2.3-alpha.3 | `@deepseek-ai/dsh@0.3.0-rc.2`（`tmp/rc2-install`） |
| HOME | `tmp/dsh-a3` | `tmp/dsh-rc2` |
| 端口 | 8099 | 8096 |
| 启动 | `DSH_HOME=$PWD/tmp/dsh-a3 dsh web --no-open --port 8099` | `DSH_HOME=$PWD/tmp/dsh-rc2 node tmp/rc2-install/…/lib/bin.js web --no-open --port 8096` |
| 数据 | 真实父会话 `session-8b3a894d…`，9 个 catalog 子代理；另有 9 个真实父会话 | 同源副本：同一父会话、9 个子代理（子代理投影未打开，`0/9` 有数据） |

插件安装方式与 g-042 相同：把本 attempt 的 `lib/client.js` 拷入隔离 HOME 的 profile 副本
`profiles/web/node_modules/dsh-subagent-workspace-ui/lib/`；改动前原件备份在 `tmp/g043-proof/`（未纳入版本控制）。
视口用 CDP `Emulation.setDeviceMetricsOverride` 设置，页面交互用页内 `location.href`（`Page.navigate`
会被宿主 browser-trust fence 判 403，属宿主行为）。

## 1. ① scope `session:<id>`（alpha.3，1280×900）

范围下拉选中 `session:session-8b3a894d-82fe-4871-88e3-917efceab584` 后：

| 项 | 值 |
|----|----|
| 范围 select | `session:session-8b3a894d…` |
| 范围 combobox | `会话 · dsh-subagent-ui / Claim and wait graph supervisor` |
| 会话下拉 | `session-8b3a894d…`（= 选择结果，同一 `selectedSession`） |
| 行集合 | 9 行（该父会话的子代理；不再是全量） |
| 卡片标题 | `会话 · dsh-subagent-ui / Claim and wait graph supervisor · 9 个子代理` |
| 覆盖面 | `1/9 行有数据` |
| 页面任意位置 | **无「未知工作区」** |
| 卡片指标 | 计费输入 652.4k / 输出 4.9k / Token 合计 657.3k / 缓存命中 89% / 推理 57s / 工具 4.1s / 解码 33s / 首 token 平均 1.9s / 平均 tps 150 tps / 成功率 0%（0/1，另有 8 个不可得） |

数字随之变化（另一父会话，真实数据）——选中 `session:session-a0f8ca99…`：
行 9 → **18**，标题 `会话 · dsh-subagent-ui / dsh-subagent-ui · 18 个子代理`，
覆盖面 `0/18 行有数据` + 说明 `当前范围没有时间或用量样本`，
整页无 `NaN` / `0%` / `100%` / `未知工作区`，会话下拉同步变为该 id。
rc.2（英文）：`Session · dsh-subagent-ui / Claim and wait graph supervisor · 9 subagents`、
`0/9 rows with data`、`No timing or usage samples in this range`，无 `Unknown workspace`。

## 2. ③ 540×800 几何（真机量值）

| 视口 | 宿主 | 卡片 rect | 卡片 content/可视 | 网格列 | 指标字号/行高 | 内边距 | 卡片内滚动 |
|------|------|-----------|-------------------|--------|----------------|--------|-------------|
| 1280×900 | alpha.3 | (622, 84.9, 636×194.1) | 193 / 193 | 2 × 298.4px | 11px / 16px | 10px 12px | **无** |
| 540×800 | alpha.3 | (16, 103.7, 508×151.3) | **150 / 150** | 2 × 239.4px | 10px / 14px | 7px 9px | **无** |
| 1280×900 | rc.2 | (622, 84.9, 636×130.1) | 129 / 129 | 2 × 298.4px | 11px / 16px | 10px 12px | 无 |
| 540×800 | rc.2 | (16, 103.7, 508×102.3) | 101 / 101 | 2 × 239.4px | 10px / 14px | 7px 9px | 无 |

- 540 档（alpha.3，9 行、含 14 个指标格）：**14 个指标标签/值全部落在卡片可视区内**，
  无裁剪（`scrollWidth <= clientWidth`）、无折行溢出；8 个关键指标
  （计费输入/输出/合计/命中率/推理时间/工具时间/平均 tps/成功率）全部在首屏，
  卡片底部 255 < 800，页面 `scrollHeight = 800`（无页面级滚动）。
  修复前 g-042 记录为「卡片内 299/347 自滚」，现已 **150/150，无内滚**。
- 540 档同时：面板 (0,0,540×800)、列表可视 112 / 内容 767（列表自身滚动，未受影响）。
- 1280 档桌面规则未变：卡片 rect 与 g-042 记录逐像素一致（(622,85,636,194)），
  网格仍 2 列 298.4px、11px/16px、10px 12px 内边距 —— 新样式只存在于
  `@media(max-width:560px)` 内。

## 3. 负向对照（改坏即红，已还原）

| 变异 | 预期 | 实测 |
|------|------|------|
| `selectedSession=scopeSession\|\|…` 去掉 `scopeSession` | C1 行集合红 | `AssertionError C1: session:p2 narrows… 5 !== 3` |
| `currentScopeName` 的 `scopeSessionName` 去掉 | C2 标题红 | `actual '未知工作区 · 3 个子代理'` |
| 删除 `stats.noData` 节点 | C5 红 | `AssertionError C5: total>0 withData=0 renders the noData note` |
| 窄屏网格改回单列 | C6 红 | `AssertionError C6: the narrow card keeps two compact columns…` |

## 4. 截图（`proof/g-043/`）

| 文件 | 内容 |
|------|------|
| `a3-session-scope-1280.png` | alpha.3：`session:` 范围选中（真实父会话），卡片标题/数字/9 行，1280×900 |
| `a3-stats-540.png` | alpha.3：540×800，统计卡片全部关键指标首屏可见（2 列紧凑） |
| `a3-session-scope-nodata.png` | alpha.3：另一父会话 18 行、`0/18 行有数据` + noData 说明，无 0%/NaN |
| `rc2-session-scope-1280.png` | rc.2：英文 UI、session 范围标题与行数 |
| `rc2-stats-540.png` | rc.2：540×800 卡片无内滚（该 HOME 无用量样本，仅 5 个指标格） |

## 5. 未验证项（如实标注）

1. **rc.2 的「540 首屏全部关键指标（有数据）」**：该隔离 HOME 未打开过子代理，
   投影未推送，卡片只有数量/成功率格（`0/9`）。rc.2 只证明了标题、行数与窄屏几何无内滚；
   8 个关键指标的有数据首屏由 alpha.3 真机 + 单测覆盖。判定：**rc.2-指标 UNVERIFIED**。
2. **console error/warn 计数**：本次未在任何页面脚本前注入 console 包装（g-042 有），
   交互过程无可见错误，未做计数采集。判定：**未采集**。
3. **真机「会话下拉切换」点击**：alpha.3 上验证了下拉跟随 `selectedSession` 的值；
   未在真机点击下拉切换（该路径由单测 C3 的两条断言覆盖）。
4. **真机会话删除/short-id 降级**：未在真机删除会话；由单测 C2（去掉 `byId.p2`）覆盖。
