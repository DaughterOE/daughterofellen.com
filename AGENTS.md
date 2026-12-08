# Architecture rules

- Keep this application on the existing React/Vite router and retain legacy URLs and connected form/media/auth flows during the master brief migration, because presentation updates must not break existing access or records.
- Store approved institutional copy and program/navigation definitions in a shared typed content module, because all core surfaces must use the same verbatim positioning.
- Treat newly introduced program/support/learning pages as informational inquiry pathways until operational data and backend workflows are approved, because page existence must not imply service availability or completed transactions.
- Keep phase status, deferred CMS/integration work and launch verification in the root roadmap and user-facing audit report, because partial core delivery is not a launch certification.
- Keep normal route scroll restoration instant and honor explicit section hashes, because involvement pathways link to distinct sections rather than the page top.
- Retain the original hero video and a browser-compatible WebM derivative with pause and reduced-motion controls, because codec support and accessible motion must not remove existing media functionality.
- Store static website images as real files in src/assets or public/images and reference them with Vite imports or public paths, because independent deployments must not depend on platform-specific image serving. Preserve backend-managed media storage integrations.
- Build every inner page from the shared InstitutionalLayout template (image banner, alternating ContentBand tones, ImageTextRow, IconCards/NumberedSteps, Callout) and register its route in src/lib/pageConfig.ts, because the bottom CTA band and "You might also like" row render automatically from that config.
- Reference inner page photos through named slots in src/lib/siteImages.ts (SiteImg/useSiteImage), because admins replace them from /admin/images via the site_images table without code changes.
- Keep events, speakers and full event reports as typed data in src/lib/events.ts and render reports on /events/:slug#report, because homepage, events pages and Projects report buttons must stay in sync from one source.

- Keep the website brief's colour system in semantic global CSS tokens with compatibility aliases for legacy components, because an incremental rebrand must retain existing layouts and routes.
- Keep native form constraints and shared inline feedback in useFormFeedback, because accessible errors must not change submission or authentication workflows.
- Assign route titles and the existing page main landmark in the scroll-restoration helper, because every legacy page needs a consistent skip target without introducing nested main elements.
- Keep the supplied logo variants and compact favicon as local, source-controlled images, because the rebrand must remain portable to independent hosting.
