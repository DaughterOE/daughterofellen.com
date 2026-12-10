import { describe, expect, it } from "vitest";
import { enquirySchema, giving, givingAreas, givingFrequencies, partnershipTypes, tanaa } from "@/lib/engagementContent";
import { navigation } from "@/lib/institutionalContent";

const valid = { id: "75e1d1b5-7ad5-47ca-88dc-f665a920a3fe", source: "partnership-enquiry", organisation: "DOE Test Organisation", contactName: "Test Contact", email: "test@example.org", phone: "+2348000000000", partnershipType: "Corporate Partnerships", message: "Please share partnership information." };
describe("partnership and assembly enquiries", () => {
  it("accepts a complete partnership enquiry", () => expect(enquirySchema.safeParse(valid).success).toBe(true));
  for (const field of ["organisation", "contactName", "email", "phone", "message"]) {
    it(`requires partnership ${field}`, () => expect(enquirySchema.safeParse({ ...valid, [field]: "" }).success).toBe(false));
  }
  it("accepts exactly the six approved partnership types", () => {
    expect(partnershipTypes).toHaveLength(6);
    for (const partnershipType of partnershipTypes) expect(enquirySchema.safeParse({ ...valid, partnershipType }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...valid, partnershipType: "Other" }).success).toBe(false);
  });
  it("rejects invalid email and oversized messages", () => {
    expect(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, message: "a".repeat(2001) }).success).toBe(false);
  });
  it("rejects injected markup in name and unknown recipient fields", () => {
    expect(enquirySchema.safeParse({ ...valid, contactName: "<script>test</script>" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, to: "attacker@example.org" }).success).toBe(false);
  });
  it("allows speaker and delegate interest without phone or organisation", () => {
    const { partnershipType, ...base } = valid;
    for (const source of ["tanaa-speaker", "tanaa-delegate"]) expect(enquirySchema.safeParse({ ...base, source, phone: "", organisation: "" }).success).toBe(true);
  });
  it("requires an organisation for sponsorship interest", () => {
    const { partnershipType, ...base } = valid;
    expect(enquirySchema.safeParse({ ...base, source: "tanaa-sponsorship", organisation: "" }).success).toBe(false);
  });
});
describe("pending giving and assembly rules", () => {
  it("offers the four approved giving destinations", () => expect(givingAreas).toEqual(["Community Support", "Inclusive Education", "DOE Access Fund", "General Organisational Support"]));
  it("offers one-time and monthly giving", () => expect(givingFrequencies).toEqual(["One-time", "Monthly"]));
  it("keeps official payment processing disconnected", () => expect(giving.paymentUrl).toBeNull());
  it("keeps the TANAA prospectus hidden", () => expect(tanaa.prospectus).toBeNull());
  it("the main event menu opens /tanaa", () => expect(navigation.find(menu => menu.label === "Events")?.links.find(link => link.label === "TANAA 1.0")?.path).toBe("/tanaa"));
});