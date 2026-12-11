import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HERO_VIDEO_DURATION_MS, SLIDESHOW_DELAY_MS } from "@/lib/presentation";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/institutionalContent";
import { cn } from "@/lib/utils";
import heroImage from "@/assets/hero-poster.jpg";
import familyImage from "@/assets/hero-family.jpg";
import highFiveImage from "@/assets/hero-students-highfive.jpg";
import lawnImage from "@/assets/hero-students-lawn.jpg";

type Slide = { key: string; alt: string; duration: number; src?: string };

/** Original full-bleed hero with blue overlay; the background film plays first, then photos, with a pause control and manual Previous and Next. */
const SLIDES: readonly Slide[] = [
  { key: "film", alt: "", duration: HERO_VIDEO_DURATION_MS },
  { key: "family", src: familyImage, alt: "A parent and young child looking at a laptop screen together at home", duration: SLIDESHOW_DELAY_MS },
  { key: "highfive", src: highFiveImage, alt: "Students celebrating with a high five outside a university building", duration: SLIDESHOW_DELAY_MS },
  { key: "lawn", src: lawnImage, alt: "Students sitting in a circle on a lawn, studying together around a laptop", duration: SLIDESHOW_DELAY_MS },
];

const HeroSection = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    if (paused || selected !== 0) {
      clip.pause();
      return;
    }
    clip.play().catch(() => undefined);
  }, [paused, selected]);
  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setSelected(s => (s + 1) % SLIDES.length), SLIDES[selected].duration);
    return () => window.clearTimeout(t);
  }, [paused, selected]);
  const count = SLIDES.length;
  const go = (step: number) => setSelected(s => (s + step + count) % count);
  return <section aria-roledescription="carousel" aria-label="Daughter of Ellen introduction" className="hero-keep relative isolate overflow-hidden bg-authority text-authority-foreground">
    <div className="absolute inset-0 -z-20">
      {SLIDES.map((slide, i) => <div key={slide.key} aria-hidden={selected !== i} className={cn("absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none", selected === i ? "opacity-100" : "opacity-0")}>
        {slide.src
          ? <img src={slide.src} alt={slide.alt} className="h-full w-full object-cover object-[center_30%]" decoding="async" />
          : <video ref={video} muted loop playsInline preload="metadata" poster={heroImage} aria-hidden="true" className="h-full w-full object-cover object-[center_30%]">
            <source src="/hero-video.webm" type="video/webm" />
            <source src="/hero-video.mov" type="video/quicktime" />
          </video>}
      </div>)}
    </div>
    <div className="hero-scrim absolute inset-0 -z-10" />
    {count > 1 && <>
      <Button type="button" variant="ghost" size="icon" onClick={() => go(-1)} aria-label="Previous photo" className="photo-arrow absolute left-2 top-1/2 z-10 -translate-y-1/2 md:left-4"><ChevronLeft aria-hidden="true" /></Button>
      <Button type="button" variant="ghost" size="icon" onClick={() => go(1)} aria-label="Next photo" className="photo-arrow absolute right-2 top-1/2 z-10 -translate-y-1/2 md:right-4"><ChevronRight aria-hidden="true" /></Button>
      <Button type="button" variant="ghost" size="icon" onClick={() => setPaused(v => !v)} aria-pressed={paused} aria-label={paused ? "Play introduction slideshow" : "Pause introduction slideshow"} className="photo-arrow absolute bottom-4 right-2 z-10 md:right-4">{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</Button>
    </>}
    <p className="sr-only" aria-live="polite">Slide {selected + 1} of {count}</p>
    <div className="mx-auto flex min-h-[640px] max-w-7xl flex-col justify-end px-5 pb-8 pt-40 md:min-h-[760px] md:px-16 md:pb-12">
      <div className="max-w-2xl bg-authority/80 p-[16px] md:p-10">
        <span className="rule-copper" aria-hidden="true" />
        <h1 className="font-heading text-3xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{brand.tagline}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl">{brand.descriptor}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild size="lg"><Link to="/get-support">Get Support</Link></Button>
          <Button asChild variant="outline" size="lg" className="hero-quiet"><Link to="/partner">Partner With Us</Link></Button>
          <Button asChild variant="outline" size="lg" className="hero-quiet"><Link to="/learn">Learn &amp; Train</Link></Button>
        </div>
      </div>
    </div>
  </section>;
};
export default HeroSection;
