# Prompt 4: Partner, Donate and TANAA

## Delivered
- /partner uses the requested headline and subtext, six approved icon categories and partnership dropdown. Organisation, contact name, email, phone, type and message are validated. No partner logos are added.
- Corporate Profile and Impact Summary buttons download real PDFs explicitly marked PLACEHOLDER DOCUMENT. Approved DOE materials remain outstanding. TANAA prospectus is configured as absent and stays hidden.
- /donate offers the four designated areas and one-time/monthly choices. Make a Contribution reports the selection and pending account rather than redirecting to a fabricated checkout or recording a payment. Corporate/designated giving uses the institutional partnership enquiry email. The requested footer copy is shown beside an explicit pending-payment notice. No tax-deductibility claim is made.
- /tanaa carries the requested title, subtitle, theme, tagline, cities and 2027 label. Navy, teal and lime values come from the supplied media guide and are scoped to the campaign. Teal hero buttons verified in both themes.
- Purpose and programme pillars have explicit DOE approval placeholders. Details coming soon is used; no assembly dates, venues, speakers or attendance numbers are invented. Earlier event photos are reused, not represented as TANAA attendance.
- Sponsorship, speaker and delegate forms capture enquiries/interest only. /events/tanaa-1-0 redirects to /tanaa, and the shared Events/Donate menus point to the new destinations.
- All new form fields are validated with the same Zod schema in browser and server, with input length limits, fixed owner recipient, HTML escaping, encoded links and bounded request sizes.
- New enquiries use the existing contact_submissions table and /admin/submissions inbox. No new public reading privileges, user roles, payment integration or schema changes were introduced.

## Verification on 8 December 2026
- All 76 automated tests passed. Concrete tests cover required fields, approved dropdown types, invalid email/markup, length limits, optional assembly phone fields, four giving areas, both frequencies, pending payments and hidden prospectus.
- The deployed submit-enquiry function saved a real partnership test; each of the four forms also saved real browser test data and displayed an accurate saved/pending-email status. Database reads confirmed all expected sources and fields, including optional phone null for assembly enquiries.
- All six test records were removed by their specific IDs after verification. An invalid server submission returned 400 and was not stored.
- Both placeholder PDFs returned PDF bytes. The prospectus control was absent.
- Monthly DOE Access Fund selection produced an explicit no-payment-taken message. Both assembly anchor buttons and legacy redirect were exercised.
- Pages checked at 1280, 783, 390 and 320px: one main and H1 each, no horizontal overflow and no browser page errors. Preview compilation reports build OK. Screenshots reviewed.
- Light/dark automated AA checks found no final detectable issues on the three pages. Physical-device, screen-reader and document accessibility checks remain manual launch tasks.

## Email status and required action
- The existing Resend sender returned 403: daughterofellen.org is not verified. The managed notify.daughterofellen.org setup also reports provisioning/DNS problems, but the new forms use the existing root-domain Resend setup, not that managed subdomain.
- New enquiries are stored and visible to the owner in /admin/submissions now. Owner and visitor emails were not sent in the tests; no delivery is claimed.
- submit-enquiry checks the root domain's verified status before any send. After verification in the existing Resend account, it will attempt both the fixed info@daughterofellen.org owner notification and the previously requested visitor acknowledgement; each uses a submission-derived idempotency key and a sent/failed audit log. Those sends still need an end-to-end check once verification succeeds.

## Awaiting DOE
- Official organisational payment account/link and later Paystack/Flutterwave setup.
- Approved Corporate Profile, Impact Summary, TANAA prospectus, purpose, programme pillars and event details.
- Verification of the root sender domain in Resend before owner/visitor email delivery can be certified.
