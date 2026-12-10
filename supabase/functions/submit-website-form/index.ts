import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { legacyFormSchema } from "../_shared/legacyFormSchema.ts";
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Use POST." }, 405);
  let raw: unknown;
  try { const text = await req.text(); if (text.length > 16000) return json({ error: "Too large." }, 413); raw = JSON.parse(text); } catch { return json({ error: "Invalid JSON." }, 400); }
  const parsed = legacyFormSchema.safeParse(raw);
  if (!parsed.success) return json({ error: "Check the submitted fields." }, 400);
  const data = parsed.data;
  const url = Deno.env.get("SUPABASE_URL"), key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return json({ error: "Submissions unavailable." }, 503);
  const db = createClient(url, key);
  const composed = data.message || Object.entries(data.extra ?? {}).map(([k,v])=>`${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`).join("\n") || "(no message)";
  const { data: existing, error: lookupError } = await db.from("contact_submissions").select("id,email,full_name,message,form_source").eq("id", data.id).maybeSingle();
  if (lookupError) return json({ error: "Unable to save." }, 503);
  if (existing && (existing.email !== data.email || existing.full_name !== data.fullName || existing.message !== composed || existing.form_source !== data.formSource)) return json({ error: "Send a new submission." }, 409);
  if (!existing) {
    const { error } = await db.from("contact_submissions").insert({ id: data.id, full_name: data.fullName, email: data.email, phone: data.phone || null, subject: data.subject || null, message: composed, form_source: data.formSource });
    if (error) return json({ error: "Unable to save." }, 503);
  }
  if (data.formSource === "tende-community") {
    const { error } = await db.from("tende_community_signups").upsert({ id: data.id, full_name: data.fullName, email: data.email, phone: data.phone || null, location: data.extra?.location || null, what_brings_you: data.message || null }, { onConflict: "id" });
    if (error) return json({ error: "Community submission unavailable." }, 503);
  }
  if (data.formSource === "conference-registration") {
    const x = data.extra;
    const { error } = await db.from("conference_registrations").upsert({ id: data.id, full_name: data.fullName, email: data.email, phone: data.phone, whatsapp: x?.whatsapp || data.phone, participation_categories: x?.categories, other_category: x?.otherCategory || null, requires_accessibility_support: x?.requiresAccessibilitySupport ?? false, accessibility_details: x?.accessibilityDetails || null, awareness_source: x?.awarenessSource || null, awareness_other: x?.awarenessOther || null, confirms_physical_attendance: x?.confirmsAttendance, agrees_to_updates: x?.agreesToUpdates ?? false, consents_to_contact: x?.consentsToContact ?? false }, { onConflict: "id" });
    if (error) return json({ error: "Registration unavailable." }, 503);
  }
  // Reuse the existing verified-domain, idempotent enquiry mail delivery flow.
  return json({ ok: true, id: data.id });
});