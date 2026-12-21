// Shared paths + per-user configuration for the DhakaFlix helper workers.
// The packaged launcher sets DFX_DATA_DIR / DFX_CACHE_DIR (portable mode points
// them at <app>\data). Without them (development) the original locations are used.
// No gateway address is built in: it comes from config.json, written by the launcher's first-run setup.
// TMDB credentials: the user's own from config.json, else DFX_TMDB_READ_TOKEN / DFX_TMDB_API_KEY, which the
// packaged launcher sets from its built-in credentials (environment only; never logged or written to disk).
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const envDir = (k) => String(process.env[k] || "").trim();

export const DATA_DIR = envDir("DFX_DATA_DIR") || path.join(process.env.LOCALAPPDATA || os.tmpdir(), "DhakaFlixMPV");
export const CACHE_DIR = envDir("DFX_CACHE_DIR") || path.join(os.tmpdir(), "dhakaflix_cache");
export const CONFIG_PATH = path.join(DATA_DIR, "config.json");
export const PACKAGED = !!process.env.DFX_PACKAGED;

// Test isolation: test-only builds and the fixture tests set DFX_TEST_GUARD=1. Every helper then refuses to start
// when its data or cache folder is (inside) a real installed data folder: %LOCALAPPDATA%\OrbitPlayer, the folder of the
// previous product name (SamOnlineMPV, kept as SamOnlineMPV.migrated after the one-time migration) or a staging copy
// (OrbitPlayer.migrating). The -Test folders of test builds are not real data. The launcher uses the same rule.
export const TEST_GUARD = process.env.DFX_TEST_GUARD === "1";
const REAL_DATA_RE = /^(orbitplayer|samonlinempv)(?!-test)/;
export function isRealUserData(dir) {
  const la = String(process.env.LOCALAPPDATA || "").trim();
  if (!la || !dir) return false;
  const base = path.resolve(la).toLowerCase() + path.sep;
  const full = path.resolve(dir).toLowerCase() + path.sep;
  if (!full.startsWith(base)) return false;
  return REAL_DATA_RE.test(full.slice(base.length).split(path.sep)[0]);
}
if (TEST_GUARD && (isRealUserData(DATA_DIR) || isRealUserData(CACHE_DIR))) {
  console.error(`TEST GUARD: refusing to use the real data folder (${DATA_DIR} / ${CACHE_DIR})`);
  process.exit(86);
}

// ---- per-gateway index and homepage folders ----
// cache\indexes\<gateway-key>\  search_index.tsv, index_meta.json, search_index.tsv.bak (indexer_tsv.mjs)
// home\<gateway-key>\            homepage data and its scan cache (home_builder.mjs)
// The key comes from the gateway URL by plain text rules (no hashing) so dhakaflix.lua (gateway_key) computes the
// same value: lower case; scheme dropped ("https_" prefix for https); every run of characters other than a-z 0-9 . -
// becomes "_"; leading/trailing . _ - trimmed; at most 80 characters. http://192.168.1.10/ -> 192.168.1.10
// An index is only used for the exact gateway URL recorded in its own index_meta.json.
export function gatewayKey(url) {
  const m = String(url || "").trim().toLowerCase().match(/^(https?):\/\/(.+)$/);
  if (!m) return "";
  let key = (m[1] === "https" ? "https_" : "") + m[2].replace(/[^a-z0-9.-]+/g, "_");
  key = key.replace(/^[._-]+/, "").replace(/[._-]+$/, "");
  return key.slice(0, 80).replace(/[._-]+$/, "");
}
export const INDEXES_DIR = path.join(CACHE_DIR, "indexes");
export const HOME_ROOT = path.join(DATA_DIR, "home");
// 0.1.0 kept one index directly in the cache folder; indexer_tsv.mjs migrates it into its gateway folder
export const LEGACY_TSV = path.join(CACHE_DIR, "search_index.tsv");
export const LEGACY_META = path.join(CACHE_DIR, "index_meta.json");
// Written by the player script while a video plays; the indexer pauses its refresh meanwhile.
export const PLAYBACK_STATE = path.join(CACHE_DIR, "playback_state.json");
export function indexPaths(gatewayUrl) {
  const key = gatewayKey(gatewayUrl);
  const dir = path.join(INDEXES_DIR, key || "_none");
  const tsv = path.join(dir, "search_index.tsv");
  return { key, dir, tsv, meta: path.join(dir, "index_meta.json"), bak: tsv + ".bak", lock: path.join(dir, "indexer.lock") };
}
export function homeDir(gatewayUrl) {
  return envDir("DFX_HOME_DIR") || path.join(HOME_ROOT, gatewayKey(gatewayUrl) || "_none");
}

export function loadConfig() {
  let c = {};
  try {
    c = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8").replace(/^\uFEFF/, "")) || {};
  } catch {
    c = {};
  }
  let gatewayUrl = String(c.gatewayUrl || "").trim();
  if (gatewayUrl && !gatewayUrl.endsWith("/")) gatewayUrl += "/";
  return {
    gatewayUrl,
    tmdbReadToken: String(c.tmdbReadToken || "").trim() || envDir("DFX_TMDB_READ_TOKEN"),
    tmdbApiKey: String(c.tmdbApiKey || "").trim() || envDir("DFX_TMDB_API_KEY"),
    openSubtitlesApiKey: envDir(["DFX", "OPENSUBTITLES", "API", "KEY"].join("_")),
    serverHosts: Array.isArray(c.serverHosts) ? c.serverHosts.map((h) => String(h).trim().toLowerCase()).filter(Boolean) : [],
  };
}
