import { events, type Speaker } from "@/lib/events";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PortraitCard } from "@/components/VisualSystem";
import { previewSpeakers } from "@/lib/presentation";

/** 2026 speaker lineup derived from the events registry, in event order (earliest first), one entry per person. */
export const speakers2026 = (): Speaker[] => {
  const seen = new Map<string, Speaker>();
  [...events].filter(e => e.startsAt.startsWith("2026")).sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .forEach(e => e.speakers.forEach(s => { if (s.photo && !seen.has(s.name)) seen.set(s.name, s); }));
  return [...seen.values()];
};

const SpeakersSection = () => {
  const [expanded, setExpanded] = useState(false);
  const list = speakers2026();
  const visibleCount = previewSpeakers(list, expanded).length;
  if (list.length === 0) return null;
  return <section aria-labelledby="speakers-heading" className="section-compact bg-surface">
    <div className="mx-auto max-w-6xl">
      <h2 id="speakers-heading" className="font-heading text-3xl font-semibold leading-tight md:text-4xl">Our 2026 Speakers</h2>
      <ul id="speaker-lineup" className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 xl:grid-cols-6">
        {list.map((s, i) => <li key={s.name} hidden={i >= visibleCount}>
          <PortraitCard image={s.photo} alt={`Portrait of ${s.name}`} name={s.name} role={s.title} index={i} />
        </li>)}
      </ul>
      {list.length > 6 && <div className="mt-8"><Button variant="outline" aria-expanded={expanded} aria-controls="speaker-lineup" onClick={() => setExpanded(value => !value)}>{expanded ? "Show fewer speakers" : "See all speakers"}</Button></div>}
    </div>
  </section>;
};
export default SpeakersSection;
