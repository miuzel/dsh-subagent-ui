// Shared domain types for the subagent workspace manager.
// This module is types-only: the build erases it entirely.

/** Bound translator provided by the DSH client-locale slot. */
export type Tr = (key: string, params?: Record<string, unknown>) => string

/*
 * A child's execution family, as the host records it in its own catalog. Since
 * dsh 0.2.1 a provider without `prepareContinuable` (the claude-code / codex
 * plugins) publishes `'external'` next to the two local arms; that child has no
 * local Session at all, so nothing derived from `byId[childId]` applies to it.
 */
export type SubagentMode = 'one-shot' | 'continuable' | 'external'

export interface TokenUsage {
  uncachedInputTokens: number
  outputTokens: number
  cacheReadTokens: number
  cacheWriteTokens: number
}

/**
 * Counters from the same `sessionStats` projection. Read by key, with no
 * version gate: a host that does not fold decoding timings simply omits them
 * (the fold itself reports `decodeMs: null` before the first streamed token),
 * and an absent key means "not reported" — never zero. `decodeTokens` over
 * `decodeMs` is the official output speed (tps).
 */
export interface SessionStats {
  turns?: number
  steps?: number
  llmMs?: number | null
  toolMs?: number | null
  ttftMs?: number | null
  ttftSteps?: number | null
  decodeMs?: number | null
  decodeTokens?: number | null
}

/** One complete model selection as reported by the host projection. */
export interface ModelSelection {
  provider: string
  model: string
  reasoningEffort?: string
}

/**
 * Client view of the host `modelSelection` projection. Both fields are null
 * until the session records a request header or a selection, and the whole key
 * is absent on hosts that do not register the projection (capability probe).
 */
export interface ModelSelectionProjection {
  lastUsed: ModelSelection | null
  next: ModelSelection | null
}

/** Durable child identity as carried by the `subagent` projection's client view. */
export interface SubagentIdentity {
  mode: SubagentMode
  label?: string
  seq?: number
}

/**
 * Client view of the host `subagent` identity projection. The wire view is the
 * flat identity, or the serializable `null` sentinel when no valid descriptor
 * exists (the sentinel survives JSON, an absent field would not); a host fold
 * state nests the same identity under `identity`. Both shapes are read, and an
 * absent key means the host mounts no such projection (capability absence).
 */
export interface SubagentIdentityProjection {
  mode?: SubagentMode
  label?: string
  identity?: SubagentIdentity
}

/** One open turn interval carried by the `subagentTiming` projection. */
export interface SubagentTimingInterval {
  since?: number
  through?: number
}

/**
 * Client view of the host `subagentTiming` projection: the child's own turn
 * clock, folded from its `turn/start` and `turn/end` events. `lastTurnCompleted`
 * is the terminal verdict the row needs — the host writes it only when a turn
 * ends, and only `reason.kind === 'completed'` reads true, while an aborted turn
 * (a user stop), an errored one, a refusal, a token-ceiling stop and a
 * crash-repaired one all read false. `turn/start` removes the field again, so an
 * open turn reports nothing; so does every host that never registered this
 * projection (it first appeared on 0.1.7-alpha.1). A missing verdict must stay
 * missing — never inferred from absence.
 */
export interface SubagentTimingProjection {
  settledMs?: number
  active?: SubagentTimingInterval
  lastTurnCompleted?: boolean
}

export interface ProjectionValues {
  tokenUsage?: TokenUsage
  sessionStats?: SessionStats
  turns?: number
  steps?: number
  prompt?: string
  modelSelection?: ModelSelectionProjection
  subagent?: SubagentIdentityProjection | null
  /* dsh 0.1.7-alpha.1: how the child's own last turn ended. */
  subagentTiming?: SubagentTimingProjection
  /* dsh 0.1.7-rc.1: the parent Session's own direct-child catalog. */
  subagentCatalog?: SubagentCatalogEntry[]
}

/** Public DSH session summary as exposed by the Web session store. */
export interface SessionSummary {
  id: string
  parentId?: string
  origin?: string
  title?: string
  displayTitle?: string
  cwd?: string
  updatedAt: number
  createdAt?: number
  running?: boolean
  prompt?: string
  projectionValues?: ProjectionValues
}

export interface ChildEntry {
  kind: string
  id: string
  mode: SubagentMode
  label?: string
}

export interface ParentSubagents {
  entries?: ChildEntry[]
}

/*
 * dsh 0.1.7-rc.1 replaced `subagentsByParent[parent]` with the parent Session's
 * own `subagentCatalog` projection: the same direct children in catalog event
 * order, but keyed by shape only — no `kind` discriminator, a `createdAt`, and a
 * third `mode: 'unknown'` arm for a child whose creation fact carried no mode
 * (so the reader must not trust any of these fields blindly).
 */
export interface SubagentCatalogEntry {
  id: string
  createdAt?: number
  mode?: string
  label?: string
  /* dsh 0.2.2-rc.2 catalog v3: a display-only agent name (`agent-13`), optional
     on the continuable/external arms and absent from every older host. */
  name?: string
}

/** One shared projection value set plus its explicit-read lifecycle. */
export interface SessionProjectionSnapshot {
  values?: ProjectionValues
  state?: string
}

export interface SessionState {
  byId: Record<string, SessionSummary>
  /* dsh 0.1.7-rc.1 removed this map; read `subagentCatalog` instead. */
  subagentsByParent?: Record<string, ParentSubagents>
  /* dsh 0.1.7-rc.1: projection values for every Session, opened or not. */
  projectionsBySession?: Record<string, SessionProjectionSnapshot>
  /* dsh 0.1.6-alpha.2 removed this field (selection moved to uiWorkspace). */
  current?: string
}

/** Anything with an optional cwd (session summaries and ad-hoc literals). */
export interface CwdLike {
  cwd?: string
}

export interface ModeInfo {
  mode: SubagentMode
  label?: string
}

/*
 * One catalog row after either host generation has been folded: the child id
 * plus whatever the host published. `mode` stays optional because the 0.1.7
 * catalog's `'unknown'` arm carries a label without a usable mode — the reader
 * drops the mode and keeps the label rather than the other way round.
 */
export interface CatalogEntry {
  id: string
  mode?: SubagentMode
  label?: string
  /* The catalog's optional display name, carried as `agentName` so the row's
     own `name` (title, search, sort, category regex, aria-labels, delete and
     newAgent prompts) keeps its existing meaning. */
  agentName?: string
}

/** A catalog row: the session summary joined with its child-entry mode/label. */
export type SubagentRow = SessionSummary & Partial<ModeInfo> & {
  name: string
  agentName?: string
  parentCwd?: string
  /* Set only on an external row: the measured lifecycle state of its run. */
  external?: ExternalState
}

/*
 * The host's own lifecycle ledger for external executions, as served by the
 * plugin's host entry (`/api/dsh-subagent-workspace-ui/external-status`).
 * `active` holds runs whose `subagent/start` has not been paired by a
 * `subagent/end`; `ended` holds the most recent terminal edges. Nothing else in
 * the response is trusted: a run is matched to a row by the child id it carries.
 */
export interface ExternalRun {
  runId: string
  id: string
  provider?: string
  parentId?: string
  seq?: number
  startedAt?: number
}

export interface ExternalRunEnd extends ExternalRun {
  endedAt: number
  stopReason?: string
  paired?: boolean
  durationMs?: number
}

/*
 * The host's answer to "does this child still own a session directory", served
 * by the plugin's host entry (`/api/dsh-subagent-workspace-ui/session-entity`).
 * It is a three-way answer because two of its arms are not evidence of deletion:
 * - `present`: at least one project directory holds the id (the child exists);
 * - `absent`: the sessions root was read and NO directory holds the id (the
 *   child was deleted — this is the arm a row may be hidden on);
 * - `unavailable`: the root could not be read, the id could not be encoded, or
 *   the host never reported it. NEVER evidence: the client shows the row.
 * `root` says how much of the answer to trust: `read` (every project directory
 * was listed), `partial` (some slug could not be listed, so every "absent" is
 * downgraded to `unavailable` by the host), `unavailable` (nothing was read).
 */
export interface SessionEntityAnswer {
  ok?: boolean
  version?: number
  root?: 'read' | 'partial' | 'unavailable' | string
  present?: string[]
  absent?: string[]
  unavailable?: string[]
  error?: string
}

/** The ids the client may hide: the host READ the root and found no directory. */
export type SessionEntities = Set<string>

export interface ExternalLedger {
  ok?: boolean
  version?: number
  active: ExternalRun[]
  ended: ExternalRunEnd[]
  /* Folded existence answer for every id the ledger knows (status route only). */
  entity?: SessionEntityAnswer
  at?: number
}

/*
 * What the panel may honestly say about one external row:
 * - `running`: a live `subagent/start` without a matching end (measured, not
 *   inferred from the run's process or from the host's constant `inactive`).
 * - `ended`: a terminal edge this page observed while it was open.
 * - `unknown`: no edge at all — the run predates this page's ledger, or the host
 *   publishes no lifecycle pair. Never rendered as either of the other two.
 * A row absent from the map is not external at all.
 */
export interface ExternalState {
  status: 'running' | 'ended' | 'unknown'
  provider?: string
  runId?: string
  startedAt?: number
  endedAt?: number
  stopReason?: string
  durationMs?: number
  /* How many terminal edges the host holds for this child (more than one = history). */
  historyCount?: number
}

export type ExternalStates = Record<string, ExternalState>

export interface TabDef {
  id: string
  name?: string
  nameKey?: string
  regex: string
}

/** Browser-local preferences persisted under the plugin localStorage key. */
export interface Prefs {
  tabs?: TabDef[]
  archived?: string[]
  archivedParents?: Record<string, unknown>
  /*
   * The one explicit removal fact on the client: child ids whose deletion THIS
   * browser completed through the plugin's own delete route. The host's catalog
   * is append-only (no removal event exists) and an external child has no
   * Session to notice the disappearance through, so without this list a deleted
   * external row could never be told apart from a live one. It lives next to
   * `archived`, every id is written by the host's successful answer (never
   * inferred), and it is bounded two ways: an id that regains a Session leaves
   * it, and the list is capped at EXTERNAL_REMOVED_LIMIT entries, oldest first.
   * A child the host's ledger reports running is still shown regardless.
   */
  removedExternal?: string[]
  showArchived?: boolean
  hideOneShot?: boolean
  hideOld?: boolean
  oldDays?: number
  liveCap?: number
  activeFloat?: boolean
  activeFloatLive?: boolean
  customSubagentBg?: boolean
  subagentBgLight?: string
  subagentBgDark?: string
  filterCollapsed?: boolean
  showDetails?: boolean
  /*
   * Subagent prompt preview default (g-030): an absent key means ON, so a stored
   * prefs record written before this switch existed keeps the v1.10.0 behaviour.
   * OFF still injects the preview block and the 「渲染 / 原文」 chip; only the
   * default landing state flips to the official raw text. Per-message choices stay
   * in `promptMode` (memory only), never in this record.
   */
  promptPreview?: boolean
}

export interface SubagentAddress {
  parentSessionId: string
  childSessionId: string
  mode: SubagentMode
}

/* ------------------------------------------------------------------ */
/* Live-output source types (dsh 0.1.2-alpha.2 raw SessionEvent API).  */
/* ------------------------------------------------------------------ */

export type StreamChunk =
  | { type: 'text-delta'; text?: string }
  | { type: 'reasoning-delta'; text?: string }
  | { type: 'tool-call-delta'; id?: string; name?: string; argumentsDelta?: string }
  | { type: 'block-end'; block?: ContentBlock }
  | { type: string; text?: string; id?: string; name?: string; argumentsDelta?: string; block?: ContentBlock }

export interface ContentBlock {
  type?: string
  id?: string
  name?: string
  text?: string
  arguments?: string
  isError?: boolean
}

export interface EventSource {
  kind?: string
  form?: string
  plugin?: string
  callId?: string
}

export interface EventMessage {
  source?: EventSource
  content?: ContentBlock[]
}

export interface SessionEvent {
  type: string
  /* Durability facts the conversation layer needs to pick surface nodes. */
  seq?: number
  /* `'append'` marks the transcript tail; a replacement copy is model-only. */
  surfaceOp?: string
  data?: {
    chunk?: StreamChunk
    source?: EventSource
    message?: EventMessage
    /* A durable `user/message` carries the blocks directly on its data. */
    content?: readonly ContentBlock[]
    id?: string
    callId?: string
    name?: string
    arguments?: string
  }
}

export interface EventEntry {
  type: string
  event?: SessionEvent
}

export interface SessionEventWindow {
  entries?: EventEntry[]
  hasMore?: boolean
  revision?: number
  change?: unknown
}

export interface ToolCallRecord {
  name: string
  args: string
  complete: boolean
  running: boolean
}

export interface ToolCallDone {
  name: string
  args: string
  complete: boolean
  isError: boolean | undefined
}

export interface LiveOut {
  pendingCount: number
  activity: string[]
  streamText: string
  thinking: boolean
  finalText: string
}

/* ------------------------------------------------------------------ */
/* Legacy snapshot path (dsh 0.1.1-rc.2 and older: chat.legacy).       */
/* ------------------------------------------------------------------ */

export interface LegacyBlock {
  kind?: string
  text?: string
  name?: string
}

export interface LegacyCall {
  name?: string
  argsRaw?: string
}

export interface LegacyNode {
  kind?: string
  provenance?: { label?: string }
  form?: string
  isError?: boolean
  call?: LegacyCall
  name?: string
}

export interface SessionSnapshot {
  chat?: {
    legacy?: {
      partial?: { blocks?: LegacyBlock[] }
      runningCalls?: LegacyCall[]
      nodes?: LegacyNode[]
    }
  }
}

/* ------------------------------------------------------------------ */
/* Runtime faces.                                                      */
/* ------------------------------------------------------------------ */

export type Unsubscribe = () => void

export interface SessionFace {
  open?: () => unknown
  cancel?: () => unknown
  configureSubagent?: (address: SubagentAddress) => unknown
  /*
   * One prompt channel into this Session, and the continue capability itself: a
   * host that does not publish it renders no continue action at all. `content`
   * is a parts array carrying non-whitespace text (the host refuses a `file`
   * part for a subagent continuation) and `mode` is the delivery, `queue` or
   * `steer`. An addressed Session routes the call to the host's subagent prompt
   * with `mode: 'continuable'`, which is what re-runs a finished child; the
   * result is `{ ok: true, ... }` or `{ ok: false, error }`.
   */
  prompt?: (content: unknown[], mode: string, signal?: unknown, requestId?: unknown) => unknown
  getSnapshot?: () => SessionSnapshot | undefined
  subscribe?: (notify: () => void) => Unsubscribe | void
}

export interface SessionEventSource {
  getSnapshot?: () => SessionEventWindow | undefined
  subscribe?: (notify: () => void) => Unsubscribe | void
}

export interface SessionBinding {
  session?: SessionFace | null
  eventSource?: SessionEventSource | null
}

/* ------------------------------------------------------------------ */
/* Retain contract (dsh 0.1.6-alpha.2 `ctx.sessions`).                 */
/* ------------------------------------------------------------------ */

/**
 * Consumer identity carried by one independent Client reference. The host's
 * `SessionReferenceSourceMap` is declaration-merge-extensible through the
 * package's canonical `/client` entry (see ambient.d.ts): the plugin registers
 * its own label instead of borrowing the view-side `mainView`.
 */
export type SessionReferenceSource = string

/**
 * One owned use of an exact Client generation. The host declares `binding` and
 * `sessionId` as required, but a host without the retain contract exposes none
 * of these, so every member is probed defensively here.
 */
export interface SessionReference {
  readonly sessionId?: string
  readonly binding?: SessionBinding | null
  readonly ready?: Promise<unknown>
  release?: () => void
  dispose?: () => void
}

export interface SessionRetainOptions {
  source: SessionReferenceSource
  signal?: AbortSignal
}

/** Local ownership counts (`retainInfo`), never persisted and never catalog facts. */
export interface SessionRetainInfo {
  referenceCount?: number
  retainedBy?: Record<string, number>
}

/** One running row a surface asks this plugin to keep live. */
export interface RetainWant {
  childId: string
  parentId?: string
  mode?: SubagentMode
  updatedAt?: number
}

/** A held reference plus the address signature it was retained for. */
export interface RetainEntry {
  reference: SessionReference
  binding: SessionBinding
  signature: string
}

/** The ctx.sessions runtime the host plugin hands to apply(). */
export interface SessionsRuntime {
  binding?: (childId: string) => SessionBinding | null
  list?: { getSnapshot?: () => SessionState }
  refresh?: () => void
  /* dsh 0.1.7-rc.1 deleted setSubagentCatalogOpen and replaced refreshSubagents
     with refreshProjections(sessionId); every call site capability-probes. */
  refreshSubagents?: (parentId: string) => void
  refreshProjections?: (sessionId: string) => void
  open?: (sessionId: string) => void
  openSubagent?: (address: unknown) => void
  setSubagentCatalogOpen?: (parentId: string, open: boolean) => void
  /* dsh 0.1.6-alpha.2: resolve an already discovered direct-parent address. */
  subagentAddress?: (childId: string) => SubagentAddress | undefined
  /* dsh 0.1.6-alpha.2: create the binding that `binding` only borrows. */
  retain?: (target: unknown, options: SessionRetainOptions) => SessionReference
  retainInfo?: (childId: string) => { getSnapshot?: () => SessionRetainInfo } | null
}

/**
 * The ctx.uiWorkspace navigation face. The service itself is provided from
 * dsh 0.1.2 on, but openSession only exists from 0.1.5-rc.2; runtimes before
 * that keep the other methods, so both layers are optional here.
 */
export interface UiWorkspaceRuntime {
  openSession?: (target: unknown) => void
}

/**
 * The cross-plugin right-Sidebar navigation face (`ctx.sidebarRight`,
 * `ISidebarRight`). The service exists from dsh 0.1.6-alpha.2 on; older hosts
 * expose no such service, so every member is optional and probed by the caller.
 */
export interface SidebarRightRuntime {
  /* An address outside dsh-resource:// or one no tab type claims throws (wiring error). */
  openResource?: (address: string, options?: SidebarRightPlacement) => void
  isExpanded?: () => boolean
}

/** The placement share of `openResource` this plugin uses (`SidebarRightPlacement`). */
export interface SidebarRightPlacement {
  preferNewPane?: boolean
}

/**
 * The right-Sidebar tab-type registry (`ctx.sidebarRightTabs`). Only
 * `candidates` is used: a synchronous, side-effect-free probe for whether any
 * registered type would claim an address.
 */
export interface SidebarRightTabsRuntime {
  candidates?: (address: string) => readonly unknown[]
}

/* ------------------------------------------------------------------ */
/* Component props.                                                    */
/* ------------------------------------------------------------------ */

/** Props of the shadow this plugin registers over the stock lineage dropdown. */
export interface LineageShadowProps {
  lineageSessionId?: string
  displayTitle?: string
  openTitle?: () => void
  useSessions?: <T>(selector: (state: SessionState) => T) => T
}

export interface LiveOutputProps {
  t: Tr
  parentId?: string
  childId: string
  running?: boolean
  prefix?: boolean
  autoLoad?: boolean
  onLoad?: () => void
  live?: boolean
}

export interface ActiveFloatProps {
  t: Tr
  rows: SubagentRow[]
  openRow: (row: SubagentRow) => void
  onHide: () => void
  stopAgent: (row: SubagentRow) => unknown
  stopAllAgents: (rows: SubagentRow[]) => unknown
  stoppingIds: Set<string>
  liveEnabled: boolean
  onLiveChange: (value: boolean) => void
  liveCap: number
  /* Right-sidebar capability: both are absent when the host exposes no such face. */
  asideAddressOf?: ((row: SubagentRow) => string | null | undefined) | null
  openAside?: ((address: string) => boolean) | null
}

/**
 * The range aggregate behind the manager's 「统计」 card: one pure projection of
 * the row set the panel already renders (`allRows` — every filter applied, the
 * pagination slice NOT applied), so paging and batch selection can never change
 * a number. A metric whose inputs the host did not publish is absent from this
 * object; it is never 0, NaN or a mean over a different population.
 */
export interface RangeStats {
  total: number
  running: number
  ended: number
  /* Rows whose state no projection determines (an external run with no edge, or
     a local child whose host publishes no turn verdict). */
  unknown: number
  /* Rows carrying a `sessionStats` projection: the denominator of every average
     below, shown as「N/M 行有数据」. */
  withData: number
  /* External executions in range. They count in `total` and in the state
     buckets, and contribute no usage/time sample at all. */
  external: number
  /* Token sums over the rows whose probe side AND output bucket are complete. */
  billed?: number
  output?: number
  totalTokens?: number
  /* The official cache-hit share (`cacheHitText`), or null when billed = 0. */
  hit?: string | null
  llmMs?: number
  toolMs?: number
  /* Weighted mean decode window, and `tps` = ΣdecodeTokens / (ΣdecodeMs / 1000)
     formatted by the existing `tpsText`; omitted when the window is non-positive. */
  decodeMs?: number
  tps?: string | null
  /* ΣttftMs / ΣttftSteps over the rows that reported both. */
  ttftAvgMs?: number
  /* Success over the terminal-determinate rows only: `running` never counts, and
     a row without a verdict goes to `unavailable` instead of being guessed. */
  success: { ok: number; decided: number; unavailable: number; percent: string | null }
}

/** One label/value cell of the range card. */
export interface StatsItem {
  key: string
  label: string
  value: string
}

export interface ManagerProps {
  t: Tr
  useSessions: <T>(selector: (state: SessionState) => T, equal?: (a: T, b: T) => boolean) => T
  openChild: (address: unknown) => boolean
  openSession: (sessionId: string) => boolean
  refresh: (parentId: string) => void
  setCatalogOpen: (parentId: string, open: boolean) => void
  sessionId?: string
  actions?: { setView?: (viewId: string) => void }
  /* Right-sidebar capability: both are absent when the host exposes no such face. */
  asideAddressOf?: ((row: SubagentRow) => string | null | undefined) | null
  openAside?: ((address: string) => boolean) | null
}

/**
 * One durable `user/message` of a subagent conversation, reduced to what the
 * prompt preview needs. `seq` is the event sequence the conversation node key
 * is built from (`<seq>:input-message<id>`), so it is the alignment key.
 */
export interface PromptMessage {
  seq: number | null
  id: string
  kind: string
  text: string
  /* False when the message carries a block other than text (an image, say). */
  textOnly: boolean
}

/** Props of the headless host that injects the preview into the chat flow. */
export interface PromptPreviewProps {
  t: Tr
  sessionId?: string
}

/** The plugin context handed to apply() by the DSH client runtime. */
export interface PluginCtx {
  sessions: SessionsRuntime
  effect: (fn: () => void, id?: string) => void
  locale: { register: (ns: string, dicts: { zh: Record<string, string>; en: Record<string, string> }) => void }
  slots: {
    inject: (slot: string, factory: () => unknown) => void
    register: (config: Record<string, unknown>, component: unknown) => void
  }
  /* Optional-service probe (dsh client root contexts expose ctx.get). */
  get?: (name: string) => unknown
  /* Optional right-Sidebar faces; never declared as hard injections. */
  sidebarRight?: SidebarRightRuntime
  sidebarRightTabs?: SidebarRightTabsRuntime
}
