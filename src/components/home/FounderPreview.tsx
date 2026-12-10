import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import { organisation } from "@/lib/institutionalContent";
import evonAnthony from "@/assets/eyvonne-eleko-portrait.jpg";

const FounderPreview = () => (
  <section className="section-padding relative overflow-hidden bg-card">
    <div className="deco-orb right-0 top-1/4 h-72 w-72 bg-secondary" />
    <div className="relative mx-auto max-w-6xl">
      <ScrollReveal>
        <h2 className="mb-4 text-center font-heading text-3xl font-bold text-foreground md:text-4xl">
          Our Founder
        </h2>
        <div className="gold-divider mx-auto mb-16 max-w-xs" />
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-2 shape-arch overflow-hidden self-start md:max-w-sm">
            <img
              src={evonAnthony}
              alt="Eyvonne Eleko"
              className="h-full w-full object-cover object-top aspect-[3/4]"
            />
          </div>
          <div className="md:col-span-3 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary">{organisation.founderTitle}</span>
            <h3 className="mt-2 font-heading text-3xl font-bold text-foreground">{organisation.founderName}</h3>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>{organisation.independent}</p>
              <p>{organisation.founderSummary}</p>
            </div>
            <Link
              to="/founder"
              className="underline-sweep mt-6 inline-block text-sm font-semibold text-secondary transition-colors hover:text-foreground"
            >
              Read More &rarr;
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default FounderPreview;
