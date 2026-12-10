import type { SiteImageSlot } from "@/lib/siteImages";

type PendingPage = { path: string; title: string; hero: SiteImageSlot; parent?: { label: string; path: string } };

// These routes deliberately contain no unapproved legal, event or reporting claims.
export const pendingPages: PendingPage[] = [];