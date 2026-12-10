import { ActionLink, CalloutBand, ContentBand, ImageTextRow, PageHeading } from "@/components/InstitutionalLayout";
import EnquiryForm from "@/components/EnquiryForm";
import { tanaa } from "@/lib/engagementContent";

export default function Tanaa() {
  return <main className="pt-24">
    <PageHeading title={tanaa.title} eyebrow={tanaa.label} description={tanaa.subtitle} crumb="TANAA 1.0" parent={{ label: "Events", path: "/events" }}
      action={<div className="flex flex-wrap gap-4"><ActionLink to="/tanaa#sponsorship">Become a Partner</ActionLink><ActionLink to="/tanaa#delegate-interest" secondary>Register Interest</ActionLink></div>} />
    <ContentBand tone="authority"><p className="font-heading text-sm font-semibold tracking-widest text-authority-foreground">{tanaa.location}</p><h2 className="mt-6 max-w-4xl font-heading text-3xl leading-tight md:text-4xl">{tanaa.theme}</h2><p className="mt-6 text-2xl text-authority-foreground">{tanaa.tagline}</p><p className="mt-6">Details coming soon</p></ContentBand>
    <ContentBand><ImageTextRow slot="tanaa.body1" title="Purpose"><p>{tanaa.subtitle}</p><p>TANAA 1.0 brings together policymakers, educators, employers, families, advocates and neurodivergent people to move from awareness to action on inclusion and accessibility across Africa.</p><p>Details coming soon</p></ImageTextRow></ContentBand>
    <ContentBand title="Programme pillars" tone="tint"><ul className="max-w-3xl list-disc space-y-2 pl-6 text-lg"><li>Inclusive education and learning</li><li>Workplace inclusion and economic participation</li><li>Technology and accessibility</li><li>Policy, rights and systems change</li><li>Community, family and wellbeing</li></ul><p className="mt-4 text-lg">Details coming soon</p></ContentBand>
    <ContentBand title="Two cities. One assembly."><div className="grid gap-8 md:grid-cols-2">{["Lagos", "Abuja"].map(city => <article key={city} className="border-t-2 border-copper pt-6"><h3 className="font-heading text-3xl">{city}</h3><p className="mt-4 text-muted-foreground">Details coming soon</p></article>)}</div></ContentBand>
    <CalloutBand>{tanaa.tagline}</CalloutBand>
    <ContentBand title="Sponsorship enquiry" id="sponsorship"><EnquiryForm source="tanaa-sponsorship" /></ContentBand>
    <ContentBand title="Speaker expression of interest" tone="muted" id="speaker-interest"><EnquiryForm source="tanaa-speaker" /></ContentBand>
    <ContentBand title="Delegate interest" id="delegate-interest"><EnquiryForm source="tanaa-delegate" /></ContentBand>
  </main>;
}