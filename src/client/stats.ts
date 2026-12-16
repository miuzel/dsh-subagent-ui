import { cacheHitText, durationText, fmt, isExternalRow, terminalOf, tpsText, usageStats } from './format'
import type { RangeStats, StatsItem, SubagentRow, Tr } from './types'
// Range aggregation for the manager's 「统计」 card. ONE pure function over the
// row set the panel already holds (`allRows`: every scope/search/tab/hide filter
// applied, the pagination slice NOT applied) plus a display projection that
// reuses the existing formatters, so the card can never disagree with the row
// tooltips it summarizes.
//
// Shape of the contract — honest by construction, not by a check somebody has
// to remember:
// - No state and no accumulator: the card is derived at render time from the
//   same array the list renders, so a push, an archive or a page flip simply
//   re-derives it. (Nothing here schedules work: no timer, no fetch.)
// - The token sums follow the two readers they come from: the billed side needs
//   all three prompt buckets (`usageStats.billed`), the output bucket is
//   independent, and the total is the sum of the two figures the card actually
//   shows — so the card comes with its own arithmetic check and a missing
//   bucket omits its segments instead of contributing a 0.
// - Every average divides by what actually exists: tps is the weighted
//   ΣdecodeTokens / (ΣdecodeMs / 1000) — never the mean of the per-row speeds —
//   and the first-token mean is ΣttftMs / ΣttftSteps. A non-positive
//   denominator omits the segment.
// - The success denominator is the terminal-determinate set only. A running row
//   never enters it (it has no verdict yet), and a row without a verdict — an
//   external execution, or a host older than `lastTurnCompleted` — goes to the
//   「不可得」 bucket instead of being inferred from activity or turn outline.
function numberOrUndefined(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined
}
// The range card follows the goal's own duration rule (>=60s reads 1m23s) and
// keeps the row tooltip's format below a minute, so a single-row range matches
// `statsUsageTitle` number for number in the sub-minute regime it shares.
export function rangeDuration(ms: number): string {
  const value = numberOrUndefined(ms)
  if (value == null || value < 0) return ''
  if (value < 60000) return durationText(value)
  const minutes = Math.floor(value / 60000)
  const seconds = Math.round((value % 60000) / 1000)
  return seconds === 60 ? `${minutes + 1}m0s` : `${minutes}m${seconds}s`
}
// One-decimal share with integer ties rounded up, e.g. 1 of 2 => "50" and 14 of
// 16 => "87.5". The percent sign and the denominator note are the caller's i18n,
// so the number itself stays language-neutral.
function percentText(ok: number, decided: number): string {
  if (!(decided > 0)) return ''
  return String(Math.round((ok / decided) * 1000) / 10)
}
export function aggregateStats(rows: SubagentRow[], tr: Tr): RangeStats {
  const list: SubagentRow[] = Array.isArray(rows) ? rows : []
  const stats: RangeStats = { total: 0, running: 0, ended: 0, unknown: 0, withData: 0, external: 0, success: { ok: 0, decided: 0, unavailable: 0, percent: null } }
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
      // An external execution has no Session and no turn projection: the host's
      // own lifecycle edge is the ONLY state evidence, and a missing edge stays
      // 「不可得」 rather than being read as ended.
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
    // A zero prompt side has no share at all: the hit segment is omitted, never
    // rendered as 0% or NaN. The denominator is the billed input ALONE.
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
// The card's key/value cells, in the goal's own order (scale, tokens, time,
// speed, success). A segment whose inputs are missing is simply not emitted, so
// no cell is ever empty and no `NaN`/`null` can reach the DOM.
export function statsItems(stats: RangeStats, tr: Tr): StatsItem[] {
  const items: StatsItem[] = []
  const push = (key: string, label: string, value: string | null | undefined) => {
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
// Success reads as「87.5%（14/16，另有 3 个不可得）」whenever the unavailable
// bucket is non-empty — the denominator is never hidden, because a rate without
// its population is exactly the claim this card must not make. With no terminal
// row at all the whole segment reads 「不可得」 (never 0% or 100%).
function successText(stats: RangeStats, tr: Tr): string {
  const percent = stats.success.percent
  if (percent == null) return tr('stats.unavailable')
  if (stats.success.unavailable > 0) return tr('stats.successDetail', { percent, ok: stats.success.ok, decided: stats.success.decided, unknown: stats.success.unavailable })
  return tr('stats.successPlain', { percent, ok: stats.success.ok, decided: stats.success.decided })
}
