import { CalloutBand, ContentBand, TextCards, ImageTextRow, NumberedSteps, PageHeading } from "@/components/InstitutionalLayout";

const domains = [
  { title: "Early Identification", description: "Commitments to accessible, timely, and culturally competent developmental screening across Nigeria" },
  { title: "Education", description: "Commitments to inclusive classroom practice, teacher training, and curriculum reform" },
  { title: "Employment", description: "Commitments to neurodiversity-affirming hiring practices and workplace accommodation frameworks" },
  { title: "Policy and Legislation", description: "Commitments to stronger implementation and enforcement of existing disability law, and advocacy for legislative reform" },
  { title: "Community and Belonging", description: "Commitments to reducing stigma, building peer networks, and creating public environments that actively include neurodivergent individuals" },
];

const nextSteps = [
  "Formally submitted to the Federal Ministry of Education, the Ministry of Humanitarian Affairs, and the National Assembly",
  "Published and distributed to all conference delegates, partner organizations, and media contacts",
  "Used as the basis for Daughter of Ellen's annual policy scorecard, tracking progress against commitments year on year",
  "Updated and expanded at each subsequent annual conference, growing in scope and strengthening its accountability mechanisms",
];

const AbujaDeclaration = () => (
  <main className="pt-24">
    <PageHeading title="The Abuja Declaration" description="A Living Document for Lasting Change" parent={{ label: "Projects", path: "/projects" }} />

    <ContentBand>
      <ImageTextRow slot="abuja-declaration.body1" title="What Is the Abuja Declaration">
        <p>The Abuja Declaration on Neurodivergence Inclusion is a proposed policy commitment document intended to bring together the voices of parents, educators, employers, policymakers, clinicians, neurodivergent individuals and persons with disabilities.</p>
        <p>Its co-creation, adoption and submission status have not yet been confirmed by DOE.</p>
        <p className="font-semibold">[STATUS TO BE CONFIRMED BY DOE]</p>
      </ImageTextRow>
    </ContentBand>

    <CalloutBand>"The Abuja Declaration is not a document. It is a commitment. And commitments require accountability."</CalloutBand>

    <ContentBand title="What the Declaration Covers" tone="muted">
      <p className="mb-8 text-lg leading-relaxed text-muted-foreground">The Declaration addresses five domains of inclusion:</p>
      <TextCards items={domains} />
    </ContentBand>

    <ContentBand>
      <ImageTextRow slot="abuja-declaration.body2" title="How the Declaration Lives Beyond the Conference" reverse>
        <p>Subject to DOE confirming its adoption and next steps, the proposed plans are for the Abuja Declaration to be:</p>
      </ImageTextRow>
      <div className="mt-10"><NumberedSteps items={nextSteps.map(title => ({ title }))} /></div>
    </ContentBand>
  </main>
);

export default AbujaDeclaration;
