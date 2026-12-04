// The host-generation adapter shared by every harness that drives the host's
// own `HostConnectionService` (auth, session-entity, purge, real-data).
//
// WHY THIS IS ONE FILE. The host changed the service's SHAPE between the two
// supported generations, and a harness that hard-codes one of them dies on the
// other:
//
//   0.2.2 — `new HostConnectionService(ctx, trustedHosts, browserAuth)`: the
//           SERVICE verifies credentials through the passed-in owner, and it
//           keeps the peer map that `admit` resolves a version-2 cookie's
//           operator id through. The operator peer is minted with
//           `publishPeer('none')`.
//
//   0.2.3 — `new HostConnectionService(ctx, trustedHosts)`: verification moved
//           into the `connection.authentication` sub-service, which the service
//           reads from its own context (`ctx['connection.authentication']`). A
//           provider's `authenticate(request)` returns the Peer itself (or
//           undefined for "not mine"), the service keeps no peer map, and the
//           operator peer is minted with `createPeer({ principal: ... })`.
//           `publishPeer` is GONE, so a harness that still calls it fails with
//           `TypeError: publishPeer is not a function` before it asserts
//           anything — the exact breakage this module removes from all suites
//           at once.
//
// Both facts are probed as CAPABILITIES, never as a version comparison: a host
// that exports the credential-registry class has that sub-service, and its
// constructor no longer takes the third argument. BOTH must hold, so a host
// that ships the class but still reads a passed-in owner keeps working the
// older way. A wrong guess cannot pass silently: every suite asserts 401/200
// end to end through the real `admit`, so a service wired to the wrong shape
// fails those assertions.
//
// The module owns three things so no harness copies them a fourth time:
//   1. `resolveHostPackages` — find ONE `@deepseek-ai` root that resolves the
//      cordis copy the host runs on and the connection package (plus whatever
//      extra host packages the caller names), so the plugin and the host service
//      share one cordis instance.
//   2. `createHostConnection` — construct the service in the installed shape,
//      register the credential provider on registry hosts, and keep the peer
//      map that generation needs.
//   3. `mintOperatorPeer` — mint the Peer a version-2 credential speaks for,
//      through whichever factory the installed host publishes.
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { readdirSync, realpathSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

export const CORDIS_SPECIFIER = '@deepseek-ai/cordis'
export const CONNECTION_SPECIFIER = '@deepseek-ai/dsh-client-connection'

// `@deepseek-ai/dsh/lib/bin.js` -> `.../node_modules/@deepseek-ai/dsh` -> its
// own `node_modules` (where the host keeps its dependency tree), then the
// package directory itself (for layouts that hoist the host's deps to the
// install prefix, resolvable from there through the parent chain).
const DSH_PACKAGE_SEGMENT = 'node_modules/@deepseek-ai/dsh'

function realpathOrSelf(path) {
  try {
    return realpathSync(path)
  } catch {
    return path
  }
}

function tryResolveEsm(root, specifier) {
  try {
    return pathToFileURL(createRequire(join(root, 'noop.js')).resolve(specifier)).href
  } catch {
    return undefined
  }
}

function findOnPath(name) {
  const pathValue = process.env.PATH || ''
  for (const dir of pathValue.split(process.platform === 'win32' ? ';' : ':')) {
    if (!dir) continue
    for (const fileName of process.platform === 'win32' ? [`${name}.cmd`, `${name}.exe`, name] : [name]) {
      const full = join(dir, fileName)
      try {
        if (statSync(full).isFile() || statSync(realpathOrSelf(full)).isFile()) return full
      } catch {
        continue
      }
    }
  }
  return undefined
}

// Final fallback: let the platform expand the command, in case `dsh` is a shell
// function/alias resolved only by the login shell.
function findDshViaShell() {
  try {
    const out = execFileSync(process.platform === 'win32' ? 'where' : 'which', ['dsh'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
    return out.split(/\r?\n/u).map((line) => line.trim()).find(Boolean)
  } catch {
    return undefined
  }
}

// fnm, nvm and volta keep one full node installation per version, and a global
// `dsh` lives in that installation's `lib/node_modules`.
function versionManagerRoots() {
  const roots = []
  const list = (dir) => {
    try {
      return readdirSync(dir)
    } catch {
      return []
    }
  }
  const fnmDir = process.env.FNM_DIR || (process.env.HOME && join(process.env.HOME, '.local', 'share', 'fnm'))
  if (fnmDir) for (const version of list(join(fnmDir, 'node-versions'))) roots.push(join(fnmDir, 'node-versions', version, 'installation', 'lib', 'node_modules'))
  if (process.env.NVM_DIR) for (const version of list(join(process.env.NVM_DIR, 'versions', 'node'))) roots.push(join(process.env.NVM_DIR, 'versions', 'node', version, 'lib', 'node_modules'))
  if (process.env.VOLTA_HOME) roots.push(join(process.env.VOLTA_HOME, 'tools', 'image', 'node'))
  return roots
}

function hostRootsFromDshEntry(entry) {
  const index = entry.lastIndexOf(DSH_PACKAGE_SEGMENT)
  if (index === -1) return []
  const packageDir = entry.slice(0, index + DSH_PACKAGE_SEGMENT.length)
  return [join(packageDir, 'node_modules'), packageDir]
}

// A bin directory, plus its parent (the install prefix of a global layout).
function hostRootsFromBin(binDir) {
  return [binDir, join(binDir, '..')]
}

function collectCandidates() {
  const candidates = []
  const seen = new Set()
  const add = (reason, root) => {
    if (!root || seen.has(root)) return
    seen.add(root)
    candidates.push({ reason, root })
  }

  // 1. An explicit override always wins when it resolves.
  add('DSH_HOST_PKGS', process.env.DSH_HOST_PKGS)

  // 2. The repository's own dependency tree (the cordis peer; the connection
  //    package only if someone installed it locally).
  add('repository node_modules', process.cwd())

  // 3. The dsh CLI on PATH, resolved through the filesystem it really lives on.
  //    Both the launcher and its realpath are tried, because fnm/nvm expose
  //    symlinks whose target is what names the install prefix.
  const dshBin = findOnPath('dsh') || findDshViaShell()
  if (dshBin) {
    for (const target of [dshBin, realpathOrSelf(dshBin)]) {
      for (const root of hostRootsFromDshEntry(target)) add(`dsh CLI (${target})`, root)
      for (const root of hostRootsFromBin(dirname(target))) add('dsh CLI prefix', root)
    }
  }

  // 4. Common global roots: the running node's own prefix, npm's configured
  //    prefix, the version managers' install trees, and HOME.
  const prefix = dirname(dirname(realpathOrSelf(process.execPath)))
  add('node binary prefix', prefix)
  add('node binary prefix', join(prefix, 'lib', 'node_modules'))
  const npmPrefix = process.env.npm_config_prefix || process.env.NPM_CONFIG_PREFIX
  if (npmPrefix) add('NPM_CONFIG_PREFIX', join(npmPrefix, 'lib', 'node_modules'))
  for (const root of versionManagerRoots()) add('version manager', root)
  const home = process.env.HOME || process.env.USERPROFILE
  if (home) {
    add('HOME pnpm global', join(home, '.local', 'share', 'pnpm', 'global', '5', 'node_modules'))
    add('HOME', home)
  }
  return candidates
}

// Resolve EVERY named package from one root, or nothing: a partial hit is not a
// host, and a mixed set would give the plugin and the service two cordis
// copies (two Context classes).
function resolveAll(root, specifiers) {
  const urls = {}
  for (const [key, specifier] of Object.entries(specifiers)) {
    const url = tryResolveEsm(root, specifier)
    if (!url) return undefined
    urls[key] = url
  }
  return urls
}

// Resolve `cordis`, `connection` and every caller-supplied host package
// (`persist`, `storage`, …) from the same root, first hit wins. Without a host
// installation the return value carries `tried` and no package URLs, so the
// caller can print its single SKIP line naming the roots it tried.
export function resolveHostPackages(extraSpecifiers = {}) {
  const specifiers = { cordis: CORDIS_SPECIFIER, connection: CONNECTION_SPECIFIER, ...extraSpecifiers }
  const tried = []
  for (const candidate of collectCandidates()) {
    const urls = resolveAll(candidate.root, specifiers)
    if (urls) return { ...urls, root: candidate.root, reason: candidate.reason }
    tried.push(candidate.root)
  }
  return { tried }
}

// The shape of the installed service, as capability facts (never a version).
export function hostShape(connectionModule) {
  const registryClass = typeof connectionModule.ConnectionAuthentication === 'function'
  const constructorArity = connectionModule.HostConnectionService.length
  const usesCredentialRegistry = registryClass && constructorArity !== 3
  return {
    usesCredentialRegistry,
    registryClass,
    constructorArity,
    driver: usesCredentialRegistry ? 'connection.authentication' : 'browserAuth argument',
  }
}

// Build a real HostConnectionService over a real cordis Context — the caller's
// own when it already provided services on it (or needs to keep using it),
// otherwise a fresh root Context.
//
// `auth` is the harness' own credential owner with the host's contract:
// `isAuthenticated(request, secure)` for version-1 browser sessions and
// `authenticateApi(request, secure)` returning the operator id of a version-2
// cookie. On the registry generation those two answers are translated into
// Peers exactly as the host's own token provider does (a browser session
// speaks for the service's owner Peer, an API credential for the Peer minted
// with it), which is why `mintOperatorPeer` and `apiPeers` are returned.
export function createHostConnection({ cordis, connection: connectionModule, auth, webServer, context }) {
  const shape = hostShape(connectionModule)
  const ctx = context || new cordis.Context()
  if (webServer !== undefined) ctx.provide('webServer', webServer)
  const apiPeers = new Map()
  let service
  if (shape.usesCredentialRegistry) {
    const authentication = new connectionModule.ConnectionAuthentication(ctx)
    authentication.register({
      authenticate(request) {
        const secure = ctx.get('webServer')?.protocol === 'https:'
        if (auth.isAuthenticated(request, secure)) return service.browserPeer
        const id = auth.authenticateApi(request, secure)
        return id === undefined ? undefined : apiPeers.get(id)
      },
    })
    service = new connectionModule.HostConnectionService(ctx, [])
  } else {
    service = new connectionModule.HostConnectionService(ctx, [], auth)
    service.browserAuth = auth
  }
  // Mint the Peer a version-2 credential speaks for, through whichever peer
  // factory the installed service publishes. On the registry generation the
  // provider hands that Peer back, so the harness must keep the map itself.
  function mintOperatorPeer() {
    if (typeof service.publishPeer === 'function') return service.publishPeer('none')
    const peer = service.createPeer({ principal: { kind: 'owner' } })
    apiPeers.set(peer.id, peer)
    return peer.id
  }
  return {
    ctx,
    connection: service,
    mintOperatorPeer,
    apiPeers,
    usesCredentialRegistry: shape.usesCredentialRegistry,
    shape,
  }
}
