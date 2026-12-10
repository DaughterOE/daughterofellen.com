import { describe, expect, it } from "vitest";
import { legacyFormSchema } from "../../supabase/functions/_shared/legacyFormSchema";
import { enquirySchema } from "../../supabase/functions/_shared/enquirySchema";
const identity = { id: "75f8fb0b-2920-4393-898c-8f6c9e92c338", fullName: "Reader", email: "reader@example.org" };
describe("launch submission protection", () => {
  it("rejects a filled honeypot on legacy server submissions", () => {
    const input = { ...identity, formSource: "contact", message: "Hello" };
    expect(legacyFormSchema.safeParse({ ...input, website: "" }).success).toBe(true);
    expect(legacyFormSchema.safeParse({ ...input, website: "spam" }).success).toBe(false);
  });
  it("rejects a filled honeypot on enquiry server submissions", () => {
    const input = { id: identity.id, contactName: identity.fullName, email: identity.email, source: "media-enquiry", message: "Hello" };
    expect(enquirySchema.safeParse({ ...input, website: "" }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...input, website: "spam" }).success).toBe(false);
  });
  it("validates newsletter and community fields server-side", () => {
    for (const formSource of ["newsletter", "tende-community"]) {
      expect(legacyFormSchema.safeParse({ ...identity, formSource }).success).toBe(true);
      expect(legacyFormSchema.safeParse({ ...identity, formSource, email: "bad" }).success).toBe(false);
    }
    expect(legacyFormSchema.safeParse({ ...identity, formSource: "tende-community", extra: { location: "x".repeat(151) } }).success).toBe(false);
  });
  it("rejects unknown sources and markup in legacy inputs", () => {
    expect(legacyFormSchema.safeParse({ ...identity, formSource: "unknown" }).success).toBe(false);
    expect(legacyFormSchema.safeParse({ ...identity, formSource: "contact", message: "<script>attack</script>" }).success).toBe(false);
  });
});