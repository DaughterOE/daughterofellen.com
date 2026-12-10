# Whole-site visual refresh verification

## Delivered
- Shared cream/deep-teal/marigold/surface/accent-tint tokens and compatibility aliases for existing pages.
- Space Grotesk headings and Atkinson Hyperlegible Next body, including the homepage introduction. Removed the old font imports and hero exception.
- Shared glossy button appearances, cards, portrait cards, numbered information, photo empty states, stat blocks and cream inner-page openings with the existing photographs.
- Preserved the exact existing dark, pearl and card gloss values as reusable CSS variables. Preserved the bottom-right DOE mark asset, dimensions, opacity and position on its existing dark bands.
- Homepage collage with accessible pause/play and seven-second image changes; five audience cards; six-speaker preview expanding to all 13; foundations; project cards; recent event highlight; founder; involvement/newsletter.
- Header Fund the Work action retains the existing funding section destination. Original support and partnership destinations remain available.
- Compact footer newsletter, expandable link groups and policies retain every previous footer destination.
- Shared 44px controls, visible focus treatment, reduced-motion handling, readable form fields and original honeypots/validation/submission flows.

## Verification
- 87 automated tests passed across 10 test files, including speaker preview and seven-second slideshow tests.
- Preview compilation reports build OK.
- Browser interaction at 375px, 768px and 1440px: speaker preview 6, expanded 13, collapses back; slideshow play/pause works; mobile menu opens/closes; desktop dropdown keyboard operation works; mobile menu focus returns to trigger.
- Contact invalid submission focuses the required name field and displays its error. Existing honeypot remains present. No live submission records were created for this presentation-only request.
- Compact footer height: approximately 686px at 375px, 558px at 768px and 396px at 1440px with all link groups collapsed.
- Screenshots reviewed for homepage, contact openings and forms, speaker portraits, foundations/mark, impact statistics and footer. Founder portrait read back with natural width 1399px and visible dimensions.
- New colour pairs: teal on marigold 5.31:1, teal on cream 10.16:1, muted teal on cream 5.74:1, muted teal on white 6.47:1, white on teal 11.45:1. Homepage automated WCAG A/AA scan clean.
- Final whole-site audit: 50 public sitemap destinations at 375px, 768px and 1440px (150 checks), zero findings: no horizontal overflow, missing H1, broken loaded images, runtime errors or automated WCAG 2/2.1/2.2 A/AA violations. Shared card labels now derive from the visible card text.
- After the final strip removal and input styling changes: homepage and four key inner pages scanned clean again; strip absent at all three widths. White form-field backgrounds and 8px radii verified.
- At 640px with 200% root text size, homepage, Contact, Get Support, Impact, Events and Access Fund had no horizontal overflow.
- No emoji characters found in application source, public text or function source. No old font families remain in CSS or font imports.

## Boundaries
- No backend, authentication, submission logic, copy data, report data, image files, alt text, route or URL changes.
- DOE requested removal of the new homepage impact strip in their answer. The strip is removed; the existing Impact page and its approved figures remain.
- All existing images retained, including the introduction film and its poster. No new stock or generated imagery was added.
- Automated checks are not a certification of WCAG 2.2 AA; physical-device and assistive-technology review, approved captions/transcripts and accessible source PDFs remain external launch work.
