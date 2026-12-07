import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { requireUser, jsonResponse } from "../_shared/auth.ts";
import { sendEmail } from "../_shared/resend.ts";
import { UUID_RE } from "../_shared/tto_access.ts";
import { newWorkerToken, hashWorkerToken } from "../_shared/worker-signoff.ts";

const originAllowed = /^(https:\/\/([a-z0-9-]+\.)*(lovable\.app|lovableproject\.com|temptic\.net)|http:\/\/localhost(:\d+)?)$/i;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "Use POST" }, 405, corsHeaders);
  const auth = await requireUser(req, corsHeaders);
  if (auth instanceof Response) return auth;
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return jsonResponse({ error: "Sign-off service unavailable" }, 503, corsHeaders);
  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const limited = await admin.rpc("check_rate_limit", { _key: `worker-signoff-send:${auth.user.id}`, _max_requests: 5, _window_seconds: 600 });
  if (limited.error) return jsonResponse({ error: "Sign-off service unavailable" }, 503, corsHeaders);
  if (limited.data) return jsonResponse({ error: "Too many link requests. Try again later." }, 429, corsHeaders);
  let body: Record<string, unknown>;
  try { const text = await req.text(); if (text.length > 4096) throw new Error(); body = JSON.parse(text); } catch { return jsonResponse({ error: "Invalid request" }, 400, corsHeaders); }
  const ticketId = typeof body?.time_ticket_id === "string" ? body.time_ticket_id : "";
  if (!UUID_RE.test(ticketId)) return jsonResponse({ error: "Choose a time ticket" }, 400, corsHeaders);
  const origin = typeof body.app_origin === "string" && originAllowed.test(body.app_origin) ? body.app_origin : "https://temptic.net";
  const token = newWorkerToken();
  const issued = await admin.rpc("issue_tto_worker_signoff", { _ticket_id: ticketId, _actor_id: auth.user.id, _token_hash: await hashWorkerToken(token) });
  if (issued.error) return jsonResponse({ error: issued.error.message }, issued.error.code === "42501" ? 403 : 409, corsHeaders);
  const link = issued.data;
  const account = await admin.auth.admin.getUserById(link.worker_user_id);
  const user = account.data?.user;
  const verified = !account.error && user?.email_confirmed_at && user.email?.toLowerCase() === String(link.email).toLowerCase();
  let sent = false;
  if (verified && user?.email) {
    try {
      // Fragment keeps the secret out of server request paths and referrers.
      const href = `${origin}/worker/sign-off#${token}`;
      const result = await sendEmail({
        to: user.email,
        subject: `Confirm your time for ${link.work_date}`,
        text: `Please sign in to your worker account and review your time for ${link.work_date}: ${href}\nThis link expires in 72 hours. Supervisor approval remains separate.`,
        html: `<p>Review your time for ${link.work_date}.</p><p><a href="${href}">Open worker sign-off</a></p><p>Sign in to your assigned worker account. This link expires in 72 hours. Supervisor approval remains separate.</p>`,
      });
      sent = result.ok;
    } catch { sent = false; }
  }
  const finalized = await admin.rpc("finish_tto_worker_signoff_delivery", { _link_id: link.link_id, _actor_id: auth.user.id, _sent: sent });
  if (finalized.error) return jsonResponse({ error: "Could not record link delivery. Ask the agency to resend." }, 503, corsHeaders);
  if (!sent) return jsonResponse({ error: verified ? "Email could not be delivered. Please try again." : "The worker needs a confirmed account email matching their worker record." }, verified ? 502 : 409, corsHeaders);
  return jsonResponse({ ok: true }, 200, corsHeaders);
});