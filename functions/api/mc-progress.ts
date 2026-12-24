// Cloudflare Pages Function: private, per-person progress for /mere-christianity.
//
// Sign-in is handled by Cloudflare Access in front of this route. Every request must carry
// a valid Access token (Cf-Access-Jwt-Assertion header or CF_Authorization cookie); the token's
// signature, audience, issuer and expiry are checked here, and progress is stored in KV under
// a hash of the signed-in email. There is no endpoint that lists or reads anyone else's data.
//
// Required configuration (see MERE_CHRISTIANITY.md):
//   KV binding         MC_PROGRESS
//   Env variable       ACCESS_TEAM_DOMAIN   e.g. https://yourteam.cloudflareaccess.com
//   Env variable       ACCESS_AUD           the Access application's Audience (AUD) tag

interface KV {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

export interface Env {
  MC_PROGRESS?: KV;
  ACCESS_TEAM_DOMAIN?: string;
  ACCESS_AUD?: string;
}

interface Context {
  request: Request;
  env: Env;
}

interface Jwk {
  kid?: string;
  kty?: string;
  n?: string;
  e?: string;
}

const MAX_BYTES = 100_000;
const CERT_TTL_MS = 60 * 60 * 1000;
let certCache: { team: string; keys: Jwk[]; at: number } | null = null;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

function b64urlToBytes(s: string): Uint8Array<ArrayBuffer> {
  const pad = s.length % 4 === 2 ? "==" : s.length % 4 === 3 ? "=" : "";
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + pad);
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function decodePart(s: string): Record<string, unknown> | null {
  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(b64urlToBytes(s)));
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function readToken(request: Request): string | null {
  const header = request.headers.get("Cf-Access-Jwt-Assertion");
  if (header) return header;
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)CF_Authorization=([^;]+)/);
  return match ? match[1] : null;
}

async function getKeys(team: string, force = false): Promise<Jwk[]> {
  if (!force && certCache && certCache.team === team && Date.now() - certCache.at < CERT_TTL_MS) {
    return certCache.keys;
  }
  const res = await fetch(`${team}/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error(`certs ${res.status}`);
  const body = (await res.json()) as { keys?: Jwk[] };
  const keys = Array.isArray(body.keys) ? body.keys : [];
  certCache = { team, keys, at: Date.now() };
  return keys;
}

/** Returns the verified, lower-cased email of the signed-in person, or null. */
export async function verifiedEmail(request: Request, env: Env): Promise<string | null> {
  const token = readToken(request);
  if (!token || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [h, p, sig] = parts;
  const header = decodePart(h);
  const payload = decodePart(p);
  if (!header || !payload || header.alg !== "RS256" || typeof header.kid !== "string") return null;

  const team = env.ACCESS_TEAM_DOMAIN.replace(/\/+$/, "");
  let keys = await getKeys(team);
  let jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) {
    keys = await getKeys(team, true); // keys rotate; refetch once
    jwk = keys.find((k) => k.kid === header.kid);
  }
  if (!jwk || jwk.kty !== "RSA" || !jwk.n || !jwk.e) return null;

  const key = await crypto.subtle.importKey(
    "jwk",
    { kty: "RSA", n: jwk.n, e: jwk.e, alg: "RS256", ext: true },
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["verify"],
  );
  const ok = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    key,
    b64urlToBytes(sig),
    new TextEncoder().encode(`${h}.${p}`),
  );
  if (!ok) return null;

  const now = Math.floor(Date.now() / 1000);
  if (typeof payload.exp !== "number" || payload.exp < now) return null;
  if (typeof payload.nbf === "number" && payload.nbf > now + 60) return null;
  const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!aud.includes(env.ACCESS_AUD)) return null;
  if (payload.iss !== team) return null;
  if (typeof payload.email !== "string" || !payload.email) return null;
  return payload.email.toLowerCase();
}

async function storageKey(email: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `progress:${hex}`;
}

async function authorize(context: Context): Promise<{ email: string; key: string; kv: KV } | Response> {
  const { request, env } = context;
  if (!env.MC_PROGRESS || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) {
    return json({ error: "not_configured" }, 503);
  }
  let email: string | null;
  try {
    email = await verifiedEmail(request, env);
  } catch {
    return json({ error: "auth_unavailable" }, 503);
  }
  if (!email) return json({ error: "unauthorized" }, 401);
  return { email, key: await storageKey(email), kv: env.MC_PROGRESS };
}

export async function onRequestGet(context: Context): Promise<Response> {
  const auth = await authorize(context);
  if (auth instanceof Response) return auth;
  const raw = await auth.kv.get(auth.key);
  let data: unknown = null;
  if (raw) {
    try {
      data = (JSON.parse(raw) as { data?: unknown }).data ?? null;
    } catch {
      data = null;
    }
  }
  return json({ email: auth.email, data });
}

export async function onRequestPut(context: Context): Promise<Response> {
  const auth = await authorize(context);
  if (auth instanceof Response) return auth;
  const text = await context.request.text();
  if (new TextEncoder().encode(text).length > MAX_BYTES) return json({ error: "too_large" }, 413);
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: "bad_json" }, 400);
  }
  // The page says whose answers it is saving. If someone else has signed in since, refuse.
  const owner = body && typeof body === "object" ? (body as { email?: unknown }).email : undefined;
  if (typeof owner !== "string" || owner.toLowerCase() !== auth.email) return json({ error: "different_account" }, 409);
  const data = body && typeof body === "object" ? (body as { data?: unknown }).data : undefined;
  if (!data || typeof data !== "object" || Array.isArray(data)) return json({ error: "bad_data" }, 400);
  await auth.kv.put(auth.key, JSON.stringify({ data, savedAt: Date.now() }));
  return json({ ok: true });
}
