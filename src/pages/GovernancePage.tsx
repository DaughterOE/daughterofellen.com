import { useLocation } from "react-router-dom";
import { CalloutBand, ContentBand, ImageTextRow, PageHeading } from "@/components/InstitutionalLayout";
import EnquiryForm from "@/components/EnquiryForm";
import { analyticsDisclosure, draftNotice, governancePages, hostingDisclosure } from "@/lib/governance";
import NotFound from "@/pages/NotFound";

export default function GovernancePage() {
  const { pathname } = useLocation();
  const page = governancePages.find(item => item.path === pathname);
  if (!page) return <NotFound />;
  const privacy = pathname === "/privacy" || pathname === "/cookies";
  return <main className="pt-24">
    <PageHeading title={page.title} description={draftNotice} slot={page.hero} />
    <ContentBand><ImageTextRow slot="about.body1" title="Draft for review"><p className="font-semibold">{draftNotice}</p><p>Approved wording, responsible contact and review date: [TO BE CONFIRMED BY DOE]</p></ImageTextRow></ContentBand>
    {page.sections.map((title, index) => <ContentBand key={title} title={title} tone={index % 2 ? "tint" : "default"}><p className="text-lg text-muted-foreground">{draftNotice}</p></ContentBand>)}
    {privacy && <ContentBand title="Current website services: factual review notes" tone="muted">
      <p>{draftNotice}</p>
      <h3 className="mb-4 mt-8 font-heading text-xl">Hosting and visitor analytics</h3>
      <p>{hostingDisclosure}</p>
      {analyticsDisclosure.map(text => <p key={text}>{text}</p>)}
      <p>Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable's privacy policy</a> explains how it handles it.</p>
      <h3 className="mb-4 mt-8 font-heading text-xl">Forms, sign-in and preferences</h3>
      <p>Information entered in website forms is stored in DOE's Lovable Cloud database and can be reviewed by authorised DOE administrators. Depending on the form, this includes names, email addresses, telephone numbers, organisations, messages and the interests or needs you share. Email notifications and acknowledgements use Resend when the sender domain is verified. Confidential complaint content is not included in the new complaint form's email notifications.</p>
      <p>Administrator sign-in stores authentication information in browser storage to keep the session active. The dark/light theme preference is also stored in your browser. These are not advertising or analytics cookies.</p>
      <h3 className="mb-4 mt-8 font-heading text-xl">External services</h3>
      <p>Google Fonts supplies the website fonts and receives requests from your browser. Existing video clips use YouTube's privacy-enhanced embed domain; playing a video connects to YouTube. External Google Docs, event-registration pages, the volunteer portal and WhatsApp receive data when you use their links or services. Their own privacy terms apply.</p>
      <p>DOE's form-data retention periods, lawful bases, rights procedures and third-party arrangements: {draftNotice}</p>
    </ContentBand>}
    <CalloutBand>{draftNotice}</CalloutBand>
    {page.form && <ContentBand title={page.form === "complaints-feedback" ? "Confidential submission" : "Report an access problem"} tone="muted">
      {page.form === "complaints-feedback" ? <><p className="mb-6 max-w-3xl text-lg">Submissions are stored in DOE's protected inbox for authorised administrators. Complaint content is not included in email notifications. [CONFIDENTIAL HANDLING AND ESCALATION PROCESS PENDING GOVERNANCE REVIEW]</p></>
        : <p className="mb-6 max-w-3xl text-lg">Tell us the page you were using, the access problem and what would help. Device or assistive-technology details are optional.</p>}
      <EnquiryForm source={page.form} />
    </ContentBand>}
    <ContentBand title="Contact DOE"><p><a href="mailto:info@daughterofellen.org">info@daughterofellen.org</a></p></ContentBand>
  </main>;
}