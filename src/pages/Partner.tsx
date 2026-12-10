import { Building2, Landmark, GraduationCap, Globe2, Cpu, Users } from "lucide-react";
import { ActionLink, CalloutBand, ContentBand, ImageTextRow, PageHeading } from "@/components/InstitutionalLayout";
import EnquiryForm from "@/components/EnquiryForm";
import { Button } from "@/components/ui/button";
import { partnerDownloads, partnershipTypes, tanaa } from "@/lib/engagementContent";
const icons = [Building2, Landmark, GraduationCap, Globe2, Cpu, Users];
const Partner = () => <main className="pt-24">
  <PageHeading title="Let's Build a More Inclusive Future." description="We work with organisations seeking to advance neurodiversity, disability inclusion, accessibility and equitable participation." crumb="Partner With Us" parent={{ label: "Get Involved", path: "/get-involved" }} action={<ActionLink to="/partner#partnership-opportunities" secondary>Explore Partnership Opportunities</ActionLink>} />
  <ContentBand title="Partnership opportunities" id="partnership-opportunities">
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{partnershipTypes.map((type, index) => {
      const Icon = icons[index];
      return <article key={type} className="flex flex-col gap-6 rounded-md border border-border bg-card p-7">
        {Icon && <Icon aria-hidden="true" className="h-9 w-9 text-secondary-text" strokeWidth={1.5} />}
        <h3 className="font-heading text-xl">{type}</h3>
      </article>;
    })}</div>
  </ContentBand>
  <ContentBand tone="tint"><ImageTextRow slot="partner.body1" title="Work with DOE"><p>We work with organisations seeking to advance neurodiversity, disability inclusion, accessibility and equitable participation.</p><p><a href="mailto:partnerships@daughterofellen.org" className="break-all text-secondary-text underline">partnerships@daughterofellen.org</a></p><div><ActionLink to="/impact" secondary>Explore Our Impact</ActionLink></div></ImageTextRow></ContentBand>
  <ContentBand title="Partnership enquiry" id="partnership-enquiry"><EnquiryForm source="partnership-enquiry" /></ContentBand>
  <CalloutBand>Let's Build a More Inclusive Future.</CalloutBand>
  <ContentBand title="Partnership resources" tone="muted">
    <p className="mb-6 max-w-3xl text-lg text-muted-foreground">Download our corporate profile and impact summary to learn more about DOE's work and how partners can get involved.</p>
    <div className="flex flex-wrap gap-4">{partnerDownloads.map(file => <Button asChild key={file.title} variant="outline" className="h-auto min-h-11 whitespace-normal"><a href={file.href} download>Download {file.title}</a></Button>)}</div>
    {tanaa.prospectus && <div className="mt-6"><ActionLink to={tanaa.prospectus}>Download TANAA Prospectus</ActionLink></div>}
  </ContentBand>
</main>;
export default Partner;
