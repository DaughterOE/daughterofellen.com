# Prompt 1 verification

## Implemented
- Exact requested dropdown structure in shared desktop and mobile menus. Home and Contact remain top-level links; the existing Get Support button remains.
- Footer Privacy, Accessibility, Safeguarding, Terms and Contact links. Existing institutional information, social links and Tende access are retained. Tagline remains the approved "Designed to Include."
- New placeholder destinations: `/our-work/education-technology`, `/impact/annual-reports`, `/events/tanaa-1-0`, `/privacy`, `/safeguarding`, `/terms`. Each explicitly displays "Content awaiting approval" without invented policies or services.
- Programme Reports opens the working `/events/reports` index; existing individual reports and legacy URLs remain.
- Inter headings/UI and Source Sans 3 body; verified loaded, with body paragraphs at 18px and 27px line-height.
- Ocean/Copper palette, semantic compatibility aliases for existing layouts, solid Ocean banner scrims, no old application hex colours or gradients, white form fields, 2px copper focus outlines and 6px button corners.
- Fixed a confirmed pre-existing gallery startup error: autoplay controls now wait for the carousel's initialized plugin.

## Preview evidence
- Keyboard: Enter opens every desktop menu, Arrow Down focuses its links, Escape restores the menu trigger. Mobile Annual Reports navigation and footer Privacy navigation work at 783px, 390px and 320px.
- Menu destinations include the approved volunteer portal and WhatsApp community URLs. Donate opens the existing funding inquiry section, not a payment checkout.
- Report menu opens three existing reports. New pages and sampled legacy destinations render one main landmark each.
- Photo expansion, Next and Close work on Projects; no page runtime errors in the final checks.
- No horizontal overflow at 1536px, 783px, 390px and 320px.
- Brightest-pixel screenshot checks over the complete transparent headline panel, with text hidden, measured minimum white-text contrast across four slides: 8.13:1, 7.66:1, 7.67:1 and 7.75:1. Existing transparency is retained.
- Axe WCAG 2/2.1/2.2 AA checks: no detected findings on Home, Programme Reports, Education & Technology, Privacy, Contact and Projects in both themes. This is not a compliance certification.
- Preview compilation reports build OK; automated checks are recorded in the completion run.

## Still pending
- DOE-approved legal policies, Annual Reports content, TANAA details and Education & Technology copy.
- Donate is an inquiry pathway only. Payment processing requires separate approval and setup.
- Screen-reader and physical-device testing remain manual. Form email delivery, admin CRUD, analytics and payments were not changed or reverified by this presentation-only request.
- Palette enforcement applies to website UI, not pixels inside supplied photos, flyers and logos. Tailwind's generated editor catalogue and third-party chart selector literals are not active brand colours.