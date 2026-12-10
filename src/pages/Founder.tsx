import { PageHeading } from "@/components/InstitutionalLayout";
import FounderBio from "@/components/FounderBio";

const Founder = () => <main className="pt-24">
  <PageHeading title="Eyvonne Eleko" description="Founder, Daughter of Ellen" parent={{ label: "About", path: "/about" }} showImage={false} />
  <FounderBio showName={false} />
</main>;

export default Founder;
