# DOE master brief implementation

## December 2026 Prompt 6: accessibility and launch
- [x] Audit all public pages and fix accessibility, reflow, media/document disclosure and image loading.
- [x] Add per-route metadata, sitemap and robots.
- [ ] Add approved Open Graph/Twitter share image (blocked on DOE image choice).
- [x] Add accessible honeypot and server validation to public submission flows, preserving existing records.
- [x] Verify forms, downloads, links, keyboard navigation and small phone/200% text layouts. See prompt-6-launch-report.md.
- [x] Deliver changed-page list, remaining launch blockers and complete DOE placeholder inventory.
- [ ] Update vulnerable dependencies after a compatibility pass (security follow-up).


## December 2026 Prompt 5: media and governance
- [x] Add coverage text cards, press releases, media enquiry and pending press kit without removing connected media.
- [x] Add seven footer-linked draft governance templates with factual hosting/analytics disclosure and confidential complaints/access reporting.
- [x] Verify forms, private read protection, footer routes, media and responsive layouts; assess cookie-banner condition. 81 tests passed; three real submissions read back; anonymous complaints read returns no rows; eight axe scans clean. No tracking/analytics cookies found, so no banner added. See prompt-5-verification.md.
- [ ] DOE to approve legal/governance wording, confidential complaint handling, press materials and coverage metadata (blocked on DOE approval/assets).

## December 2026 Prompt 4: Partner, Donate and TANAA
- [x] Build Partner with six icon cards, validated enquiry, placeholder downloads and hidden prospectus.
- [x] Add Donate with designated areas, one-time/monthly controls and an explicitly pending official payment link.
- [x] Add /tanaa with scoped campaign colours, pending details and sponsorship/speaker/delegate interest forms; retain the legacy URL.
- [x] Verify stored enquiries, input validation, controls, downloads and desktop/mobile views. 76 tests passed; all four forms saved real tests, server rejected invalid input, test rows removed; see prompt-4-verification.md.
- [ ] Enable and verify owner/visitor enquiry emails after daughterofellen.org is verified in the existing Resend account (blocked: provider rejects the unverified root domain; no notification delivery claimed).
- [ ] DOE to supply payment account/link, approved profile/summary/prospectus and assembly purpose/pillars/details (blocked on DOE materials).

## December 2026 Prompt 3: Our Impact and Accountability
- [x] Build /impact with approved 2026 figures in one quarterly-editable data file and retain the existing main-navigation destination.
- [x] Add reporting period, verified programme PDF downloads, annual report placeholders, existing real-photo gallery and consent-only stories.
- [x] Verify statistics, consent filtering, PDF links, navigation, gallery and mobile/desktop layouts. 60 tests passed; three PDF exports verified, both main menus and photo lightbox checked; no overflow or runtime errors, and no axe AA findings in either theme. See prompt-3-verification.md.
- [ ] DOE to supply annual report downloads, quarterly cut-off/source reports and consent-approved stories (blocked on DOE materials).

## December 2026 Prompt 2: existing page content
- [x] Correct staffing, mission/community audiences, independent identity and short founder copy; mark declaration, legal, titles, community spelling and unsourced statistics as unconfirmed.
- [x] Add Access Fund email/enquiry form using the existing submission and email flow, retaining WhatsApp.
- [x] Synchronise AI masterclass date/time/duration/attendance and ensure completed events and legacy listings lead to Past Events.
- [x] Test the real enquiry submission and content/event flows; 48 tests pass, corrected pages and legacy redirects checked, real test enquiry stored with optional phone empty. See prompt-2-verification.md for evidence and limits.
- [ ] DOE to confirm founder titles, Tende/Tend spelling, CAC/legal wording, declaration status and unsourced statistics (blocked on DOE confirmation).

## December 2026 Prompt 1: navigation and brand system
- [x] Restructure shared menus and add footer policy links while preserving legacy URLs, media, forms and admin flows.
- [x] Add clearly pending destinations for Education & Technology, TANAA 1.0, Annual Reports, Privacy, Safeguarding and Terms.
- [x] Apply Inter UI/headings, Source Sans 3 body, approved palette aliases and 2px copper focus outlines.
- [x] Verify keyboard menus, report and pending routes, font loading, photo expansion and phone/tablet layouts. All four hero backings exceed 7.6:1 white-text contrast; sampled pages have no axe AA findings in either theme. Automated tests and preview compilation pass; see prompt-1-verification.md.
- [ ] DOE to approve content for pending pages, legal policies, annual reports and TANAA details (blocked on DOE content).
- [ ] Donate currently opens the existing funding inquiry section; online donation processing needs a separately approved payment setup (blocked on DOE payment requirements).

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
- [x] Tidy homepage alignment, heading sizes, pathway and project grids, founder spacing and final action/newsletter band without changing copy or section order.
- [x] Replace founder portraits with the supplied December photo and regenerate cache-versioned favicons from the official DOE logo.
- [x] Apply the website brief's Ocean/Copper palette, Inter typography and supplied logos without redesigning.
- [x] Improve keyboard access, labels, contrast, titles, motion and accessible media presentation.
- [x] Add accessibility statement, branded missing-page view and independent-host routing guidance.
- [x] Verify required pages with automated accessibility, selective tests and desktop/mobile preview checks; see rebrand-verification.md.
- [ ] Review screen-reader, caption/document access, physical-device zoom and external production hosting before claiming WCAG compliance (blocked on manual launch review and external hosting access).
- [ ] Supply an approved absolute HTTPS social-share image URL and approve final logo clear space (blocked on DOE assets/approval).

## Brief corrections (8 Dec 2026)
- [x] TANAA now uses Deep Ocean hero, white text, Heritage Copper dividers and Prompt 1 buttons.
- [ ] DOE to approve Deep Copper #8F5636 for small text (blocked on DOE).
- [ ] DOE designer to update brand deck slides 4 and 5 (Midnight Blue/Teal/Lime) to the website palette (blocked on DOE).

## Launch gate (10 Dec 2026)
- [x] Coming Soon gate removed: the page, its host/path logic and its test are deleted, and the full website is public on every host.

## December 10 whole-site visual refresh
- [x] Apply shared cream/teal/marigold tokens, typography, buttons, cards, forms, page openings, gloss and mark.
- [x] Refresh homepage layouts, speaker expansion, event highlights, header and compact newsletter footer without losing existing content or links.
- [x] Verify 50 public routes at 375px, 768px and 1440px (150 checks, zero findings), keyboard controls, contrast and 87 existing/presentation tests. See visual-refresh-verification.md.
- [x] DOE requested removal of the new impact strip instead of supplying counts.

- [x] Remove the newly introduced homepage impact strip, per DOE’s answer; retain the existing Impact page.

- [x] Restore the previous photo-and-linked-rows Find Your Pathway layout and make action buttons solid site-wide.

## Selected security fixes (10 Dec 2026)
- [x] Enable known-leaked password checking.
- [x] Pin lookup paths on the four selected email queue helpers.
- [x] Remove direct public contact/community insert policies while retaining validated public forms.
- [x] Verify contact/community submissions saved, direct writes denied, 10 regression tests passed and selected findings absent on rescan; other findings untouched.

## Impact presentation follow-up
- [x] Remove new-tab wording, add gloss to all seven Impact number cards, and restore the approved seven-figure teal/marigold strip between the hero and Find Your Pathway.
- [x] Verify the homepage strip and all seven glossy Impact cards at 375px, 783px and 1440px; no overflow, 11 impact tests passed.
- [x] Simplify the homepage strip to four headline figures, remove its reporting note and gloss; retain inner Impact page cards.

## Hero-only split refresh
- [x] Solid cream/teal split, seam-crossing existing photos, shadow, faint DOE signature and hero-only accent/outline buttons.
- [x] Verify 375px, 783px and 1440px layouts without overflow, unchanged links and functioning pause/play; two presentation tests passed.
