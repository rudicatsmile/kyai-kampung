const DEFAULT_WINDOW_MS = 10 * 60 * 1000; // 10 menit
const DEFAULT_MAX_REQUESTS = 5;

const requestLogByKey = new Map<string, number[]>();

export function extractClientIp(headerStore: Headers): string {
  const forwarded = headerStore.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headerStore.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

export function checkRateLimit(
  bucket: string,
  ip: string,
  options?: {
    windowMs?: number;
    maxRequests?: number;
    now?: number;
  }
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const windowMs = options?.windowMs ?? DEFAULT_WINDOW_MS;
  const maxRequests = options?.maxRequests ?? DEFAULT_MAX_REQUESTS;
  const now = options?.now ?? Date.now();
  const key = `${bucket}:${ip}`;

  const cutoff = now - windowMs;
  const recent = (requestLogByKey.get(key) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    requestLogByKey.set(key, recent);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  const updated = [...recent, now];
  requestLogByKey.set(key, updated);
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - updated.length),
    retryAfterSeconds: 0,
  };
}

export function resetRateLimitStore() {
  requestLogByKey.clear();
}
