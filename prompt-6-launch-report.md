# Prompt 6 accessibility and launch report: 8 December 2026

## Result
- 48 public routes tested in light and dark themes with axe WCAG 2.0, 2.1 and 2.2 A/AA rules: no detectable findings. This is not a WCAG certification.
- One H1 and one main landmark on every public route; skipped heading levels fixed on Get Support, Foundations, Past Events and Who Should Attend.
- No horizontal overflow at 320, 360, 390 and 640 CSS pixels, including doubled root text at 360 and 640 pixels (200% zoom equivalent).
- Skip link, desktop menus, mobile menu focus/Escape, gallery lightbox arrows/Escape, visible focus and reduced-motion slideshow stop verified. No overlay widget used.
- Unique titles and descriptions for every public route. Canonical, Open Graph and Twitter descriptions are added after JavaScript runs. `public/sitemap.xml` has 48 public URLs, no invented lastmod dates. robots.txt blocks admin/sign-in/unsubscribe and names the sitemap.
- All eleven public forms submitted labelled tests through validated server endpoints and confirmed stored records. Empty required fields showed accessible errors. Browser and server honeypots rejected spam values. Test rows were deleted by ID.
- A signed-in non-administrator test account could not open `/admin/submissions`.
- 74 discovered links checked; six PDF downloads returned PDF bytes.
- Founder portrait compressed from 555 KB to 258 KB. Below-fold content images use lazy loading.

## Remaining issues
- Owner and visitor emails are not delivered: all new enquiry tests returned email-not-sent. The sender domain remains unverified.
- Share image: no approved image supplied, so Open Graph/Twitter images are omitted. Per-page social previews need server rendering because social crawlers do not run JavaScript.
- External Crystal Lattice Media link could not be reached by the automated check.
- Dependency audit reports critical/high issues, including Vite, Vitest, React Router and Zod. Updates need a separate compatibility pass.
- Captions, transcripts and accessible PDF versions are pending DOE-supplied verified files. The hero video is muted decorative motion without speech or audio track.
- Manual screen-reader, physical Android/iOS, browser zoom and assistive-technology checks remain required.
- Draft legal, governance and safeguarding wording requires approval.

## Placeholders DOE must complete
- `[TO CONFIRM]` (18 placements): founder title on Home, About, Founder, event speaker/chair lines and the Living It report; CAC registration details; Tende vs Tend spelling on About, Join Tende and Past Events; unsourced homepage statistics and the 30 million / 35.5 million / millions claims; Impact quarterly breakdown and cut-off date; Impact source reports; six media coverage dates; six programme titles.
- `[LEGAL WORDING TO BE CONFIRMED]`, `[STATUS TO BE CONFIRMED BY DOE]`, `[TO BE CONFIRMED BY DOE]` on all governance pages.
- `[DRAFT, PENDING LEGAL AND GOVERNANCE REVIEW]` and `[CONFIDENTIAL HANDLING AND ESCALATION PROCESS PENDING GOVERNANCE REVIEW]`.
- Media: `[LINK PENDING]`, `[PRESS RELEASES PENDING DOE APPROVAL]`, `[APPROVED PRESS KIT PENDING]`, `[VERIFIED CAPTIONS TO BE PROVIDED BY DOE]`, `[TRANSCRIPT TO BE PROVIDED BY DOE]`, `[AUDIO TRANSCRIPT TO BE PROVIDED BY DOE]`.
- Impact: `[ACCESSIBLE PDF VERSIONS TO BE PROVIDED BY DOE]`, `[ANNUAL REPORT DOWNLOADS TO BE PROVIDED BY DOE]`, `[CONSENT-APPROVED STORIES TO BE PROVIDED BY DOE]`, plus fallback report/photo placeholders.
- Partner: `[APPROVED CORPORATE PROFILE AND IMPACT SUMMARY TO BE PROVIDED BY DOE]`.
- Donate: `[DOE OFFICIAL ORGANISATIONAL PAYMENT LINK TO BE PROVIDED]`.