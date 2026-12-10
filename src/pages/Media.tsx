import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import ScrollReveal from "@/components/ScrollReveal";
import { Callout, ContentBand, ImageTextRow, PageHeading } from "@/components/InstitutionalLayout";
import { Button } from "@/components/ui/button";
import EnquiryForm from "@/components/EnquiryForm";
import { coverageOutlets } from "@/lib/mediaCoverage";

type MediaFeature = {
  id: string;
  outlet_name: string;
  feature_title: string;
  description: string | null;
  media_type: "radio" | "tv" | "print" | "online";
  thumbnail_url: string | null;
  audio_url: string | null;
  video_url: string | null;
  article_url: string | null;
  feature_date: string | null;
};

const TYPE_META: Record<string, { label: string; badgeClass: string }> = {
  radio: { label: "Radio", badgeClass: "bg-forest text-cream" },
  tv: { label: "TV", badgeClass: "bg-destructive text-destructive-foreground" },
  print: { label: "Print", badgeClass: "bg-secondary text-secondary-foreground" },
  online: { label: "Online", badgeClass: "bg-forest-light text-cream" },
};

const Media = () => {
  const [items, setItems] = useState<MediaFeature[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("media_features")
        .select("*")
        .eq("is_visible", true)
        .order("display_order", { ascending: true })
        .order("feature_date", { ascending: false, nullsFirst: false });
      setItems((data as MediaFeature[] | null) || []);
      setFailed(Boolean(error));
      setLoading(false);
    })();
  }, []);

  return (
    <main className="pt-24">
      <PageHeading title="Media Coverage" description="Coverage and appearances" parent={{ label: "Our Impact", path: "/impact" }} />

      <ContentBand>
        <ImageTextRow slot="media.body1" title="Press &amp; Media">
          <Callout>Coverage and appearances</Callout>
        </ImageTextRow>
      </ContentBand>

      <ContentBand title="Coverage and appearances" tone="tint">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coverageOutlets.map(item => <article key={item.outlet} className="rounded-md border border-border bg-background p-6">
            <p className="mb-3 text-base font-semibold text-secondary-text">{item.type}</p>
            <h3 className="border-t-2 border-copper pt-4 font-heading text-2xl">{item.outlet}</h3>
            <dl className="mt-5 space-y-4 text-base text-muted-foreground">
              <div><dt className="font-semibold text-foreground">Date</dt><dd>[TO CONFIRM]</dd></div>
              <div><dt className="font-semibold text-foreground">Programme title</dt><dd>[TO CONFIRM]</dd></div>
              <div><dt className="font-semibold text-foreground">{item.type === "Television" ? "Link or video clip" : "Article link"}</dt><dd>[LINK PENDING]</dd></div>
            </dl>
          </article>)}
        </div>
      </ContentBand>

      {/* GRID */}
      <section className="section-padding bg-tint">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="mb-8 font-heading text-3xl">Published coverage and appearances</h2>
          {loading ? (
            <p className="text-center text-muted-foreground">Loading features...</p>
          ) : failed ? <p role="status">Published coverage could not be loaded. Please try again later.</p> : items.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-10 text-center">
              <p className="text-muted-foreground">
                Media features will appear here as they are added.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item, i) => (
                <ScrollReveal key={item.id} delay={i * 80}>
                  <MediaCard item={item} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
      <ContentBand title="Press releases"><p>[PRESS RELEASES PENDING DOE APPROVAL]</p></ContentBand>
      <ContentBand title="Media enquiry" tone="muted"><EnquiryForm source="media-enquiry" /></ContentBand>
      <ContentBand title="Press kit" tone="tint"><p className="mb-6">[APPROVED PRESS KIT PENDING]</p><Button asChild variant="outline"><a href="/documents/doe-press-kit-placeholder.pdf" download>Download press kit (placeholder PDF)</a></Button></ContentBand>
    </main>
  );
};

const MediaCard = ({ item }: { item: MediaFeature }) => {
  const meta = TYPE_META[item.media_type];

  const button = renderButton(item);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md border border-border bg-card">

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-secondary-text">
          {item.outlet_name}
        </p>
        <p className="mt-2 text-base text-muted-foreground">{meta?.label ?? "Media"}</p>
        <h3 className="mt-2 font-heading text-xl font-bold leading-snug text-foreground">
          {item.feature_title}
        </h3>
        {item.description && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        )}
        {item.feature_date && (
          <p className="mt-3 text-xs text-muted-foreground">
            {new Date(item.feature_date).toLocaleDateString("en-GB", {
              day: "numeric", month: "long", year: "numeric",
            })}
          </p>
        )}
        <div className="mt-auto pt-5">{button}</div>
      </div>
    </article>
  );
};

function getYouTubeId(url: string): string | null {
  const patterns = [
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

function renderButton(item: MediaFeature) {
  const baseClasses =
    "inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:shadow-md";

  if (item.media_type === "tv" && item.video_url) {
    const ytId = getYouTubeId(item.video_url);
    return (
      <div className="space-y-3">
        {ytId ? (
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-authority">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${ytId}?cc_load_policy=1`}
              title={item.feature_title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        ) : null}
        <a href={item.video_url} target="_blank" rel="noreferrer"
          className={`${baseClasses} bg-primary text-primary-foreground hover:bg-copper-text hover:text-authority-foreground`}>
          Watch on YouTube
        </a>
        <details className="mt-4"><summary className="min-h-11 cursor-pointer py-2 font-semibold">Captions and transcript</summary><p className="mt-3">Captions: [VERIFIED CAPTIONS TO BE PROVIDED BY DOE]. Transcript: [TRANSCRIPT TO BE PROVIDED BY DOE].</p></details>
      </div>
    );
  }
  if (item.media_type === "radio" && item.audio_url) {
    return (
      <div className="space-y-3">
        <audio controls className="w-full">
          <source src={item.audio_url} />
        </audio>
        <p>[AUDIO TRANSCRIPT TO BE PROVIDED BY DOE]</p>
        <a href={item.audio_url} target="_blank" rel="noreferrer"
          className={`${baseClasses} bg-forest text-cream`}>
          Listen to Feature
        </a>
      </div>
    );
  }
  if (item.media_type === "print" && item.article_url) {
    return (
      <a href={item.article_url} target="_blank" rel="noreferrer"
        className={`${baseClasses} bg-secondary text-secondary-foreground`}>
        Read Feature
      </a>
    );
  }
  const fallbackUrl = item.article_url || item.video_url || item.audio_url;
  if (fallbackUrl) {
    return (
      <a href={fallbackUrl} target="_blank" rel="noreferrer"
        className={`${baseClasses} bg-forest text-cream`}>
        View Feature
      </a>
    );
  }
  return null;
}

export default Media;
