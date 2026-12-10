import { describe, expect, it } from "vitest";
import { enquirySchema, ownerEnquiryBody } from "../../supabase/functions/_shared/enquirySchema";
import { governancePages } from "@/lib/governance";
import { footerLinks } from "@/lib/institutionalContent";

describe("governance submission rules", () => {
  const input = { id: "ca4508b3-e6ca-403a-8e7e-7817ea901aec", contactName: "Test visitor", email: "visitor@example.org", message: "A report", source: "complaints-feedback" };
  it("accepts complaints without a phone or organisation", () => {
    expect(enquirySchema.safeParse(input).success).toBe(true);
  });
  it("validates media and accessibility reports on the shared server schema", () => {
    for (const source of ["media-enquiry", "accessibility-report"]) {
      expect(enquirySchema.safeParse({ ...input, source }).success).toBe(true);
      expect(enquirySchema.safeParse({ ...input, source, email: "invalid", message: "" }).success).toBe(false);
    }
  });
  it("never includes complaint identity or content in owner notification text", () => {
    const body = ownerEnquiryBody("complaints-feedback", "Private Name", "private@example.org", "+12345678", "Private complaint");
    for (const value of ["Private Name", "private@example.org", "+12345678", "Private complaint"]) expect(body).not.toContain(value);
    expect(body).toContain("protected DOE submissions inbox");
  });
  it("keeps normal media notifications informative", () => {
    expect(ownerEnquiryBody("media-enquiry", "Reporter", "press@example.org", "", "Interview enquiry")).toContain("Interview enquiry");
  });
  it("exposes all seven governance destinations in the footer", () => {
    expect(governancePages).toHaveLength(7);
    for (const page of governancePages) expect(footerLinks.some(link => link.path === page.path)).toBe(true);
  });
});