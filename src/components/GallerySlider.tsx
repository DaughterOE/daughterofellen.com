import { useState, useMemo, useRef, useEffect } from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { SLIDESHOW_DELAY_MS } from "@/lib/presentation";

type Img = string;

interface GallerySliderProps {
  images: Img[];
  alt: string;
}

const GallerySlider = ({ images, alt }: GallerySliderProps) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [api, setApi] = useState<CarouselApi>();

  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const plugin = useMemo(() => Autoplay({ delay: SLIDESHOW_DELAY_MS, stopOnInteraction: false, playOnInit: !window.matchMedia("(prefers-reduced-motion: reduce)").matches }), []);
  useEffect(() => {
    const autoplay = api?.plugins().autoplay;
    if (!autoplay) return;
    if (paused || lightboxIndex !== null) autoplay.stop(); else autoplay.play();
  }, [paused, lightboxIndex, api]);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { if (preference.matches) setPaused(true); };
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <>
      <Carousel
        setApi={setApi}
        plugins={[plugin]}
        opts={{ align: "start", loop: true }}
        className="mt-10"
      >
        <CarouselContent>
          {images.map((img, i) => (
            <CarouselItem key={i} className="basis-full">
              <Button
                type="button"
                variant="ghost"
                aria-label={`Expand ${alt}, photo ${i + 1} of ${images.length}`}
                onClick={event => { trigger.current = event.currentTarget; setLightboxIndex(i); }}
                className="group relative h-auto p-0 block aspect-[3/2] w-full overflow-hidden rounded-md bg-muted"
              >
                <img
                  src={img}
                  alt={`${alt}, photo ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                <span aria-hidden="true" className="absolute bottom-3 right-3 rounded-md bg-lightbox/80 px-3 py-1.5 text-sm font-semibold text-lightbox-foreground">Expand</span>
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <Button variant="outline" className="mt-4" onClick={() => setPaused(!paused)} aria-label={paused ? "Play gallery slideshow" : "Pause gallery slideshow"}>{paused ? "Play" : "Pause"}</Button>

      <DialogPrimitive.Root open={lightboxIndex !== null} onOpenChange={(open) => !open && setLightboxIndex(null)}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-lightbox/90" />
          <DialogPrimitive.Content aria-describedby={undefined} onCloseAutoFocus={event => { event.preventDefault(); trigger.current?.focus(); }} onKeyDown={event => { if (lightboxIndex === null) return; if (event.key === "ArrowLeft") { event.preventDefault(); setLightboxIndex((lightboxIndex - 1 + images.length) % images.length); } if (event.key === "ArrowRight") { event.preventDefault(); setLightboxIndex((lightboxIndex + 1) % images.length); } }} className="fixed inset-0 z-50 flex items-center justify-center p-4 focus:outline-none md:p-16">
            <DialogPrimitive.Title className="sr-only">{alt}</DialogPrimitive.Title>
            {lightboxIndex !== null && (
              <div className="relative w-full min-w-0 max-w-6xl">
                <img src={images[lightboxIndex]} alt={`${alt}, photo ${lightboxIndex + 1} of ${images.length}`} className="mx-auto max-h-[60dvh] max-w-full w-auto rounded-md object-contain" />
                <p className="mt-4 text-center text-base text-lightbox-foreground" aria-live="polite">{alt} · Photo {lightboxIndex + 1} of {images.length}</p>
                {images.length > 1 && <>
                  <div className="mt-4 flex flex-wrap justify-center gap-4"><Button variant="outline" type="button" aria-label="Previous photo" onClick={() => setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)} className="border-lightbox-foreground text-lightbox-foreground hover:bg-lightbox"><span className="text-sm font-semibold">Previous</span></Button>
                  <Button variant="outline" type="button" aria-label="Next photo" onClick={() => setLightboxIndex((lightboxIndex + 1) % images.length)} className="border-lightbox-foreground text-lightbox-foreground hover:bg-lightbox"><span className="text-sm font-semibold">Next</span></Button></div>
                </>}
              </div>
            )}
            <DialogPrimitive.Close aria-label="Close photo" className="fixed right-4 top-4 rounded-md border border-lightbox-foreground/70 px-4 py-3 text-lightbox-foreground hover:bg-lightbox"><span className="text-sm font-semibold">Close</span></DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
};

export default GallerySlider;
