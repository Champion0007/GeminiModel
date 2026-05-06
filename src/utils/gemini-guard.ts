import crypto from "crypto";

const COOLDOWN_MS = 1500; // global minimum delay between Gemini requests
const DUPLICATE_TTL = 60 * 1000; // 60s dedupe window

let lastCallTs = 0;
const recentHashes = new Map<string, number>();
const inFlight = new Map<string, boolean>();

function now() {
  return Date.now();
}

export function makeRequestHash(payload: string) {
  return crypto.createHash("sha256").update(payload).digest("hex");
}

export function shouldAllowRequest(hash: string) {
  const ts = now();

  // If same request is in-flight, block duplicate
  if (inFlight.has(hash)) {
    return { allow: false, reason: "duplicate_inflight" };
  }

  // Enforce global cooldown
  if (ts - lastCallTs < COOLDOWN_MS) {
    return { allow: false, reason: "cooldown" };
  }

  // Enforce recent duplicate window
  const seen = recentHashes.get(hash);
  if (seen && ts - seen < DUPLICATE_TTL) {
    return { allow: false, reason: "duplicate_recent" };
  }

  return { allow: true };
}

export function markRequestStart(hash: string) {
  inFlight.set(hash, true);
  lastCallTs = now();
  recentHashes.set(hash, lastCallTs);
}

export function markRequestEnd(hash: string) {
  inFlight.delete(hash);
}

// Periodic cleanup for recentHashes to avoid memory growth
setInterval(() => {
  const cutoff = now() - DUPLICATE_TTL * 2;
  for (const [h, t] of recentHashes.entries()) {
    if (t < cutoff) recentHashes.delete(h);
  }
}, DUPLICATE_TTL).unref?.();

export function maskKey(key?: string) {
  if (!key) return null;
  if (key.length <= 8) return key;
  return `${key.slice(0, 4)}...${key.slice(-4)}`;
}

export default {
  makeRequestHash,
  shouldAllowRequest,
  markRequestStart,
  markRequestEnd,
  maskKey
};
