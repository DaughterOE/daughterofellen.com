# DOE master brief implementation

- [x] Phase 0: Deliver full brief audit, URL inventory and verification flags.
- [x] Phases 1–2, first core presentation pass: approved messaging/palette, six-menu header, footer, homepage, About, mission/vision, foundations/approach, support/program landings, education, technology, workplace, partner and Access Fund presentation.
- [x] Verify first-pass core navigation, existing routes, desktop/mobile, reduced motion, images, video and error reports; launch QA remains deferred as documented.
- [x] Identify deferred backend/CMS/integration work and required manual tests in audit.
- [ ] Await DOE: verified metrics/story consent/resources, legal policies/status, live program/training/fund details, authority claims and content owners. Do not fabricate or publish availability.
## Portable website images

- [x] Recover original hosted photos and flyers as local files and replace image pointer imports.
- [x] Verify all 20 recovered originals byte-for-byte, locally rendered photos/flyers and gallery expansion; existing automated test passes and preview build reports build OK. Existing logos, portraits and favicons are already local. Backend-managed Media Features and unused video pointers remain unchanged.

## Inner page template (Oct 2026)
- [x] Home first in nav, Contact kept, active page highlighted (desktop and mobile).
- [x] Shared inner template on all inner pages: image banner + breadcrumb, alternating image/text rows, icon cards, callout, CTA band, related cards, compact spacing, 1200px width.
- [x] Free Unsplash stock (credits in src/assets/stock/CREDITS.md) where no DOE photo fit; large event photos re-compressed.
- [x] Admin Page Images manager at /admin/images (replace, describe, restore).
- [ ] DOE to supply real photos for classroom, workplace, technology and adult community slots (blocked on DOE photos).
- [ ] DOE to review drafted CTA band lines and related card one-liners (blocked on DOE review).

## Events, reports, volunteers and site-wide updates (30 Oct 2026)
- [x] Add The Inclusion Exchange (Abuja, 5 Nov) and Tende Sessions 01: MODE (Lagos, 7 Nov) to homepage and events pages with countdown timers.
- [x] Publish the three reports (AI for Accessibility, Lagos Awareness Walk, Living It) on the site and point report buttons at them.
- [x] Point volunteer buttons to the volunteer sign-up link.
- [x] Move DOE Access Fund from What We Do to Projects, new address /projects/access-fund with redirect.
- [x] Green overlay on every banner.
- [x] Remove all icons except social media icons.
- [ ] DOE to confirm whether the Lagos walk spending figure and budget sheet should be public (left off the site; blocked on DOE decision).

## December 2026 incremental rebrand
- [x] Apply the website brief's Ocean/Copper palette, Inter typography and supplied logos without redesigning.
- [x] Improve keyboard access, labels, contrast, titles, motion and accessible media presentation.
- [x] Add accessibility statement, branded missing-page view and independent-host routing guidance.
- [x] Verify required pages with automated accessibility, selective tests and desktop/mobile preview checks; see rebrand-verification.md.
- [ ] Review screen-reader, caption/document access, physical-device zoom and external production hosting before claiming WCAG compliance (blocked on manual launch review and external hosting access).
- [ ] Supply an approved absolute HTTPS social-share image URL and approve final logo clear space (blocked on DOE assets/approval).
