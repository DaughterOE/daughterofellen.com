import { describe, expect, it } from "vitest";
import { consentApprovedStories, formatImpactStat, impactData, programmeReportDownloads } from "@/lib/impactData";

describe("approved 2026 impact figures", () => {
  it("reports 1296+ programme engagements, not a unique-person count", () => {
    expect(impactData.lead.value).toBe(1296);
    expect(impactData.lead.minimum).toBe(true);
    expect(formatImpactStat(impactData.lead)).toBe("1,296+");
  });
  for (const [id, value, minimum] of [
    ["students-children", 600, true], ["ai-masterclass", 366, false], ["community", 150, true],
    ["awareness-walk", 100, true], ["teachers", 50, true], ["roundtable", 30, false],
  ] as const) {
    it(`retains the approved ${id} count`, () => {
      const stat = impactData.stats.find(item => item.id === id);
      expect(stat?.value).toBe(value);
      expect(stat?.minimum).toBe(minimum);
    });
  }
  it("uses the 2026 reporting year", () => expect(impactData.year).toBe(2026));
});

describe("impact evidence governance", () => {
  it("publishes only consent-approved stories", () => {
    const approved = { id: "approved", title: "Approved", text: "Approved account", consent: "approved" as const };
    expect(consentApprovedStories([approved, { id: "pending", title: "Pending", text: "Unapproved account", consent: "pending" }])).toEqual([approved]);
  });
  it("does not invent stories or annual report downloads", () => {
    expect(consentApprovedStories()).toEqual([]);
    expect(impactData.annualReports).toEqual([]);
  });
  it("provides downloadable PDFs for the three supplied programme reports", () => {
    const reports = programmeReportDownloads();
    expect(reports.map(report => report.slug)).toEqual(["the-inclusion-exchange", "jikwoyi-community-outreach", "school-outreach-november-2026", "ai-for-accessibility", "living-it-webinar", "lagos-awareness-walk"]);
    for (const report of reports.filter(r => r.downloadUrl)) {
      expect(report.downloadUrl).toMatch(/^https:\/\/docs\.google\.com\/document\/d\/[^/]+\/export\?format=pdf$/);
      expect(report.readUrl).toBe(`/events/${report.slug}#report`);
    }
  });
});