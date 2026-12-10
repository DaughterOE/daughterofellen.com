import { describe, it, expect } from "vitest";
import { shouldShowComingSoon } from "@/lib/comingSoon";

describe("coming soon gate", () => {
  it("shows on the published and custom domains", () => {
    expect(shouldShowComingSoon("doe0101.lovable.app", "/")).toBe(true);
    expect(shouldShowComingSoon("www.daughterofellen.org", "/about")).toBe(true);
  });
  it("never shows in preview", () => {
    expect(shouldShowComingSoon("id-preview--63eea6f0-c2e3-4098-b7aa-7d64f6213cd6.lovable.app", "/")).toBe(false);
    expect(shouldShowComingSoon("localhost", "/")).toBe(false);
  });
  it("keeps admin sign-in open on the live site", () => {
    expect(shouldShowComingSoon("doe0101.lovable.app", "/auth")).toBe(false);
    expect(shouldShowComingSoon("doe0101.lovable.app", "/admin/submissions")).toBe(false);
  });
});
