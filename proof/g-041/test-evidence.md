# g-041 静态校验与测试证据（宿主 0.2.3-alpha.3）

时间：2026-12-14 20:28（Asia/Shanghai）
仓库：`/home/miuzel/workspace/personal/dsh-subagent-ui`，分支 `v1.15.0-test`，基线 commit `f44e2b2`（`chore: release v1.14.0`）
原始日志：`proof/g-041/check.log`、`proof/g-041/test.log`

## 1. `pnpm run check` — exit 0

日志可见段（`proof/g-041/check.log`）：

```
$ node scripts/build.mjs && tsc --noEmit && node --check lib/index.js && node scripts/verify-fresh.mjs
built lib/client.js (174389 bytes) from 16 modules
bundle freshness: OK (in sync with committed sources)
check_exit=0
```

- build（sucrase + 确定性 linker）、`tsc --noEmit`、`node --check lib/index.js`、bundle freshness 四步全绿。
- 日志顶部有一段 pnpm 的 `ERR_PNPM_STORE_DIR_OPEN_OPERATION_LOCK` **WARN**：这是本机沙盒里 pnpm 12
  在 `pnpm run` 前尝试自动校验依赖时的已知只读 store 锁问题，`run` 脚本本身随后正常执行；exit 0。
  不是代码或 bundle 失败。

## 2. `lib/client.js` 字节不变（C3 freshness 自证）

| 项 | 值 |
|----|-----|
| 工作区 `lib/client.js` sha256 | `8f5da2584a75be1a1f6bcedae44c7c562de9a39de34ed3f3a4aecbb14b83ac4b` |
| `git show HEAD:lib/client.js` sha256 | `8f5da2584a75be1a1f6bcedae44c7c562de9a39de34ed3f3a4aecbb14b83ac4b` |
| `git status --short` | 仅 `?? proof/`（本次新增交付物）；无源码/测试/bundle 改动 |

本轮无 `src/` 改动（零必需适配），因此 `lib/client.js` 必须且确实与提交版逐字节相同；
`verify-fresh` 也报告 `bundle freshness: OK (in sync with committed sources)`。

## 3. `pnpm run test`（当前宿主 0.2.3-alpha.3）— exit 0，SKIP 0

命令（`package.json` 的 test 脚本实际执行顺序）：

```
node test/render.test.mjs && node test/freshness.test.mjs && node test/session-entity.test.mjs \
  && node test/purge.test.mjs && node test/purge-panel.test.mjs && node test/auth.test.mjs
```

- 退出码 `test_exit=0`。
- `grep -c SKIP proof/g-041/test.log` = **0**。
- 日志里的 `Error: network down` 堆栈是 `render` 套件**负向对照**的预期输出（session-entity 批次不可用臂），
  不是失败；测试以 `process.exit(0)` 明确结束。
- `auth` 套件实际连到宿主的真实 `dsh-client-connection`（本机全局 dsh 安装）运行，五个场景全绿；
  未出现 `SKIP auth.test.mjs` 行。

### 3.1 断言数（按 `assert.<method>(` 静态计数，可复现）

| 套件 | 计数 | 目标判据中的改动前参考值 | 说明 |
|------|------|--------------------------|------|
| render | 407 | 349 | 见下方口径说明 |
| freshness | 14 | 4 | 同上 |
| session-entity | 50 | 50 | 相等 |
| purge | 38 | 38 | 相等 |
| purge-panel | 5 | 5 | 相等 |
| auth | 38 | 39 | 见下方口径说明 |

复现命令：

```bash
for f in render freshness session-entity purge purge-panel auth; do
  printf '%s: ' "$f"; grep -oE '\bassert\.[A-Za-z]+\(' test/$f.test.mjs | wc -l
done
```

口径说明：`test/` 与基线 commit `f44e2b2` **逐字节相同**（`git diff --stat f44e2b2 -- test/` 输出 0 行），
因此无论用哪种计数方式，本轮都不会低于改动前；goal.md 里记录的 349/39/4 与本仓库当前静态计数
（407/38/14）不是同一种计数口径（g-039 的结果记录 auth 为 38，与本轮静态计数一致），
本轮唯一的事实是「测试文件零改动 + 六套件全绿 + SKIP 0」。没有删除、跳过或削弱任何断言。

## 4. 结论

- C3 `pnpm run check` ✅（exit 0，bundle 字节不变）
- C4 `pnpm run test` on alpha.3 ✅（exit 0，SKIP 0，测试文件零改动）
- 无源码、无 peer、无依赖、无 CHANGELOG/README 改动（C8）
