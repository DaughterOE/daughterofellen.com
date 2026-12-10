import { events, reportPath } from "@/lib/events";

export type ImpactStat = { id: string; value: number; minimum: boolean; label: string };
export type ImpactDownload = { title: string; downloadUrl: string; period: string };
export type ImpactStory = { id: string; title: string; text: string; consent: "approved" | "pending" };
export type ImpactData = {
  year: number;
  headline: string;
  description: string;
  note: string;
  lead: ImpactStat;
  stats: ImpactStat[];
  annualReports: ImpactDownload[];
  stories: ImpactStory[];
  galleryEventSlug: string;
};

/** Quarterly updates belong here. Engagement counts are not a unique-person total. */
export const impactData: ImpactData = {
  year: 2026,
  headline: "Moving beyond awareness.",
  description: "Building more inclusive communities through education, advocacy, innovation and practical interventions.",
  note: "Based on available 2026 reports. Engagements are not necessarily unique individuals.",
  lead: { id: "engagements", value: 1296, minimum: true, label: "Reported programme engagements" },
  stats: [
    { id: "students-children", value: 600, minimum: true, label: "Students and children reached" },
    { id: "ai-masterclass", value: 366, minimum: false, label: "AI masterclass participants" },
    { id: "community", value: 150, minimum: true, label: "Community members reached" },
    { id: "awareness-walk", value: 100, minimum: true, label: "Awareness Walk participants" },
    { id: "teachers", value: 50, minimum: true, label: "Teachers engaged" },
    { id: "roundtable", value: 30, minimum: false, label: "Roundtable participants" },
  ],
  annualReports: [],
  stories: [],
  galleryEventSlug: "lagos-awareness-walk",
};

export const formatImpactStat = (stat: ImpactStat) => `${new Intl.NumberFormat("en-GB").format(stat.value)}${stat.minimum ? "+" : ""}`;

export function programmeReportDownloads() {
  return events.flatMap(event => {
    if (!event.report) return [];
    // Google Docs exports are downloadable PDFs; preserve other original links without relabelling them as downloads.
    const match = event.reportUrl?.match(/^https:\/\/docs\.google\.com\/document\/d\/([^/]+)\//);
    return [{ slug: event.slug, title: event.report.title, date: event.date, readUrl: reportPath(event.slug),
      downloadUrl: match ? `https://docs.google.com/document/d/${match[1]}/export?format=pdf` : undefined }];
  });
}

export const consentApprovedStories = (stories: ImpactStory[] = impactData.stories) => stories.filter(story => story.consent === "approved");