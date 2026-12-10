import { supabase } from "@/integrations/supabase/client";
import { legacyFormSchema } from "../../supabase/functions/_shared/legacyFormSchema";

export type FormPayload = {
  formSource: string;
  fullName: string;
  email: string;
  phone?: string | null;
  subject?: string | null;
  message?: string | null;
  extra?: Record<string, any>;
};

/**
 * Stores submission in contact_submissions and triggers
 * confirmation email to the user + notification email to info@daughterofellen.org
 * via Resend.
 */
export async function submitForm(payload: FormPayload): Promise<{ ok: boolean; error?: string }> {
  const parsed = legacyFormSchema.safeParse({ ...payload, id: crypto.randomUUID(), website: "" });
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check your details." };
  const { data, error } = await supabase.functions.invoke("submit-website-form", { body: parsed.data });
  if (error || !data?.ok) return { ok: false, error: "Your submission could not be saved." };

  // Fire-and-forget: send confirmation to submitter + notification to info@
  void supabase.functions.invoke("send-form-emails", {
    body: {
      formSource: payload.formSource,
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone || undefined,
      subject: payload.subject || undefined,
      message: payload.message || undefined,
      extra: payload.extra,
      submissionId: data.id,
    },
  });

  return { ok: true };
}
