import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { enquiryLabels, enquirySchema, ownerEnquiryBody } from "../_shared/enquirySchema.ts";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
const owner = "info@daughterofellen.org";
const escapeHtml = (text: string) => text.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char] ?? char));

Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Use POST." }, 405);
  let raw: unknown;
  try {
    const text = await req.text();
    if (text.length > 12000) return json({ error: "Submission is too large." }, 413);
    raw = JSON.parse(text);
  } catch { return json({ error: "Invalid JSON." }, 400); }
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) return json({ error: "Check the submitted fields.", fields: parsed.error.flatten().fieldErrors }, 400);
  const data = parsed.data;
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return json({ error: "Enquiries are temporarily unavailable." }, 503);
  const db = createClient(url, key);
  const message = [data.organisation && `Organisation: ${data.organisation}`, data.partnershipType && `Partnership type: ${data.partnershipType}`, data.message].filter(Boolean).join("\n\n");
  const { data: existing, error: lookupError } = await db.from("contact_submissions").select("id,email,full_name,message,form_source").eq("id", data.id).maybeSingle();
  if (lookupError) return json({ error: "Unable to save your enquiry." }, 503);
  if (existing && (existing.email !== data.email || existing.full_name !== data.contactName || existing.message !== message || existing.form_source !== data.source)) return json({ error: "Please send a new enquiry." }, 409);
  if (!existing) {
    const { error } = await db.from("contact_submissions").insert({ id: data.id, full_name: data.contactName, email: data.email, phone: data.phone || null, subject: enquiryLabels[data.source], message, form_source: data.source });
    if (error) return json({ error: "Unable to save your enquiry." }, 503);
  }

  const apiKey = Deno.env.get("RESEND_API_KEY");
  let ownerSent = false;
  let confirmationSent = false;
  if (apiKey) {
    try {
      // This project already uses Resend on the root domain. Never send from an unverified domain.
      const response = await fetch("https://api.resend.com/domains", { headers: { Authorization: `Bearer ${apiKey}` } });
      const domains = response.ok ? await response.json() : null;
      const verified = domains?.data?.some((domain: { name: string; status: string }) => domain.name === "daughterofellen.org" && domain.status === "verified");
      if (verified) {
        const send = async (kind: "owner" | "confirmation", to: string, subject: string, html: string) => {
          const messageId = `${data.id}:${kind}`;
          const { data: sent } = await db.from("email_send_log").select("id").eq("message_id", messageId).eq("status", "sent").maybeSingle();
          if (sent) return true;
          const res = await fetch("https://api.resend.com/emails", {
            method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": messageId },
            body: JSON.stringify({ from: "Daughter of Ellen <info@daughterofellen.org>", to: [to], reply_to: kind === "owner" && data.source !== "complaints-feedback" ? data.email : owner, subject, html }),
          });
          const result = res.ok ? await res.json() : null;
          const success = Boolean(res.ok && result?.id);
          await db.from("email_send_log").insert({ message_id: messageId, template_name: `enquiry-${kind}`, recipient_email: to, status: success ? "sent" : "failed", error_message: success ? null : `Email provider returned ${res.status}`, metadata: { submission_id: data.id, source: data.source, provider_id: result?.id ?? null } });
          return success;
        };
        ownerSent = await send("owner", owner, `New ${enquiryLabels[data.source]}`, `<h1>${escapeHtml(enquiryLabels[data.source])}</h1><pre>${escapeHtml(ownerEnquiryBody(data.source, data.contactName, data.email, data.phone, message))}</pre>`);
        confirmationSent = await send("confirmation", data.email, "DOE has received your enquiry", `<h1>Daughter of Ellen</h1><p>Designed to Include.</p><p>Thank you, ${escapeHtml(data.contactName)}. We have received your ${escapeHtml(enquiryLabels[data.source].toLowerCase())}.</p><p>This is an enquiry or expression of interest, not a confirmed partnership, speaker selection or delegate registration.</p><p>Contact: info@daughterofellen.org</p>`);
      }
    } catch { console.error("Enquiry saved; email delivery could not be completed."); }
  }
  return json({ ok: true, id: data.id, ownerSent, confirmationSent });
});