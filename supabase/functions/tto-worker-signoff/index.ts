import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { requireUser, jsonResponse } from "../_shared/auth.ts";
import { WORKER_TOKEN_RE, hashWorkerToken, safeWorkerSignoffView } from "../_shared/worker-signoff.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "Use POST" }, 405, corsHeaders);
  const auth = await requireUser(req, corsHeaders);
  if (auth instanceof Response) return auth;
  let body: Record<string, unknown>;
  try { const text = await req.text(); if (text.length > 4096) throw new Error(); body = JSON.parse(text); } catch { return jsonResponse({ error: "Invalid request" }, 400, corsHeaders); }
  const token = typeof body?.token === "string" ? body.token : "";
  if (!WORKER_TOKEN_RE.test(token) || !["view", "approve"].includes(String(body.action))) return jsonResponse({ error: "Invalid sign-off link" }, 400, corsHeaders);
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return jsonResponse({ error: "Sign-off service unavailable" }, 503, corsHeaders);
  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const limited = await admin.rpc("check_rate_limit", { _key: `worker-signoff:${auth.user.id}`, _max_requests: 30, _window_seconds: 600 });
  if (limited.error) return jsonResponse({ error: "Sign-off service unavailable" }, 503, corsHeaders);
  if (limited.data) return jsonResponse({ error: "Too many attempts. Try again later." }, 429, corsHeaders);
  const result = await admin.rpc("act_tto_worker_signoff", { _token_hash: await hashWorkerToken(token), _actor_id: auth.user.id, _approve: body.action === "approve" });
  if (result.error) return jsonResponse({ error: result.error.message }, result.error.code === "42501" ? 403 : 409, corsHeaders);
  return jsonResponse(safeWorkerSignoffView(result.data), 200, { ...corsHeaders, "Cache-Control": "private, no-store" });
});