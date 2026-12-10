import { ActionLink, CalloutBand, ContentBand, ImageTextRow, PageHeading } from "@/components/InstitutionalLayout";
import GallerySlider from "@/components/GallerySlider";
import { events } from "@/lib/events";
import { consentApprovedStories, formatImpactStat, impactData, programmeReportDownloads } from "@/lib/impactData";

export default function Impact() {
  const reports = programmeReportDownloads();
  const stories = consentApprovedStories();
  const gallery = events.find(event => event.slug === impactData.galleryEventSlug)?.gallery ?? [];

  return <main className="pt-24">
    <PageHeading title={impactData.headline} crumb="Our Impact" eyebrow={`OUR IMPACT · ${impactData.year}`} description={impactData.description}
      action={<ActionLink to="/impact#impact-results" secondary>Explore Our Impact</ActionLink>} />

    <ContentBand id="impact-results" tone="authority">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]" aria-label="2026 programme engagements">
        <article className="impact-number-card flex flex-col justify-center rounded-md border border-authority-foreground/25 bg-authority p-8 text-authority-foreground md:p-10">
          <p className="stat-value font-heading font-semibold leading-none">{formatImpactStat(impactData.lead)}</p>
          <h2 className="mt-6 max-w-xs font-heading text-2xl leading-snug">{impactData.lead.label}</h2>
        </article>
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {impactData.stats.map(stat => <article key={stat.id} className="impact-number-card rounded-2xl border border-authority-foreground/25 bg-authority p-6">
            <p className="stat-value border-t-2 border-accent pt-5 font-heading font-semibold leading-none">{formatImpactStat(stat)}</p>
            <h2 className="mt-4 font-heading text-lg leading-normal text-authority-foreground">{stat.label}</h2>
          </article>)}
        </div>
      </div>
      <p className="mt-6 max-w-3xl text-lg text-authority-foreground">{impactData.note}</p>
    </ContentBand>

    <ContentBand tone="tint">
      <ImageTextRow slot="impact.body1" title="Reporting period">
        <p className="font-heading text-3xl font-semibold text-foreground">{impactData.year}</p>
        <p>{impactData.note}</p>
        <p>Figures are drawn from DOE's 2026 programme reports, listed below, and are updated as new reports are completed.</p>
      </ImageTextRow>
    </ContentBand>

    <ContentBand title="Programme reports" id="programme-reports">
      <div className="divide-y divide-border border-y border-border">
        {reports.map(report => <article key={report.slug} className="grid gap-5 py-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div><p className="mb-2 text-sm text-secondary-text">{report.date}</p><h3 className="max-w-3xl font-heading text-xl leading-snug">{report.title}</h3></div>
          <div className="flex flex-wrap gap-3">
            <ActionLink to={report.readUrl} secondary>Read the Report</ActionLink>
            {report.downloadUrl ? <ActionLink to={report.downloadUrl}>Download PDF</ActionLink> : null}
          </div>
        </article>)}
      </div>
      <p className="mt-6">Every report can be read on this website in an accessible web format. For an alternative format, email info@daughterofellen.org.</p>
      {!reports.length && <p>New programme reports will be published here.</p>}
      <div className="mt-8"><ActionLink to="/events/reports" secondary>All Programme Reports</ActionLink></div>
    </ContentBand>

    <ContentBand title="Annual reports" tone="muted" id="annual-reports">
      {impactData.annualReports.length ? <div className="divide-y divide-border">{impactData.annualReports.map(report => <article key={report.downloadUrl} className="flex flex-wrap items-center justify-between gap-6 py-6">
        <div><p className="text-sm text-secondary-text">{report.period}</p><h3 className="mt-2 font-heading text-xl">{report.title}</h3></div>
        <ActionLink to={report.downloadUrl}>Download Annual Report</ActionLink>
      </article>)}</div> : <p className="max-w-3xl text-lg text-muted-foreground">The 2026 annual report will be published here at the close of the reporting year.</p>}
    </ContentBand>

    <CalloutBand>{impactData.note}</CalloutBand>

    <ContentBand title="Photo gallery" id="photo-gallery">
      {gallery.length ? <><p className="text-lg text-muted-foreground">Walk for Neurodiversity and Disability Inclusion, Lagos, 2026.</p><GallerySlider images={gallery} alt="Lagos Awareness Walk, 2026" /></>
        : <p>Programme photos will be published here.</p>}
    </ContentBand>

    <ContentBand tone="muted" id="stories">
      <ImageTextRow slot="impact.body2" title="Stories" reverse>
        {stories.length ? stories.map(story => <article key={story.id}><h3 className="font-heading text-xl text-foreground">{story.title}</h3><p className="mt-3">{story.text}</p></article>)
          : <p>Stories from our community are shared here only with the consent of the people involved. New stories will be added as they are approved.</p>}
      </ImageTextRow>
    </ContentBand>
  </main>;
}