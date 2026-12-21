/**
 * Coach Rise — Rate Limit Adapter
 *
 * Development / Single-Instance Fallback:
 * Uses an in-memory sliding window map (5 requests per 10 minutes per IP).
 *
 * Production Multi-Instance / Serverless Note:
 * In-memory maps do NOT share state across serverless functions or multiple
 * containers. For multi-instance production deployments, replace or back this
 * adapter with a distributed store (e.g. Upstash Redis via @upstash/ratelimit)
 * or edge WAF rate limiting (Cloudflare / Vercel Firewall).
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const buckets = new Map();

export async function checkRateLimit(clientKey) {
  const key = clientKey || "unknown";
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  const existing = buckets.get(key) || [];
  const recent = existing.filter((ts) => ts > windowStart);

  if (recent.length >= MAX_REQUESTS) {
    buckets.set(key, recent);
    return {
      allowed: false,
      remaining: 0,
    };
  }

  recent.push(now);
  buckets.set(key, recent);

  // Opportunistic cleanup to keep memory bounded
  if (buckets.size > 500) {
    for (const [k, timestamps] of buckets.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) buckets.delete(k);
      else buckets.set(k, active);
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS - recent.length),
  };
}
