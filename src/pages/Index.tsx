import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { StatBlock } from "@/components/VisualSystem";
import { formatImpactStat, impactData } from "@/lib/impactData";
import HeroSection from "@/components/home/HeroSection";
import SpeakersSection from "@/components/home/SpeakersSection";
import UpcomingEventSection from "@/components/home/UpcomingEventSection";
import { NewsletterForm } from "@/components/home/NewsletterSection";
import { ActionLink } from "@/components/InstitutionalLayout";
import { MissionVision } from "@/components/home/MissionVision";
import { Button } from "@/components/ui/button";
import { foundations, organisation, volunteerUrl } from "@/lib/institutionalContent";
import accessFundImg from "@/assets/access-fund-announcement.jpeg";
import pathwayImg from "@/assets/school-outreach/s-2.jpg";
import involvedImg from "@/assets/lagos-city/IMG_5909.jpg";
import impactImg from "@/assets/lagos-city/IMG_5953.jpg";
import founderImg from "@/assets/eyvonne-eleko-portrait.jpg";

const audiences = [
  { label: "I’m a parent or caregiver", line: "Guidance, resources and community for families.", path: "/what-we-do/family-support" },
  { label: "I’m an educator or school", line: "Training and tools for inclusive classrooms.", path: "/what-we-do/inclusive-education" },
  { label: "I’m neurodivergent or disabled", line: "An adult community to connect, learn and share.", path: "/what-we-do/adult-community" },
  { label: "I represent an employer", line: "Support for building inclusive workplaces.", path: "/what-we-do/workplace-inclusion" },
  { label: "I want to partner or fund", line: "Ways to partner with and fund DOE's work.", path: "/partner" },
];

const Index = () => <main>
  <HeroSection />
  <section aria-label="2026 programme engagements" className="home-impact-strip bg-authority px-6 py-8 text-authority-foreground md:px-12">
    <div className="relative z-10 mx-auto max-w-7xl">
      <div className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
        {[impactData.lead, ...impactData.stats.slice(0, 3)].map(stat => <StatBlock key={stat.id} value={formatImpactStat(stat)} label={stat.label} />)}
      </div>
    </div>
  </section>
  <section aria-labelledby="pathway-heading" className="section-compact bg-background">
    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="flex flex-col gap-6">
        <h2 id="pathway-heading" className="font-heading font-semibold">Find Your Pathway</h2>
        <div className="shape-landscape overflow-hidden lg:flex-1"><img src={pathwayImg} alt="Daughter of Ellen school outreach session with students" loading="lazy" data-reveal-img className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:max-h-[26rem]" /></div>
      </div>
      <ul className="border-b border-border">
        {audiences.map(item => <li key={item.path} className="border-t border-border">
          <Link to={item.path} className="home-link group flex items-center justify-between gap-6 px-2 py-5 hover:bg-muted/60 hover:text-secondary-text focus-visible:text-secondary-text">
            <span><span className="block font-heading text-xl font-semibold leading-snug md:text-2xl">{item.label}</span>
              <span className="mt-1 block text-base leading-relaxed text-muted-foreground">{item.line}</span></span>
            <span aria-hidden="true" className="home-link text-2xl text-accent group-hover:translate-x-1">→</span>
          </Link>
        </li>)}
      </ul>
    </div>
  </section>
  <section aria-labelledby="foundations-heading" className="section-compact bg-authority text-authority-foreground">
    <img src="/images/doe-mark-cream.png" alt="" aria-hidden="true" className="gloss-mark" />
    <div className="relative z-10 mx-auto max-w-6xl">
      <h2 id="foundations-heading" className="text-sm font-semibold uppercase text-authority-foreground">Our Foundations</h2>
      <p className="mb-0 mt-4 max-w-3xl font-heading text-3xl font-bold leading-tight md:text-5xl">Inclusion should be designed in, not added later.</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-3">
        {foundations.map((item, i) => <article key={item.title} className="border-t border-authority-foreground/25 pt-6"><span className="foundation-number">0{i + 1}</span><h3 className="mb-3 mt-4 font-heading font-bold">{item.title}</h3><p className="mb-0 text-authority-foreground">{item.description}</p></article>)}
      </div>
    </div>
  </section>
  <MissionVision />
  <section aria-labelledby="projects-heading" className="section-compact bg-surface">
    <div className="mx-auto max-w-6xl">
      <h2 id="projects-heading" className="font-heading font-bold">Our Projects</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <Link to="/projects/access-fund" className="doe-card group flex flex-col overflow-hidden"><img src={accessFundImg} alt="Daughter of Ellen Access Fund announcement" loading="lazy" className="aspect-video w-full object-cover object-[center_20%]" data-reveal-img /><div className="flex flex-1 flex-col p-7"><h3 className="font-heading font-bold">DOE Access Fund</h3><p className="mt-3 flex-1 text-muted-foreground">Needs-based support for individuals and families facing access barriers.</p><span className="link-underline mt-5">Learn more about the Access Fund</span></div></Link>
        <Link to="/impact" className="doe-card group flex flex-col overflow-hidden"><img src={impactImg} alt="Participants at the Walk for Neurodiversity and Disability Inclusion in Lagos" loading="lazy" className="aspect-video w-full object-cover" /><div className="flex flex-1 flex-col p-7"><h3 className="font-heading font-bold">Impact &amp; Evidence</h3><p className="mt-3 flex-1 text-muted-foreground">Tracking outcomes and publishing what DOE learns.</p><span className="link-underline mt-5">Explore our impact</span></div></Link>
      </div><div className="mt-8"><ActionLink to="/projects" secondary>See All Projects</ActionLink></div>
    </div>
  </section>
  <UpcomingEventSection compact />
  <section aria-labelledby="founder-heading" className="section-compact bg-surface">
    <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
      <img src={founderImg} alt="Eyvonne Eleko" loading="lazy" className="aspect-[4/5] w-full shape-portrait object-cover object-top" />
      <div><h2 id="founder-heading" className="font-heading font-bold">Meet Our Founder</h2><blockquote className="mt-8 border-t-2 border-accent pt-6 font-heading text-2xl font-bold">Designed to Include.</blockquote><p className="mb-0 mt-6 font-heading text-xl font-semibold">Eyvonne Eleko</p><p className="mt-2 text-sm font-semibold uppercase text-secondary-text">{organisation.founderTitle}</p><p className="mt-5 text-muted-foreground">{organisation.independent} {organisation.founderSummary}</p><div className="mt-8"><ActionLink to="/founder">Read Her Story</ActionLink></div></div>
    </div>
  </section>
  <section className="section-compact bg-accent-tint">
    <div className="mx-auto max-w-6xl">
      <div className="mb-10 grid items-center gap-8 md:grid-cols-[1fr_320px]"><h2 className="font-heading font-bold">Get Involved</h2><img src={involvedImg} alt="Participants in conversation at a Daughter of Ellen walk" loading="lazy" data-reveal-img className="aspect-video w-full object-cover" /></div>
      <div className="grid gap-5 md:grid-cols-3">
        <Button asChild variant="outline" className="doe-card min-h-32 justify-between p-6 text-xl"><Link to="/partner">Partner With Us<ArrowRight aria-hidden="true" /></Link></Button>
        <Button asChild variant="dark" className="min-h-32 justify-between p-6 text-xl"><Link to="/get-involved#fund-the-work">Fund the Work<ArrowRight aria-hidden="true" /></Link></Button>
        <Button asChild variant="outline" className="doe-card min-h-32 justify-between p-6 text-xl"><a href={volunteerUrl} target="_blank" rel="noopener noreferrer">Volunteer<ArrowRight aria-hidden="true" /></a></Button>
      </div>
    </div>
  </section>
  <SpeakersSection />
  <section aria-labelledby="stay-connected-heading" className="section-compact bg-accent-tint">
    <div className="mx-auto max-w-6xl">
      <div className="grid items-end gap-8 lg:grid-cols-2"><div><h2 id="stay-connected-heading" className="font-heading font-bold">Stay Connected.</h2><p className="mt-4 text-muted-foreground">Get practical inclusion resources, DOE updates and upcoming training.</p><p className="mt-4 text-sm text-muted-foreground">Have a question? <Button asChild variant="link" className="px-0 align-baseline"><Link to="/contact">Contact Us</Link></Button></p></div><NewsletterForm className="flex flex-col gap-3 sm:flex-row" /></div>
    </div>
  </section>
</main>;
export default Index;
