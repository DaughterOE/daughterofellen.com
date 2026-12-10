import { describe, expect, it } from "vitest";
import { communityUrl, deliveryAreas, footerLinks, navigation, programPath, volunteerUrl } from "@/lib/institutionalContent";
import { pendingPages } from "@/lib/pendingPages";
import { governancePages } from "@/lib/governance";
import { getPageConfig } from "@/lib/pageConfig";
import { events, isUpcoming, upcomingEvents } from "@/lib/events";

describe("site navigation rules", () => {
  it("DOE Access Fund remains a project rather than a service delivery area", () => {
    expect(deliveryAreas.some(p => p.slug === "access-fund")).toBe(false);
  });

  it("Our Work links to the existing Access Fund project URL", () => {
    const work = navigation.find(m => m.label === "Our Work");
    expect(work?.links.find(l => l.label === "Access Fund")?.path).toBe("/projects/access-fund");
    expect(programPath("access-fund")).toBe("/projects/access-fund");
  });

  it("volunteers sign up through the DOE volunteer portal", () => {
    expect(volunteerUrl).toBe("https://doe-serve-connect.base44.app/");
  });

  it("the new involvement menu retains the approved volunteer and community destinations", () => {
    const links = navigation.find(menu => menu.path === "/get-involved")?.links;
    expect(links?.find(link => link.path === volunteerUrl)).toBeDefined();
    expect(links?.find(link => link.path === communityUrl)).toBeDefined();
  });

  it("Donate opens the pending official giving page", () => {
    expect(navigation.find(menu => menu.path === "/get-involved")?.links.find(link => link.label === "Donate")?.path).toBe("/donate");
  });

  it("every unapproved legal destination and new pending page has an inner-page configuration", () => {
    for (const path of ["/privacy", "/safeguarding", "/terms"]) {
      expect(footerLinks.some(link => link.path === path)).toBe(true);
      expect(governancePages.some(page => page.path === path)).toBe(true);
    }
    for (const page of pendingPages) expect(getPageConfig(page.path)?.hero).toBe(page.hero);
  });
});

describe("events", () => {
  it("the AI masterclass runs on 7 August 2026 from 6 to 9 p.m. WAT", () => {
    const event = events.find(e => e.slug === "ai-for-accessibility");
    expect(event?.startsAt).toBe("2026-08-07T18:00:00+01:00");
    expect(event?.endsAt).toBe("2026-08-07T21:00:00+01:00");
  });

  it("the AI masterclass duration is three hours", () => {
    const event = events.find(e => e.slug === "ai-for-accessibility");
    expect(event?.durationHours).toBe(3);
    expect(event && (Date.parse(event.endsAt) - Date.parse(event.startsAt)) / 3600000).toBe(3);
  });

  it("the AI masterclass has 366 participants", () => {
    expect(events.find(e => e.slug === "ai-for-accessibility")?.participants).toBe(366);
  });

  it("finished events are excluded from Upcoming Events and classified as past", () => {
    const now = Date.parse("2026-12-08T13:39:00Z");
    expect(upcomingEvents(now)).toEqual([]);
    for (const event of events) expect(isUpcoming(event, now)).toBe(false);
  });

  it("the AI masterclass becomes past at its confirmed end time", () => {
    const event = events.find(e => e.slug === "ai-for-accessibility");
    expect(event && isUpcoming(event, Date.parse("2026-08-07T20:59:59+01:00"))).toBe(true);
    expect(event && isUpcoming(event, Date.parse("2026-08-07T21:00:00+01:00"))).toBe(false);
  });
  it("The Inclusion Exchange registers through Luma on 5 November 2026 in Abuja", () => {
    const e = events.find(x => x.slug === "the-inclusion-exchange")!;
    expect(e.link).toBe("https://luma.com/735xhiit");
    expect(e.startsAt).toBe("2026-11-05T09:00:00+01:00");
    expect(e.venue).toContain("Abuja");
  });

  it("Tende Sessions 01 registers through Luma on 7 November 2026 in Lagos", () => {
    const e = events.find(x => x.slug === "tende-sessions-01-mode")!;
    expect(e.link).toBe("https://luma.com/92d12dhe");
    expect(e.startsAt).toBe("2026-11-07T10:00:00+01:00");
    expect(e.venue).toContain("Lagos");
  });

  it("on 30 October 2026 the November events are upcoming, soonest first", () => {
    const list = upcomingEvents(new Date("2026-10-30T10:00:00+01:00").getTime());
    expect(list.map(e => e.slug)).toEqual(["school-outreach-november-2026", "jikwoyi-community-outreach", "the-inclusion-exchange", "tende-sessions-01-mode"]);
  });

  it("the three past events each carry an on-site report", () => {
    for (const slug of ["ai-for-accessibility", "living-it-webinar", "lagos-awareness-walk"]) {
      expect(events.find(e => e.slug === slug)!.report).toBeDefined();
    }
  });
});

describe("event reports", () => {
  it("Programme Reports opens the working on-site reports index", () => {
    const menu = navigation.find(m => m.label === "Our Impact");
    expect(menu?.links.find(l => l.label === "Programme Reports")?.path).toBe("/events/reports");
  });
});
