import { useLocation } from "react-router-dom";
import { ContentBand, ImageTextRow, PageHeading } from "@/components/InstitutionalLayout";
import { pendingPages } from "@/lib/pendingPages";
import NotFound from "@/pages/NotFound";

export default function PendingPage() {
  const { pathname } = useLocation();
  const page = pendingPages.find(item => item.path === pathname);
  if (!page) return <NotFound />;

  return <main className="pt-24">
    <PageHeading title={page.title} slot={page.hero} parent={page.parent} />
    <ContentBand>
      <ImageTextRow slot="contact.body1" title="Content awaiting approval">
        <p>For enquiries, contact <a href="mailto:info@daughterofellen.org">info@daughterofellen.org</a>.</p>
      </ImageTextRow>
    </ContentBand>
  </main>;
}