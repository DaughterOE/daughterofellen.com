import { useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useFormFeedback } from "@/hooks/useFormFeedback";
import { enquiryLabels, enquirySchema, partnershipTypes, type EnquiryPayload } from "@/lib/engagementContent";

export default function EnquiryForm({ source }: { source: EnquiryPayload["source"] }) {
  const [busy, setBusy] = useState(false);
  const [schemaErrors, setSchemaErrors] = useState<Record<string, string>>({});
  const submission = useRef({ id: crypto.randomUUID(), fingerprint: "" });
  const feedback = useFormFeedback();
  const partnership = source === "partnership-enquiry";
  const governance = source === "complaints-feedback" || source === "accessibility-report";
  const organisationRequired = partnership || source === "tanaa-sponsorship";
  const id = (name: string) => `${source}-${name}`;
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    setSchemaErrors({});
    if (!feedback.validate(form)) return;
    const fields = new FormData(form);
    const input = { source, website: String(fields.get("website") ?? ""), organisation: String(fields.get("organisation") ?? ""), contactName: String(fields.get("contactName") ?? ""), email: String(fields.get("email") ?? ""), phone: String(fields.get("phone") ?? ""), message: String(fields.get("message") ?? ""), ...(partnership ? { partnershipType: fields.get("partnershipType") } : {}) };
    const fingerprint = JSON.stringify(input);
    if (submission.current.fingerprint !== fingerprint) submission.current = { id: crypto.randomUUID(), fingerprint };
    const parsed = enquirySchema.safeParse({ ...input, id: submission.current.id });
    if (!parsed.success) {
      const errors = Object.fromEntries(parsed.error.issues.map(issue => [String(issue.path[0]), issue.message]));
      setSchemaErrors(errors);
      document.getElementById(id(Object.keys(errors)[0]))?.focus();
      return;
    }
    setBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("submit-enquiry", { body: parsed.data });
      if (error || !data?.ok) { feedback.setStatus("Your enquiry could not be saved. Please try again or email info@daughterofellen.org."); return; }
      feedback.setStatus(governance ? "Thank you. Your report has been saved in DOE's protected submissions inbox." : data.ownerSent ? "Thank you. Your enquiry has been saved and sent to DOE. This is not a confirmed booking or registration." : "Thank you. Your enquiry has been saved for the DOE team. Email notification is pending; this is not a confirmed booking or registration.");
      form.reset();
      submission.current = { id: crypto.randomUUID(), fingerprint: "" };
    } catch { feedback.setStatus("Your enquiry could not be saved. Please try again or email info@daughterofellen.org."); }
    finally { setBusy(false); }
  };
  const field = (name: string) => ({ ...feedback.field(id(name)), ...(schemaErrors[name] ? { "aria-invalid": true, "aria-describedby": `${id(name)}-schema-error` } : {}) });
  const error = (name: string) => <>{feedback.error(id(name))}{schemaErrors[name] && <p id={`${id(name)}-schema-error`} className="mt-2 text-base text-foreground">{schemaErrors[name]}</p>}</>;
  return <form noValidate aria-label={enquiryLabels[source]} onSubmit={handleSubmit} className="max-w-3xl space-y-6">
    <div className="grid gap-6 sm:grid-cols-2">
      {!governance && <div><Label htmlFor={id("organisation")}>Organisation ({organisationRequired ? "required" : "optional"})</Label><Input id={id("organisation")} name="organisation" autoComplete="organization" maxLength={200} required={organisationRequired} {...field("organisation")} className="mt-2" />{error("organisation")}</div>}
      <div><Label htmlFor={id("contactName")}>Contact name (required)</Label><Input id={id("contactName")} name="contactName" autoComplete="name" required maxLength={200} {...field("contactName")} className="mt-2" />{error("contactName")}</div>
      <div><Label htmlFor={id("email")}>Email (required)</Label><Input id={id("email")} name="email" type="email" autoComplete="email" required maxLength={255} {...field("email")} className="mt-2" />{error("email")}</div>
      <div><Label htmlFor={id("phone")}>Phone ({partnership ? "required" : "optional"})</Label><Input id={id("phone")} name="phone" type="tel" autoComplete="tel" required={partnership} maxLength={40} {...field("phone")} className="mt-2" />{error("phone")}</div>
    </div>
    {partnership && <div><Label htmlFor={id("partnershipType")}>Partnership type (required)</Label><select id={id("partnershipType")} name="partnershipType" required defaultValue="" {...field("partnershipType")} className="mt-2 min-h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground"><option value="" disabled>Select partnership type</option>{partnershipTypes.map(type => <option key={type}>{type}</option>)}</select>{error("partnershipType")}</div>}
    <div><Label htmlFor={id("message")}>{source === "tanaa-speaker" ? "Proposed topic and message" : source === "tanaa-delegate" ? "Your interests and message" : "Message"} (required)</Label><Textarea id={id("message")} name="message" required rows={5} maxLength={2000} {...field("message")} className="mt-2" />{error("message")}</div>
    <Button type="submit" disabled={busy}>{busy ? "Sending..." : governance ? "Submit report" : partnership || source === "tanaa-sponsorship" || source === "media-enquiry" ? "Send enquiry" : "Submit interest"}</Button>
    {feedback.feedback}
  </form>;
}