import { Link, useLocation } from "react-router-dom";
import { Instagram, Facebook, Youtube, MessageCircle } from "lucide-react";
import { brand, communityUrl, footerLinks } from "@/lib/institutionalContent";
import { Button } from "@/components/ui/button";
import { NewsletterForm } from "@/components/home/NewsletterSection";

const columns = [
  { title: "Find support", links: [{label: "Get Support", path: "/get-support"}, {label: "DOE Access Fund", path: "/projects/access-fund"}, {label: "Tende by DOE", path: "/tende"}, {label: "Events", path: "/events"}] },
  { title: "Our work", links: [{label: "About", path: "/about"}, {label: "Our Projects", path: "/projects"}, {label: "Impact", path: "/impact"}, {label: "Media Coverage", path: "/media"}] },
  { title: "Partner and give", links: [{label: "Partner With Us", path: "/partner"}, {label: "Fund the Work", path: "/get-involved#fund-the-work"}, {label: "Volunteer", path: "/get-involved#volunteer"}] },
];

const Footer = () => {
  const { pathname } = useLocation();
  return <footer className="border-t border-border bg-authority px-6 py-12 text-authority-foreground md:px-12">
    <div className="relative z-10 mx-auto max-w-6xl">
      <div className="grid gap-8 border-b border-authority-foreground/25 pb-8 lg:grid-cols-[1fr_1.3fr] lg:items-end">
        <div className="flex items-center gap-6">
          <img src="/images/doe-stacked.png" alt="Daughter of Ellen" className="h-auto w-20 shrink-0" />
          <div><h2 className="font-heading text-2xl font-bold">Stay Connected.</h2><p className="mt-2 text-base">{brand.tagline}</p></div>
        </div>
        <NewsletterForm className="flex flex-col gap-3 sm:flex-row" />
      </div>
      <div className="flex flex-wrap items-start gap-x-8 gap-y-1 py-5">
        {columns.map(column => <details key={column.title} className="footer-details">
          <summary>{column.title}</summary>
          <nav aria-label={column.title} className="flex flex-wrap gap-x-6 py-2">{column.links.map(item => <Link key={item.path} to={item.path} className="text-authority-foreground hover:text-accent">{item.label}</Link>)}</nav>
        </details>)}
        <details className="footer-details"><summary>Contact</summary><div className="flex flex-wrap items-center gap-x-6 py-2"><a href="mailto:info@daughterofellen.org" className="break-all">info@daughterofellen.org</a><p className="text-sm">Abuja, Federal Capital Territory, Nigeria | Dallas, Texas</p></div></details>
        <div className="ml-auto flex gap-2">{[{label: "Instagram", href: "https://www.instagram.com/thedoeinitiative?bqrl=czB1aTZyemRzczdw", Icon: Instagram}, {label: "Facebook", href: "https://www.facebook.com/share/1WfLYas6T1/?mibextid=wwXIfr", Icon: Facebook}, {label: "YouTube", href: "https://www.youtube.com/channel/UCIh1_524EWN_IfS-M5yO0Vw", Icon: Youtube}, {label: "WhatsApp Community", href: communityUrl, Icon: MessageCircle}].map(social => <Button asChild variant="outline" size="icon" key={social.label}><a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Daughter of Ellen on ${social.label}`} title={social.label}><social.Icon aria-hidden="true" strokeWidth={2} /></a></Button>)}</div>
      </div>
      <div className="border-t border-authority-foreground/25 pt-4">
        <div className="flex flex-wrap items-start gap-x-6"><details className="footer-details"><summary>Policies and accessibility</summary><nav aria-label="Footer policies and contact" className="flex flex-wrap gap-x-5 text-sm">{footerLinks.filter(item => item.path !== "/contact").map(item => <Link key={item.path} to={item.path} className="text-authority-foreground hover:text-accent">{item.label}</Link>)}</nav></details><Link to="/contact" className="text-sm text-authority-foreground hover:text-accent">Contact</Link></div>
        <p className="mt-3 text-sm">&copy; {new Date().getFullYear()} Daughter of Ellen Support and Empowerment Initiative. All rights reserved.</p>
      </div>
    </div>
    {pathname !== "/" && <img src="/images/doe-mark-cream.png" alt="" aria-hidden="true" className="gloss-mark" />}
  </footer>;
};
export default Footer;
