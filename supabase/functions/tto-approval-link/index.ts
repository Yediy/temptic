// tto-approval-link: the signed-in contract supervisor views a time ticket through
// their emailed one-time link and approves or rejects it. All checks and writes
// happen in the service-only act_tto_supervisor_link RPC.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";
import { withSentry } from "../_shared/sentry.ts";
import { requireUser, jsonResponse } from "../_shared/auth.ts";

const Body = z.object({
  token: z.string().regex(/^[A-Za-z0-9_-]{40,64}$/),
  action: z.enum(["view", "approve", "reject"]),
  comment: z.string().max(1000).optional(),
});

async function sha256(s: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join("");
}

Deno.serve(withSentry("tto-approval-link", async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "Method not allowed", code: "bad_request" }, 405, corsHeaders);
  const auth = await requireUser(req, corsHeaders);
  if (auth instanceof Response) return auth;

  let raw: unknown;
  try { const text = await req.text(); if (text.length > 4096) throw new Error(); raw = JSON.parse(text); } catch { return jsonResponse({ error: "Invalid request", code: "bad_request" }, 400, corsHeaders); }
  const parsed = Body.safeParse(raw);
  if (!parsed.success) return jsonResponse({ error: "Invalid link", code: "bad_request" }, 400, corsHeaders);
  const { token, action } = parsed.data;
  const comment = parsed.data.comment?.trim() ?? "";
  if (action === "reject" && !comment) return jsonResponse({ error: "A reason is required to reject", code: "bad_request" }, 400, corsHeaders);

  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return jsonResponse({ error: "Approval service unavailable" }, 503, corsHeaders);
  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

  const limited = await admin.rpc("check_rate_limit", { _key: `supervisor-link:${auth.user.id}`, _max_requests: 30, _window_seconds: 600 });
  if (limited.error) return jsonResponse({ error: "Approval service unavailable" }, 503, corsHeaders);
  if (limited.data) return jsonResponse({ error: "Too many attempts. Try again later." }, 429, corsHeaders);

  const result = await admin.rpc("act_tto_supervisor_link", {
    _token_hash: await sha256(token), _actor_id: auth.user.id, _action: action, _comment: comment || null,
    _ip: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
    _user_agent: req.headers.get("user-agent")?.slice(0, 500) ?? null,
  });
  if (result.error) return jsonResponse({ error: result.error.message, code: result.error.code === "42501" ? "forbidden" : "conflict" }, result.error.code === "42501" ? 403 : 409, corsHeaders);
  return jsonResponse(result.data, 200, { ...corsHeaders, "Cache-Control": "private, no-store" });
}));
