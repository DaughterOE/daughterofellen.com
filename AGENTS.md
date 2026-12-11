# Architecture rules

- Keep this application on the existing React/Vite router and retain legacy URLs and connected form/media/auth flows during the master brief migration, because presentation updates must not break existing access or records.
- Store approved institutional copy and program/navigation definitions in a shared typed content module, because all core surfaces must use the same verbatim positioning.
- Treat newly introduced program/support/learning pages as informational inquiry pathways until operational data and backend workflows are approved, because page existence must not imply service availability or completed transactions.
- Keep phase status, deferred CMS/integration work and launch verification in the root roadmap and user-facing audit report, because partial core delivery is not a launch certification.
- Keep normal route scroll restoration instant and honor explicit section hashes, because involvement pathways link to distinct sections rather than the page top.
- The homepage hero plays the original full-bleed background film under the blue overlay, then the photos, with a Pause/Play control plus Previous/Next; other carousels stay manual with no pause, because the owner wants pause only on the hero.
- Store static website images as real files in src/assets or public/images and reference them with Vite imports or public paths, because independent deployments must not depend on platform-specific image serving. Preserve backend-managed media storage integrations.
- Build every inner page from the shared InstitutionalLayout template (PageHeading, alternating ContentBand tones, ImageTextRow, TextCards/NumberedSteps, Callout) and register its route in src/lib/pageConfig.ts, because the bottom CTA band and "You might also like" row render automatically from that config.
- Reference inner page photos through named slots in src/lib/siteImages.ts (SiteImg/useSiteImage), because admins replace them from /admin/images via the site_images table without code changes.
- Keep events, speakers and full event reports as typed data in src/lib/events.ts and render reports on /events/:slug#report, because homepage, events pages and Projects report buttons must stay in sync from one source.

- Keep the website brief's colour system in semantic global CSS tokens with compatibility aliases for legacy components, because an incremental rebrand must retain existing layouts and routes.
- Keep native form constraints and shared inline feedback in useFormFeedback, because accessible errors must not change submission or authentication workflows.
- Assign route titles and the existing page main landmark in the scroll-restoration helper, because every legacy page needs a consistent skip target without introducing nested main elements.
- Keep the supplied logo variants and compact favicon as local, source-controlled images, because the rebrand must remain portable to independent hosting.
- Define pending pages once in a typed registry and use it for routes and the inner-page configuration, because unapproved destinations must work without inventing content or services.

- Route Access Fund enquiries through the shared submitForm flow and existing contact submissions inbox, because enquiry records and notifications must not create a separate funding application workflow.
- Keep quarterly impact figures, reporting metadata, annual downloads and consent-gated stories in src/lib/impactData.ts; derive programme report links and photos from the existing event registry, because impact updates must stay editable without duplicating evidence or exposing unapproved stories.
- Validate new partnership and TANAA enquiries with the shared Zod schema in both browser and submit-enquiry; store them in the existing admin inbox and record idempotent verified-domain email sends, because inputs and notification recipients must not be trusted from the client.
- Keep governance routes and section definitions in a typed registry separate from general pending pages, because draft policies need consistent footer destinations and factual service disclosures without claiming approved legal wording.
- Route media, complaint and accessibility reports through the shared validated enquiry endpoint; exclude complaint identity and content from owner notification bodies and reply-to headers, because confidential reports belong only in the protected admin inbox.
- Send public legacy form submissions through validated server endpoints with a non-focusable honeypot and no client insert policies on contact or community submissions, because direct writes bypass validation.
- Keep route titles, descriptions and canonical/social metadata in one registry rendered through Helmet, because each public URL needs consistent search metadata on the client-rendered app.
- TANAA uses the institutional palette with no page colour overrides and keeps its legacy URL as a redirect, because the corrected brief removed the teal/lime campaign scheme.
- Keep the public website open to visitors on every host, because the owner has finished the pre-launch editing phase that the Coming Soon gate was for.
- Derive the homepage 2026 speaker grid from speakers in src/lib/events.ts (event order, deduplicated, portrait required) because the homepage must not show unconfirmed speakers. The header theme toggle persists the choice in localStorage doe-theme; new colour tokens need .dark overrides.
- Apply visual refreshes through semantic CSS tokens, shared Button/Card/InstitutionalLayout/VisualSystem components and legacy aliases; preserve gloss values and the bottom-right mark, because all routes must stay consistent without changing copy, URLs or form logic.
