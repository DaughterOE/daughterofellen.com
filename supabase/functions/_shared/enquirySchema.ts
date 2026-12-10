import { z } from "zod";

export const partnershipTypes = ["Corporate Partnerships", "Government & Policy", "Education & Research", "Development Organisations", "Technology & Innovation", "Community & Civil Society"] as const;
export const enquirySources = ["partnership-enquiry", "tanaa-sponsorship", "tanaa-speaker", "tanaa-delegate", "media-enquiry", "complaints-feedback", "accessibility-report"] as const;
export const enquiryLabels: Record<(typeof enquirySources)[number], string> = {
  "partnership-enquiry": "Partnership enquiry", "tanaa-sponsorship": "TANAA sponsorship enquiry",
  "tanaa-speaker": "TANAA speaker expression of interest", "tanaa-delegate": "TANAA delegate interest",
  "media-enquiry": "Media enquiry", "complaints-feedback": "Confidential complaints and feedback", "accessibility-report": "Accessibility problem report",
};
const shortText = z.string().trim().min(1, "This field is required.").max(200, "Use 200 characters or fewer.").regex(/^[^\x00-\x1f\x7f<>]+$/, "Use plain text without markup or control characters.");
export const enquirySchema = z.object({
  id: z.string().uuid(),
  source: z.enum(enquirySources),
  website: z.string().max(0, "Leave the website field empty.").default(""),
  organisation: shortText.or(z.literal("")).default(""),
  contactName: shortText,
  email: z.string().trim().email("Enter a valid email address.").max(255),
  phone: z.string().trim().max(40).regex(/^[+0-9 ()\-.]*$/, "Enter a valid phone number.").default(""),
  partnershipType: z.enum(partnershipTypes).optional(),
  message: z.string().trim().min(1, "Enter a message.").max(2000, "Use 2,000 characters or fewer.").regex(/^[^\x00-\x08\x0b\x0c\x0e-\x1f\x7f]*$/, "Remove unsupported control characters."),
}).strict().superRefine((data, context) => {
  if (data.source === "partnership-enquiry") {
    if (!data.organisation) context.addIssue({ code: z.ZodIssueCode.custom, path: ["organisation"], message: "Enter your organisation." });
    if (!data.phone) context.addIssue({ code: z.ZodIssueCode.custom, path: ["phone"], message: "Enter your phone number." });
    if (!data.partnershipType) context.addIssue({ code: z.ZodIssueCode.custom, path: ["partnershipType"], message: "Choose a partnership type." });
  }
  if (data.source === "tanaa-sponsorship" && !data.organisation) context.addIssue({ code: z.ZodIssueCode.custom, path: ["organisation"], message: "Enter your organisation." });
});
export type EnquiryPayload = z.infer<typeof enquirySchema>;

export function ownerEnquiryBody(source: EnquiryPayload["source"], contactName: string, email: string, phone: string, message: string) {
  if (source === "complaints-feedback") return "A confidential complaint or feedback submission has been received. Sign in to the protected DOE submissions inbox to review it. Personal details and complaint content are not included in email notifications.";
  return `Name: ${contactName}\nEmail: ${email}\nPhone: ${phone || "Not supplied"}\n\n${message}`;
}