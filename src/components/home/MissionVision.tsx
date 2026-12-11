import { organisation } from "@/lib/institutionalContent";

/** Approved Mission and Vision statements, side by side on desktop and stacked on mobile. */
export const MissionVision = () => <section aria-labelledby="mission-vision-heading" className="section-compact bg-background">
  <div className="mx-auto max-w-6xl">
    <h2 id="mission-vision-heading" className="sr-only">Mission and Vision</h2>
    <div className="grid gap-6 md:grid-cols-2">
      {[{ title: "Mission", text: organisation.mission }, { title: "Vision", text: organisation.vision }].map(item => <article key={item.title} className="doe-card border-t-4 border-t-accent p-7 md:p-8">
        <h3 className="font-heading font-bold">{item.title}</h3>
        <p className="mb-0 mt-3 text-lg leading-relaxed">{item.text}</p>
      </article>)}
    </div>
  </div>
</section>;
