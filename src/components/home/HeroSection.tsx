import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/institutionalContent";
import { cn } from "@/lib/utils";
import heroImage from "@/assets/hero-poster.jpg";
import familyImage from "@/assets/hero-family.jpg";
import highFiveImage from "@/assets/hero-students-highfive.jpg";
import lawnImage from "@/assets/hero-students-lawn.jpg";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { SLIDESHOW_DELAY_MS } from "@/lib/presentation";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SLIDES = [
  { key: "video", label: "Background film" },
  { key: "family", label: "Family photo", src: familyImage, alt: "A parent and young child looking at a laptop screen together at home" },
  { key: "highfive", label: "Students photo", src: highFiveImage, alt: "Students celebrating with a high five outside a university building" },
  { key: "lawn", label: "Study group photo", src: lawnImage, alt: "Students sitting in a circle on a lawn, studying together around a laptop" },
];

const HeroSection = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(reduced);
  const [selected, setSelected] = useState(0);
  const count = SLIDES.length;

  useEffect(() => {
    if (paused || reduced()) video.current?.pause();
    else video.current?.play().catch(() => setPaused(true));
  }, [paused]);

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setSelected(s => (s + 1) % count), SLIDESHOW_DELAY_MS);
    return () => window.clearTimeout(t);
  }, [paused, selected, count]);

  useEffect(() => {
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => { if (pref.matches) { setPaused(true); setSelected(0); } };
    pref.addEventListener("change", onChange);
    return () => pref.removeEventListener("change", onChange);
  }, []);

  return <section aria-roledescription="carousel" aria-label="Daughter of Ellen introduction" className="hero-keep hero-split relative isolate overflow-hidden bg-background pt-24 text-foreground">
    <div className="hero-solid-right" aria-hidden="true" />
    <div className="hero-split-content mx-auto grid max-w-7xl items-center">
      <div className="hero-split-copy min-w-0">
        <span className="rule-copper" aria-hidden="true" />
        <h1 className="font-heading font-bold leading-tight">{brand.tagline}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{brand.descriptor}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="hero-primary"><Link to="/get-support">Get Support</Link></Button>
          <Button asChild variant="outline" size="lg" className="hero-secondary"><Link to="/partner">Partner With Us</Link></Button>
          <Button asChild variant="link" size="lg" className="px-0"><Link to="/learn">Learn &amp; Train</Link></Button>
        </div>
      </div>
    <div className="hero-split-media relative min-w-0">
    <img src="/images/doe-mark-cream.png" alt="" aria-hidden="true" className="hero-signature" />
    <div className="hero-collage relative min-w-0 pb-14 pl-6 pr-3 pt-6 lg:pb-20 lg:pl-10">
    <div className="hero-photo relative aspect-[4/3] overflow-hidden rounded-2xl bg-authority">
      {SLIDES.map((slide, i) => <div key={slide.key} aria-hidden={selected !== i} className={cn("absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none", selected === i ? "opacity-100" : "opacity-0")}>
        {slide.src
          ? <img src={slide.src} alt={slide.alt} className="h-full w-full object-cover object-[center_30%]" decoding="async" />
          : <video ref={video} muted loop playsInline preload="metadata" poster={heroImage} aria-hidden="true" className="h-full w-full object-cover" src="/hero-video.webm" />}
      </div>)}
      <Button variant="dark" size="icon" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play introduction slideshow" : "Pause introduction slideshow"} aria-pressed={paused} title={paused ? "Play slideshow" : "Pause slideshow"} className="absolute bottom-4 right-4 z-10">{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</Button>
    </div>
    <img src={familyImage} alt="A parent and young child looking at a laptop screen together at home" className="hero-photo absolute bottom-0 left-0 aspect-[4/3] w-[42%] border-4 border-background object-cover" />
    <img src={highFiveImage} alt="Students celebrating with a high five outside a university building" className="hero-photo absolute right-0 top-0 aspect-[4/5] w-[24%] border-4 border-background object-cover" />
    </div>
    </div>
    </div>
  </section>;
};
export default HeroSection;
