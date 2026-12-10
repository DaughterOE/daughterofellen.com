import { z } from "zod";
const plain = (max: number) => z.string().trim().max(max).regex(/^[^\x00-\x08\x0b\x0c\x0e-\x1f\x7f<>]*$/, "Use plain text without markup.");
export const legacyFormSchema = z.object({
  id: z.string().uuid(),
  formSource: z.enum(["contact", "newsletter", "access-fund-enquiry", "tende-community", "conference-registration"]),
  fullName: plain(200).min(1), email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).regex(/^[+0-9 ()\-.]*$/).nullable().optional(),
  subject: plain(200).nullable().optional(), message: plain(2000).nullable().optional(),
  website: z.string().max(0, "Please leave the website field empty.").default(""),
  extra: z.object({
    location: plain(150).optional(), whatsapp: plain(40).optional(),
    categories: z.array(plain(200).min(1)).min(1).max(10).optional(), otherCategory: plain(200).optional(),
    requiresAccessibilitySupport: z.boolean().optional(), accessibilityDetails: plain(1000).optional(),
    awarenessSource: plain(200).optional(), awarenessOther: plain(200).optional(),
    confirmsAttendance: z.boolean().optional(), agreesToUpdates: z.boolean().optional(), consentsToContact: z.boolean().optional(),
  }).strict().optional(),
}).strict().superRefine((data, ctx) => {
  if (["contact", "access-fund-enquiry"].includes(data.formSource) && !data.message?.trim()) ctx.addIssue({ code: "custom", path: ["message"], message: "Enter a message." });
  if (data.formSource === "conference-registration" && (!data.extra?.categories?.length || !data.extra?.confirmsAttendance || !data.phone)) ctx.addIssue({ code: "custom", path: ["extra"], message: "Complete the registration fields." });
});