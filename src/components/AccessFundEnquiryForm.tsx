import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useFormFeedback } from "@/hooks/useFormFeedback";
import { submitForm } from "@/lib/submitForm";

export default function AccessFundEnquiryForm() {
  const [loading, setLoading] = useState(false);
  const a11y = useFormFeedback();
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (loading || !a11y.validate(form)) return;
    const data = new FormData(form);
    setLoading(true);
    try {
      const result = await submitForm({
        formSource: "access-fund-enquiry",
        subject: "Access Fund Enquiry",
        fullName: String(data.get("name") ?? "").trim(),
        email: String(data.get("email") ?? "").trim(),
        phone: String(data.get("phone") ?? "").trim() || null,
        message: String(data.get("message") ?? "").trim(),
      });
      if (!result.ok) {
        a11y.setStatus("Your enquiry could not be sent. Please try again or email info@daughterofellen.org.");
        return;
      }
      form.reset();
      a11y.setStatus("Thank you. DOE has received your Access Fund enquiry. This is not an application for funding.");
    } catch {
      a11y.setStatus("Your enquiry could not be sent. Please try again or email info@daughterofellen.org.");
    } finally {
      setLoading(false);
    }
  };

  return <form noValidate onSubmit={handleSubmit} aria-label="Access Fund enquiry" className="mt-8 max-w-2xl space-y-6">
    <div><Label htmlFor="access-fund-name">Name (required)</Label><Input id="access-fund-name" name="name" autoComplete="name" maxLength={200} required pattern=".*\S.*" {...a11y.field("access-fund-name")} className="mt-2" />{a11y.error("access-fund-name")}</div>
    <div><Label htmlFor="access-fund-email">Email (required)</Label><Input id="access-fund-email" name="email" type="email" maxLength={255} autoComplete="email" required {...a11y.field("access-fund-email")} className="mt-2" />{a11y.error("access-fund-email")}</div>
    <div><Label htmlFor="access-fund-phone">Phone (optional)</Label><Input id="access-fund-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" {...a11y.field("access-fund-phone")} className="mt-2" />{a11y.error("access-fund-phone")}</div>
    <div><Label htmlFor="access-fund-message">Message (required)</Label><Textarea id="access-fund-message" name="message" rows={4} maxLength={2000} required {...a11y.field("access-fund-message")} className="mt-2" />{a11y.error("access-fund-message")}</div>
    <Button type="submit" disabled={loading}>{loading ? "Sending..." : "Send enquiry"}</Button>
    {a11y.feedback}
  </form>;
}