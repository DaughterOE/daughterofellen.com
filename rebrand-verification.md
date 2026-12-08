# December 2026 rebrand verification

## Applied

- Used the explicit website brief's Deep Ocean / Heritage Copper system. The media guide's navy/teal/lime palette and other exploratory catalogue directions were not mixed into this website.
- Replaced global brand tokens and retained compatibility aliases so existing layouts, route content, media storage and submission logic remain intact.
- Inter headings/body; 18px body paragraphs, list items and form fields; readable line lengths and paragraph spacing.
- Supplied horizontal cream logo on the Ocean header and stacked cream logo on the Ocean footer. Removed the horizontal upload's white background without recolouring the mark. Compact doe favicon at 16px, 32px, 64px, 180px and 512px, plus ICO.
- Ocean primary buttons, readable secondary buttons, copper focus outlines, stronger banner overlays, accessible colour pairs in both themes.
- Standardised partnership email links to partnerships@daughterofellen.org.
- Added /accessibility and a branded missing-page view. Added route titles, main skip targets, a real Upcoming Events heading, descriptive card names and shared external-link announcements.
- Added native-constraint inline validation, first-invalid-field focus and live feedback to Contact, newsletter, sign-in, Join Tende and legacy registration forms without altering their submission destinations.
- Mobile menu traps focus, closes on Escape and restores focus to Menu. Lightbox supports arrow keys, Escape and restoration to the clicked thumbnail. Gallery has a pause control. Reduced-motion stops automatic slides and background video.
- Enabled YouTube caption preference where available; retained descriptions already supplied with media features.

## Observed evidence

- Preview compilation/type checks: build OK after fixing form event typing.
- Existing automated tests: 31 passed; additional native form-validation tests cover required/invalid/valid email behaviour.
- axe WCAG 2 A/AA, 2.1 AA and 2.2 AA scans: zero detected violations on Home, Get Support, Partner, Events, Founder, Contact, Accessibility, Join Tende, Media and Event Reports in both themes. Initial scan also covered the missing-page view.
- Direct visits opened required pages with one main skip target and one H1, with descriptive titles and no page errors.
- Preview reflow: no horizontal overflow at 320px, 783px, 1280px and 1536px.
- Real keyboard interactions verified menu Escape/focus restoration, empty Contact/newsletter inline errors, gallery expansion/arrow navigation/Escape/focus restoration, and a stationary, paused first hero slide under reduced-motion.
- Visual inspection completed for desktop, mobile, mobile menu and focused Contact field.

## Not certified or not completed

- These checks are not a WCAG compliance certification or a Lighthouse score of 100. Screen-reader testing, 200% browser zoom, portrait/landscape checks on physical devices, and every less-used route/control still require full launch QA.
- No real form record or email was sent during this presentation-only change. Successful submissions, inbox delivery and authenticated admin CRUD were not reverified.
- External registration pages, Google documents, uploaded PDFs/clippings and every media caption/transcript need manual review. No transcripts, legal wording or available captions were invented.
- A social-share image was not generated or attached to og:image; no user-provided absolute HTTPS share-image URL was supplied. Static metadata remains accurate and contains no relative image URL.
- No public/_redirects file was added: the current hosting already supports SPA direct paths and does not process Netlify redirects. README records the required fallback for independent hosting; the actual Netlify/Vercel production host still needs direct-link and refresh verification.
- The uploaded cream logo's requested full “d-height” clear space cannot fit within the preserved compact navigation without substantially enlarging the header. Proportions and minimum desktop logo width are preserved; final optical clear-space approval remains with DOE.
- Email template presentation, third-party destinations and backend-managed image overrides were not changed by this frontend rebrand.