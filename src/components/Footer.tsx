import { Link } from "react-router-dom";
import { Instagram, Youtube, MessageCircle } from "lucide-react";
const logo = "/images/doe-stacked.png";
import { brand, communityUrl, footerLinks } from "@/lib/institutionalContent";
import { Button } from "@/components/ui/button";

const Footer = () => <footer className="border-t px-6 py-8 md:px-10 lg:py-12 border-border bg-authority text-authority-foreground">
  <div className="mx-auto max-w-7xl">
    <div className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-[2fr_1fr_1fr_1fr_1.5fr]">
      <div className="col-span-2 lg:col-span-1"><img src={logo} alt="Daughter of Ellen" className="mb-3 h-auto w-24 lg:w-32" /><p className="font-heading text-xl lg:text-2xl">{brand.tagline}</p>
        <div className="mt-5 flex gap-2">{[{label: "Instagram", href: "https://www.instagram.com/_daughterofellen", Icon: Instagram}, {label: "YouTube", href: "https://www.youtube.com/channel/UCIh1_524EWN_IfS-M5yO0Vw", Icon: Youtube}, {label: "WhatsApp Community", href: communityUrl, Icon: MessageCircle}].map(social => <Button asChild variant="outline" size="icon" className="border-authority-foreground text-authority-foreground hover:bg-authority-foreground hover:text-ocean" key={social.label}><a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Daughter of Ellen on ${social.label} (opens in new tab)`} title={social.label}><social.Icon /></a></Button>)}</div>
      </div>
      {[{title: "Find support", links: [{label: "Get Support", path: "/get-support"}, {label: "DOE Access Fund", path: "/projects/access-fund"}, {label: "Tende by DOE", path: "/tende"}, {label: "Events", path: "/events"}]}, {title: "Our work", links: [{label: "About", path: "/about"}, {label: "Our Projects", path: "/projects"}, {label: "Impact", path: "/impact"}, {label: "Media Coverage", path: "/media"}]}, {title: "Partner and give", links: [{label: "Partner With Us", path: "/partner"}, {label: "Fund the Work", path: "/get-involved#fund-the-work"}, {label: "Volunteer", path: "/get-involved#volunteer"}]}].map(column => <nav key={column.title} aria-label={column.title}><h2 className="mb-3 border-l-2 border-copper pl-3 text-base font-semibold">{column.title}</h2><ul className="space-y-1.5 lg:space-y-2">{column.links.map(item => <li key={item.path}><Link to={item.path} className="text-sm text-authority-foreground hover:underline lg:text-base">{item.label}</Link></li>)}</ul></nav>)}
      <div><h2 className="mb-3 border-l-2 border-copper pl-3 text-base font-semibold">Contact</h2><div className="flex flex-col gap-2 break-words text-sm lg:text-base text-authority-foreground"><a href="mailto:info@daughterofellen.org">info@daughterofellen.org</a><p>Abuja, Federal Capital Territory, Nigeria | Dallas, Texas</p></div></div>
    </div>
    <div className="mt-8 border-t border-authority-foreground/30 pt-6 text-base leading-relaxed text-authority-foreground">
      <nav aria-label="Footer policies and contact" className="mb-4 flex flex-wrap text-sm gap-x-4 gap-y-2">{footerLinks.map(item => <Link key={item.path} to={item.path} className="underline-offset-4 hover:underline">{item.label}</Link>)}</nav>
      <p className="text-sm">&copy; {new Date().getFullYear()} Daughter of Ellen Support and Empowerment Initiative. All rights reserved.</p><p className="mt-1 text-sm">Tende by DOE · A branch of Daughter of Ellen Support and Empowerment Initiative</p>
    </div>
  </div>
</footer>;
export default Footer;
