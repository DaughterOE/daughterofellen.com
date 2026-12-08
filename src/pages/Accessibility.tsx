import { CalloutBand, ContentBand, ImageTextRow, PageHeading } from "@/components/InstitutionalLayout";

export default function Accessibility() {
  return <main className="pt-24">
    <PageHeading title="Accessibility statement" description="Access and participation matter to us." slot="about.hero" />
    <ContentBand><ImageTextRow slot="contact.body1" title="Our commitment">
      <p>We aim to make the Daughter of Ellen website accessible to everyone, including people who use assistive technology. Our target is the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA.</p>
      <p>We are improving readable text, colour contrast, keyboard navigation, visible focus, labelled forms and reduced-motion options. This is ongoing work, not a claim that every part of the website is fully compliant.</p>
    </ImageTextRow></ContentBand>
    <ContentBand title="Known limitations" tone="tint">
      <p>Some event reports and documents, third-party registration pages and embedded media may not offer the same level of accessibility. Captions, transcripts, document accessibility and assistive-technology testing still need review.</p>
      <p>If any content is difficult to use, please contact us. We will discuss another format or another way to access it.</p>
    </ContentBand>
    <CalloutBand>Inclusion should be designed in, not added later.</CalloutBand>
    <ContentBand title="Report a barrier" tone="muted">
      <p>Email <a href="mailto:info@daughterofellen.org">info@daughterofellen.org</a> to report an accessibility problem or request content in another format. Tell us which page you were using, what happened and what would help you access the information. Share details about your device or assistive technology only if you are comfortable doing so.</p>
      <p>Last reviewed: 7 December 2026.</p>
    </ContentBand>
  </main>;
}