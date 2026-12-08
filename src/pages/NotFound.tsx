import { ActionLink, ContentBand, PageHeading } from "@/components/InstitutionalLayout";

const NotFound = () => {
  return (
    <main className="pt-24">
      <PageHeading title="Page not found" description="The page may have moved, or the address may be incomplete." slot="about.hero" />
      <ContentBand><p className="mb-8">Let us help you find your next step.</p><div className="flex flex-wrap gap-4"><ActionLink to="/">Home</ActionLink><ActionLink to="/get-support" secondary>Get Support</ActionLink><ActionLink to="/contact" secondary>Contact</ActionLink></div></ContentBand>
    </main>
  );
};

export default NotFound;
