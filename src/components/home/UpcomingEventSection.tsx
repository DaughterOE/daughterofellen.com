import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Countdown from "@/components/Countdown";
import { upcomingEvents } from "@/lib/events";
import { PhotoEmptyState } from "@/components/VisualSystem";
import recentPhoto from "@/assets/lagos-city/IMG_5953.jpg";

const UpcomingEventSection = ({ compact = false }: { compact?: boolean }) => {
  const list = upcomingEvents();
  const [featured, ...rest] = list;
  return (
    <section aria-labelledby="upcoming-events-heading" className={`${compact ? "section-compact" : "section-padding"} bg-background text-foreground`}>
      <div className="mx-auto max-w-6xl">
        <h2 id="upcoming-events-heading" className="font-heading text-3xl font-semibold leading-tight md:text-4xl">Upcoming Events</h2>
        {!featured && <div className="mt-8"><PhotoEmptyState image={recentPhoto} alt="Participants at the Walk for Neurodiversity and Disability Inclusion in Lagos" title="Recent highlight" links={[{to: "/events/reports", label: "Past events and reports"}, {to: "/events#upcoming", label: "See All Events"}]}><p>Walk for Neurodiversity and Disability Inclusion</p><p>No upcoming events are listed. Explore past events and reports.</p></PhotoEmptyState></div>}
        {featured && <article className="mt-10 grid items-start gap-10 border-t border-primary/25 pt-10 md:grid-cols-[1.1fr_1fr] md:gap-14">
          <div>
            <p className="text-sm font-semibold uppercase">{featured.label}</p>
            <p className="mt-4 font-heading text-2xl font-semibold">{featured.date}</p>
            <h3 className="mt-2 font-heading text-3xl font-bold leading-tight md:text-5xl">{featured.title}</h3>
            <p className="mt-3 text-lg text-muted-foreground">{featured.time} · {featured.venue}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{featured.description}</p>
            <div className="mt-8"><Countdown startsAt={featured.startsAt} tone="light" /></div>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button asChild><a href={featured.link} target="_blank" rel="noopener noreferrer" className="doe-button inline-flex min-h-11 items-center rounded-md bg-accent px-8 py-3 text-base font-semibold text-authority transition-colors duration-200 hover:bg-secondary">{featured.cta}<span className="sr-only"> for {featured.title}</span></a></Button>
              <Link to={`/events/${featured.slug}`} className="link-underline text-foreground">View Event Details<span className="sr-only"> for {featured.title}</span></Link>
            </div>
          </div>
          {featured.image && <img src={featured.image} alt={featured.imageAlt ?? `Artwork for ${featured.title}`} loading="lazy" className="w-full max-w-md justify-self-center rounded-md object-contain" />}
        </article>}
        {rest.length > 0 && <ul className="mt-12 divide-y divide-authority-foreground/30 border-y border-primary/25">
          {rest.map(event => <li key={event.slug} className="grid gap-3 py-7 md:grid-cols-[12rem_1fr_auto] md:items-center md:gap-8">
            <div><p className="font-heading text-xl font-semibold">{event.date}</p><p className="text-sm font-semibold uppercase text-muted-foreground">{event.label}</p></div>
            <div><h3 className="font-heading text-2xl font-semibold leading-snug">{event.title}</h3><p className="mt-1 text-base text-muted-foreground">{event.time} · {event.venue}</p></div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button asChild><a href={event.link} target="_blank" rel="noopener noreferrer" className="doe-button inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-2 text-base font-semibold text-authority transition-colors duration-200 hover:bg-secondary">{event.cta}<span className="sr-only"> for {event.title}</span></a></Button>
              <Link to={`/events/${event.slug}`} className="link-underline text-foreground">Details<span className="sr-only"> for {event.title}</span></Link>
            </div>
          </li>)}
        </ul>}
        {featured && <div className="mt-10"><Link to="/events#upcoming" className="link-underline text-lg text-foreground">See All Events</Link></div>}
      </div>
    </section>
  );
};

export default UpcomingEventSection;
