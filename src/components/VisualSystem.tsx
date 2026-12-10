import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function StatBlock({ value, label }: { value: string; label: string }) {
  return <div className="min-w-0 border-t border-authority-foreground/25 pt-6">
    <p className="stat-value mb-0 font-bold">{value}</p>
    <p className="mt-3 text-base text-authority-foreground">{label}</p>
  </div>;
}

export function PortraitCard({ image, alt, name, role, index = 0 }: { image?: string; alt: string; name: string; role: string; index?: number }) {
  return <div className="portrait-card min-w-0">
    {image && <div className="shape-portrait overflow-hidden bg-muted"><img src={image} alt={alt} loading="lazy" data-reveal-img data-reveal-index={index} className="aspect-[4/5] w-full object-cover object-top" /></div>}
    <p className="speaker-name mb-0 mt-4 font-heading font-semibold leading-snug">{name}</p>
    <p className="type-label mb-0 mt-2 text-muted-foreground">{role}</p>
  </div>;
}

export function PhotoEmptyState({ image, alt, title, children, links }: { image: string; alt: string; title?: string; children: ReactNode; links: { to: string; label: string }[] }) {
  return <article className="doe-card grid overflow-hidden md:grid-cols-2">
    <img src={image} alt={alt} loading="lazy" className="aspect-video h-full w-full object-cover" />
    <div className="flex min-w-0 flex-col justify-center p-6 md:p-8">
      {title && <h3 className="font-heading text-2xl font-bold">{title}</h3>}
      <div className="mt-3 text-muted-foreground">{children}</div>
      <div className="mt-5 flex flex-wrap gap-3">{links.map(link => <Button asChild variant="link" className="px-0" key={link.to}><Link to={link.to}>{link.label}</Link></Button>)}</div>
    </div>
  </article>;
}