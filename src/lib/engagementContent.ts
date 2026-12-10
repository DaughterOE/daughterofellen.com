export { partnershipTypes, enquiryLabels, enquirySchema } from "../../supabase/functions/_shared/enquirySchema";
export type { EnquiryPayload } from "../../supabase/functions/_shared/enquirySchema";

export const givingAreas = ["Community Support", "Inclusive Education", "DOE Access Fund", "General Organisational Support"] as const;
export const givingFrequencies = ["One-time", "Monthly"] as const;
export const giving = {
  paymentUrl: null as string | null,
  accountStatus: "Online giving is being set up. To give now, email info@daughterofellen.org and our team will share DOE's official organisational account details.",
  footer: "Secure payment processing · Organisational account · Appropriate donation acknowledgement",
};
export const partnerDownloads = [
  { title: "Corporate Profile", href: "/documents/doe-corporate-profile-placeholder.pdf" },
  { title: "Impact Summary", href: "/documents/doe-impact-summary-placeholder.pdf" },
];
export const tanaa = {
  title: "TANAA 1.0", label: "DAUGHTER OF ELLEN PRESENTS",
  subtitle: "The African Neurodiversity and Accessibility Assembly",
  theme: "The Future of Development Is Inclusive: Disability, Innovation and Human Capital.",
  tagline: "Beyond Awareness. Into Action.", location: "LAGOS · ABUJA · 2027",
  prospectus: null as string | null,
};