"use strict";
/**
 * NoorLearn — Gemini server proxy (Vercel serverless function, Node 18+).
 *
 * The browser POSTs { "prompt": "..." } to /api/gemini and receives { "text": "..." }.
 * The API key is read ONLY from the GEMINI_API_KEY environment variable.
 * It is never logged, never returned, and never present in the repo or the page.
 */

const MODEL = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").replace(/[^a-zA-Z0-9._-]/g, "");
const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/";
const MAX_PROMPT_CHARS = 20000;
const MAX_BODY_BYTES = 64 * 1024;
const RATE_LIMIT = 20;                 // requests per IP per window (best-effort, per instance)
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const UPSTREAM_TIMEOUT_MS = 55000;

const hits = new Map(); // ip -> number[] of timestamps

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify(body));
}

function clientIp(req) {
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return fwd || (req.socket && req.socket.remoteAddress) || "unknown";
}

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (!v.length || now - v[v.length - 1] >= RATE_WINDOW_MS) hits.delete(k);
    }
  }
  return false;
}

function sameSite(req) {
  const host = String(req.headers.host || "").toLowerCase();
  const source = req.headers.origin || req.headers.referer;
  if (!source) return true; // non-browser clients: still rate-limited and size-capped
  try {
    return new URL(String(source)).host.toLowerCase() === host;
  } catch (e) {
    return false;
  }
}

function readBody(req) {
  // Vercel pre-parses JSON bodies; fall back to the raw stream otherwise.
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
      return Promise.resolve(req.body);
    }
    const raw = Buffer.isBuffer(req.body) ? req.body.toString("utf8") : String(req.body);
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return Promise.reject(new Error("too_large"));
    try { return Promise.resolve(JSON.parse(raw)); } catch (e) { return Promise.reject(new Error("bad_json")); }
  }
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY_BYTES) { reject(new Error("too_large")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8"))); }
      catch (e) { reject(new Error("bad_json")); }
    });
    req.on("error", () => reject(new Error("bad_json")));
  });
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "Method not allowed." });
  }
  if (!/^application\/json/i.test(String(req.headers["content-type"] || ""))) {
    return send(res, 415, { error: "JSON requests only." });
  }
  if (!sameSite(req)) return send(res, 403, { error: "Request not allowed." });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return send(res, 503, { error: "Gemini is not configured on this server yet." });

  if (rateLimited(clientIp(req))) {
    return send(res, 429, { error: "Too many requests. Please wait a while and try again." });
  }

  let body;
  try {
    body = await readBody(req);
  } catch (e) {
    return send(res, e.message === "too_large" ? 413 : 400, { error: "Invalid request." });
  }

  const keys = body && typeof body === "object" ? Object.keys(body) : [];
  if (keys.length !== 1 || keys[0] !== "prompt" || typeof body.prompt !== "string") {
    return send(res, 400, { error: "Invalid request." });
  }
  const prompt = body.prompt.trim();
  if (!prompt || prompt.length > MAX_PROMPT_CHARS) {
    return send(res, 400, { error: "Prompt is empty or too long." });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const upstream = await fetch(ENDPOINT + MODEL + ":generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 8192 },
      }),
      signal: controller.signal,
    });

    if (upstream.status === 429) return send(res, 429, { error: "AI service is busy. Please try again shortly." });
    if (!upstream.ok) return send(res, 502, { error: "AI service could not complete the request." });

    const data = await upstream.json();
    const cand = data && data.candidates && data.candidates[0];
    const parts = cand && cand.content && Array.isArray(cand.content.parts) ? cand.content.parts : [];
    const text = parts.filter((p) => p && typeof p.text === "string" && !p.thought).map((p) => p.text).join("").trim();
    if (!text) return send(res, 502, { error: "The AI service returned an empty response." });
    return send(res, 200, { text });
  } catch (e) {
    const timedOut = e && e.name === "AbortError";
    return send(res, timedOut ? 504 : 502, { error: timedOut ? "AI service took too long." : "AI service unavailable." });
  } finally {
    clearTimeout(timer);
  }
};
