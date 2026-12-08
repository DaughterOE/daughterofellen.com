import { Link } from "react-router-dom";
import { Instagram, Youtube, MessageCircle } from "lucide-react";
const logo = "/images/doe-stacked.png";
import { brand, communityUrl } from "@/lib/institutionalContent";
import { Button } from "@/components/ui/button";

const Footer = () => <footer className="section-padding border-t border-border bg-authority text-authority-foreground">
  <div className="mx-auto max-w-7xl">
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1.5fr]">
      <div><img src={logo} alt="Daughter of Ellen" className="mb-5 h-auto w-40" /><p className="font-heading text-2xl">{brand.tagline}</p><p className="mt-4 max-w-sm text-base leading-relaxed text-authority-foreground">{brand.descriptor}</p>
        <div className="mt-5 flex gap-2">{[{label: "Instagram", href: "https://www.instagram.com/_daughterofellen", Icon: Instagram}, {label: "YouTube", href: "https://www.youtube.com/channel/UCIh1_524EWN_IfS-M5yO0Vw", Icon: Youtube}, {label: "WhatsApp Community", href: communityUrl, Icon: MessageCircle}].map(social => <Button asChild variant="outline" size="icon" className="border-authority-foreground text-authority-foreground hover:bg-authority-foreground hover:text-ocean" key={social.label}><a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Daughter of Ellen on ${social.label} (opens in new tab)`} title={social.label}><social.Icon /></a></Button>)}</div>
      </div>
      {[{title: "Find support", links: [{label: "Get Support", path: "/get-support"}, {label: "DOE Access Fund", path: "/projects/access-fund"}, {label: "Tende by DOE", path: "/tende"}, {label: "Learn", path: "/learn"}, {label: "Events", path: "/events"}]}, {title: "Our work", links: [{label: "About", path: "/about"}, {label: "What We Do", path: "/what-we-do"}, {label: "Our Projects", path: "/projects"}, {label: "Abuja Declaration", path: "/abuja-declaration"}, {label: "Lagos Awareness Walk", path: "/events/lagos-awareness-walk"}, {label: "Impact", path: "/impact"}, {label: "Media Features", path: "/media"}]}, {title: "Partner and give", links: [{label: "Partner With Us", path: "/partner"}, {label: "Fund the Work", path: "/get-involved#fund-the-work"}, {label: "Volunteer", path: "/get-involved#volunteer"}]}].map(column => <nav key={column.title} aria-label={column.title}><h2 className="mb-5 border-l-2 border-copper pl-3 text-base font-semibold">{column.title}</h2><ul className="space-y-3">{column.links.map(item => <li key={item.path}><Link to={item.path} className="text-base text-authority-foreground hover:underline">{item.label}</Link></li>)}</ul></nav>)}
      <div><h2 className="mb-5 border-l-2 border-copper pl-3 text-base font-semibold">Contact and accessibility</h2><div className="flex flex-col gap-3 break-words text-base text-authority-foreground"><a href="mailto:info@daughterofellen.org">info@daughterofellen.org</a><a href="mailto:partnerships@daughterofellen.org">partnerships@daughterofellen.org</a><p>Abuja, Federal Capital Territory, Nigeria | Dallas, Texas</p><Link to="/contact" className="underline underline-offset-4">Contact Us</Link><Link to="/accessibility" className="underline underline-offset-4">Accessibility statement</Link></div></div>
    </div>
    <div className="mt-12 border-t border-authority-foreground/30 pt-6 text-base leading-relaxed text-authority-foreground"><p>&copy; {new Date().getFullYear()} Daughter of Ellen Support and Empowerment Initiative. All rights reserved.</p><p className="mt-2">Tende by DOE · A branch of Daughter of Ellen Support and Empowerment Initiative</p></div>
  </div>
</footer>;
export default Footer;
