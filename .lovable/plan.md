# Rotter landing page at /rotter

## What gets built
- One new standalone page at `/rotter`, outside the existing site layout, so it has no header, menu, footer or outgoing links.
- Nothing in existing pages, menus, styles or forms changes. The page is not added to the menu or to the sitemap.
- Hidden from search engines (noindex, nofollow).

## Page sections (Hebrew, RTL, mobile first)
1. Top bar: the original GoldTus logo only (no link).
2. Opening: the headline "להזמין טיסה באינטרנט כולם יודעים. / למי מתקשרים כשהיא מתבטלת?", the supporting line, the button "קבלו הצעה לחופשה שלכם" (scrolls to the form) and the small note "ללא עלות וללא התחייבות".
3. Four benefits: someone to talk to, good-value packages, personalized holidays, kosher holidays. Copy is exactly as given, with no price promises, no 24/7, no reviews and no numbers.
4. Quote form: destination, approximate dates, travelers, holiday type, optional budget, optional notes. Submitting validates the fields, then opens WhatsApp to 972557756660 with a prepared, properly encoded message that holds all the details and the Rotter sentence.
5. A direct WhatsApp button for people who prefer to skip the form, plus a floating WhatsApp button on mobile.
- Look: black, dark navy and metallic gold, matching the existing brand. Light CSS only, with no heavy animation and no large images, so the page loads fast.

## Conversion tracking (existing GA4)
- UTM parameters are read from the address, kept for the visit and attached to every event.
- Events: `rotter_landing_view`, `whatsapp_click` (with location: hero/direct/floating), `rotter_form_submit_whatsapp_open`.
- Event names say "click" or "open" only. Nothing is counted as a message actually sent.
- The existing site-wide page_view keeps working as it does now.

## Technical details
- New file `src/routes/rotter.tsx` (top level, not under `_site`), plus a small `src/lib/rotter-whatsapp.ts` helper that builds the message, with a unit test for the encoding and content.
- zod validation and length limits. Leads are not stored in the database, because WhatsApp is the destination you chose. I can add a stored backup copy later if you want one.
