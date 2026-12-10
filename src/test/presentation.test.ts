import { describe, expect, it } from "vitest";
import { previewSpeakers, SLIDESHOW_DELAY_MS } from "@/lib/presentation";

describe("refresh presentation controls", () => {
  it("previews the first six speakers, without discarding the remaining entries", () => {
    const speakers = Array.from({ length: 13 }, (_, i) => i + 1);
    expect(previewSpeakers(speakers, false)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(previewSpeakers(speakers, true)).toEqual(speakers);
  });
  it("allows seven seconds between automatic image changes", () => {
    expect(SLIDESHOW_DELAY_MS).toBe(7000);
  });
});
