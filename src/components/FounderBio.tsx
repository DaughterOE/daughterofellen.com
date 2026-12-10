import { ContentBand, ImageTextRow } from "@/components/InstitutionalLayout";
import { organisation } from "@/lib/institutionalContent";

const FounderBio = ({ showName = true, sectionTitle }: { showName?: boolean; sectionTitle?: string }) => (
  <ContentBand title={sectionTitle}>
    <ImageTextRow slot="founder.body1" portrait title={showName ? organisation.founderName : undefined}>
      <p>{organisation.independent}</p>
      <p className="font-semibold text-foreground">{organisation.founderName}, {organisation.founderTitle}</p>
      <p>{organisation.founderSummary}</p>
      <p>DOE works with children, adults, professionals and persons with disabilities to build more inclusive communities and systems.</p>
      <p><a href="mailto:founder@daughterofellen.org" className="text-secondary-text underline underline-offset-4">founder@daughterofellen.org</a></p>
    </ImageTextRow>
  </ContentBand>
);

export default FounderBio;
