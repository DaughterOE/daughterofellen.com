/** Shared presentation controls; never couple visual refreshes to programme data. */
export const SLIDESHOW_DELAY_MS = 7000;
/** The hero film runs 11.31 seconds, so it is never cut short before the photos follow. */
export const HERO_VIDEO_DURATION_MS = 12000;
export const SPEAKER_PREVIEW_COUNT = 6;
export function previewSpeakers<T>(speakers: readonly T[], expanded: boolean): readonly T[] {
  return expanded ? speakers : speakers.slice(0, SPEAKER_PREVIEW_COUNT);
}
