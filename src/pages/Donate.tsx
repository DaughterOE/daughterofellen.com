import { useState } from "react";
import { ActionLink, CalloutBand, ContentBand, ImageTextRow, PageHeading } from "@/components/InstitutionalLayout";
import { Button } from "@/components/ui/button";
import { giving, givingAreas, givingFrequencies } from "@/lib/engagementContent";

export default function Donate() {
  const [area, setArea] = useState<string>(givingAreas[0]);
  const [frequency, setFrequency] = useState<string>(givingFrequencies[0]);
  const [status, setStatus] = useState("");
  return <main className="pt-24">
    <PageHeading title="Support Our Work" description="Community Support · Inclusive Education · DOE Access Fund · General Organisational Support" parent={{ label: "Get Involved", path: "/get-involved" }} />
    <ContentBand title="Pick where to give" id="giving">
      <fieldset><legend className="sr-only">Contribution area</legend><div className="grid gap-4 sm:grid-cols-2">{givingAreas.map(item => <label key={item} className={`flex cursor-pointer items-center gap-4 rounded-md border-2 p-6 ${area === item ? "border-primary bg-card" : "border-border bg-background"}`}>
        <input type="radio" name="giving-area" value={item} checked={area === item} onChange={() => { setArea(item); setStatus(""); }} className="h-5 w-5 shrink-0 accent-primary" /><span className="font-heading text-lg font-semibold">{item}</span>
      </label>)}</div></fieldset>
      <fieldset className="mt-10"><legend className="mb-4 font-heading text-xl">Contribution frequency</legend><div className="flex flex-wrap gap-4">{givingFrequencies.map(item => <label key={item} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border-2 px-5 py-3 ${frequency === item ? "border-primary bg-card" : "border-border"}`}>
        <input type="radio" name="giving-frequency" value={item} checked={frequency === item} onChange={() => { setFrequency(item); setStatus(""); }} className="h-5 w-5 accent-primary" /><span className="font-semibold">{item}</span>
      </label>)}</div></fieldset>
      <div className="mt-10 border-l-2 border-copper pl-6"><p className="font-semibold">How to give</p><p className="mt-2 break-words text-muted-foreground">{giving.accountStatus}</p><p className="mt-2 text-muted-foreground">Contributions cannot be processed here yet.</p></div>
      <Button className="mt-6" type="button" onClick={() => setStatus(`Your selection: ${frequency} giving to ${area}. Email info@daughterofellen.org to complete your contribution. No payment has been taken on this page.`)}>Make a Contribution</Button>
      <p role="status" className="mt-4 max-w-3xl text-lg">{status}</p>
      <div className="mt-6"><ActionLink to="mailto:partnerships@daughterofellen.org?subject=Corporate%20or%20Designated%20Giving%20Enquiry" secondary>Corporate or designated giving enquiry</ActionLink></div>
    </ContentBand>
    <ContentBand tone="tint"><ImageTextRow slot="donate.body1" title="Support Our Work"><p>Community Support. Inclusive Education. DOE Access Fund. General Organisational Support.</p><div className="flex flex-wrap gap-4"><ActionLink to="/impact">Explore Our Impact</ActionLink><ActionLink to="/projects/access-fund" secondary>DOE Access Fund</ActionLink></div></ImageTextRow></ContentBand>
    <CalloutBand>Support Our Work</CalloutBand>
    <ContentBand><p className="text-lg">{giving.footer}</p><p className="mt-3 text-muted-foreground">Every contribution is acknowledged by the DOE team.</p></ContentBand>
  </main>;
}