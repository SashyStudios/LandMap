// MineSeeker photo drop
// A tiny Cloudflare Worker that holds a shared pin's photo for 30 days so the person who opens
// the link gets the pin and the photo together. It uses Workers KV on the free plan.
//
// POST /p          upload one JPEG (the request body), returns { "id": "...", "days": 30 }
// GET  /p/<id>     returns that JPEG, or 404 if it has expired or never existed
//
// Safety limits: JPEG only, 600 KB at most, 60 uploads per address per day, only the MineSeeker
// web address may upload from a browser, and every photo deletes itself after 30 days.
// The id is 16 random letters and numbers, so it cannot be guessed. Anyone who has the link can
// see the photo until it expires.

const ALLOW_ORIGIN = "https://sashystudios.github.io";
const MAX_BYTES = 600 * 1024;
const TTL_SECONDS = 30 * 24 * 60 * 60;
const IP_DAILY_LIMIT = 60;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function cors(extra) {
  return Object.assign({
    "Access-Control-Allow-Origin": ALLOW_ORIGIN,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  }, extra || {});
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: cors({ "Content-Type": "application/json" }) });
}

function newId() {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  let s = "";
  for (let i = 0; i < b.length; i++) s += ALPHABET[b[i] % ALPHABET.length];
  return s;
}

function isJpeg(buf) {
  if (buf.byteLength < 3) return false;
  const u = new Uint8Array(buf, 0, 3);
  return u[0] === 0xFF && u[1] === 0xD8 && u[2] === 0xFF;
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);

      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors() });

      if (url.pathname === "/" && request.method === "GET") {
        return new Response("MineSeeker photo drop is running.", { status: 200, headers: cors({ "Content-Type": "text/plain" }) });
      }

      // Fetch a photo
      const m = /^\/p\/([A-Za-z0-9]{16})$/.exec(url.pathname);
      if (m && request.method === "GET") {
        const v = await env.PHOTOS.get("ph:" + m[1], { type: "arrayBuffer" });
        if (!v) return json({ error: "not found" }, 404);
        return new Response(v, {
          status: 200,
          headers: cors({ "Content-Type": "image/jpeg", "Cache-Control": "private, max-age=3600", "X-Content-Type-Options": "nosniff" })
        });
      }

      // Upload a photo
      if (url.pathname === "/p" && request.method === "POST") {
        if (request.headers.get("Origin") !== ALLOW_ORIGIN) return json({ error: "forbidden" }, 403);

        const ip = request.headers.get("CF-Connecting-IP") || "unknown";
        const day = new Date().toISOString().slice(0, 10);
        const ipKey = "ip:" + day + ":" + ip;
        const used = parseInt((await env.PHOTOS.get(ipKey)) || "0", 10) || 0;
        if (used >= IP_DAILY_LIMIT) return json({ error: "limit" }, 429);

        const declared = parseInt(request.headers.get("Content-Length") || "0", 10);
        if (declared > MAX_BYTES) return json({ error: "too big" }, 413);

        const buf = await request.arrayBuffer();
        if (buf.byteLength === 0) return json({ error: "empty" }, 400);
        if (buf.byteLength > MAX_BYTES) return json({ error: "too big" }, 413);
        if (!isJpeg(buf)) return json({ error: "jpeg only" }, 415);

        const id = newId();
        await env.PHOTOS.put("ph:" + id, buf, { expirationTtl: TTL_SECONDS });
        await env.PHOTOS.put(ipKey, String(used + 1), { expirationTtl: 2 * 24 * 60 * 60 });
        return json({ id: id, days: 30 }, 200);
      }

      return json({ error: "not found" }, 404);
    } catch (e) {
      // For example, the free daily limit on writes has been used up. The app then shares without the photo.
      return json({ error: "busy" }, 503);
    }
  }
};
