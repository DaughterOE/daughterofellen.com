import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/institutionalContent";
import { cn } from "@/lib/utils";
import heroImage from "@/assets/hero-poster.jpg";
import familyImage from "@/assets/hero-family.jpg";
import highFiveImage from "@/assets/hero-students-highfive.jpg";
import lawnImage from "@/assets/hero-students-lawn.jpg";
import { useEffect, useRef, useState } from "react";

const SLIDE_DELAY = 6000;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SLIDES = [
  { key: "video", label: "Background film" },
  { key: "family", label: "Family photo", src: familyImage, alt: "A parent and young child looking at a laptop screen together at home" },
  { key: "highfive", label: "Students photo", src: highFiveImage, alt: "Students celebrating with a high five outside a university building" },
  { key: "lawn", label: "Study group photo", src: lawnImage, alt: "Students sitting in a circle on a lawn, studying together around a laptop" },
];

const control = "inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-authority-foreground/70 px-3 text-sm font-semibold text-authority-foreground transition-colors duration-200 hover:bg-authority-foreground hover:text-authority";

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
    const t = window.setTimeout(() => setSelected(s => (s + 1) % count), SLIDE_DELAY);
    return () => window.clearTimeout(t);
  }, [paused, selected, count]);

  useEffect(() => {
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => { if (pref.matches) { setPaused(true); setSelected(0); } };
    pref.addEventListener("change", onChange);
    return () => pref.removeEventListener("change", onChange);
  }, []);

  const go = (i: number) => { setPaused(true); setSelected((i + count) % count); };

  return <section aria-roledescription="carousel" aria-label="Daughter of Ellen introduction" className="relative isolate overflow-hidden bg-authority text-authority-foreground">
    <div className="absolute inset-0 -z-20">
      {SLIDES.map((slide, i) => <div key={slide.key} aria-hidden={selected !== i} className={cn("absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none", selected === i ? "opacity-100" : "opacity-0")}>
        {slide.src
          ? <img src={slide.src} alt={slide.alt} className="h-full w-full object-cover object-[center_30%]" decoding="async" />
          : <video ref={video} muted loop playsInline preload="metadata" poster={heroImage} aria-hidden="true" className="h-full w-full object-cover" src="/hero-video.webm" />}
      </div>)}
    </div>
    <div className="hero-scrim absolute inset-0 -z-10" />
    <div className="mx-auto flex min-h-[640px] max-w-7xl flex-col justify-end px-5 pb-8 pt-40 md:min-h-[760px] md:px-12 md:pb-12">
      <div className="max-w-2xl bg-authority/80 p-[16px] md:p-10">
        <span className="rule-copper" aria-hidden="true" />
        <h1 className="font-heading font-bold leading-[1.02] text-3xl sm:text-5xl lg:text-7xl">{brand.tagline}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl">{brand.descriptor}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-authority-foreground text-authority hover:bg-secondary"><Link to="/get-support">Get Support</Link></Button>
          <Button asChild variant="outline" size="lg" className="border-authority-foreground bg-transparent text-authority-foreground hover:bg-authority-foreground hover:text-authority"><Link to="/learn">Learn &amp; Train</Link></Button>
          <Button asChild variant="outline" size="lg" className="border-authority-foreground bg-transparent text-authority-foreground hover:bg-authority-foreground hover:text-authority"><Link to="/partner">Partner With Us</Link></Button>
        </div>
      </div>
      <div role="group" aria-label="Slideshow controls" className="mt-4 flex w-fit flex-wrap items-center gap-2 bg-authority/80 p-2">
        <Button variant="outline" type="button" className={control} onClick={() => go(selected - 1)} aria-label="Previous slide">Previous</Button>
        <p className="m-0 flex h-11 min-w-20 items-center justify-center px-2 text-sm font-semibold" aria-live="polite"><span className="sr-only">Slide </span>{selected + 1} / {count}<span className="sr-only">: {SLIDES[selected].label}</span></p>
        <Button variant="outline" type="button" className={control} onClick={() => go(selected + 1)} aria-label="Next slide">Next</Button>
        <Button variant="outline" type="button" className={control} onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? "Play" : "Pause"}</Button>
      </div>
    </div>
  </section>;
};
export default HeroSection;
