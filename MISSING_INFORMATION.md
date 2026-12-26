# Missing Information Requiring Business-Owner Confirmation

Review and confirm each item below before moving **Sri Supreme Solar Systems** from client demo to production:

## 1. Identity & Branding
- Confirm official legal/trading name spelling and approved logo artwork (the site currently uses a custom geometric placeholder brand mark in `#102A43` and `#F59E0B`).
- Confirm business establishment year and authentic company story/history if desired for the About page.
- Confirm GST number (optional, if desired in footer/invoices/legal notices).

## 2. Contact Channels & Location
- **Official enquiry email address** — currently blank (`businessConfig.email = ''`). Once provided, email links, the `mailto:` action in the enquiry modal and JSON-LD `email` enable automatically.
- **WhatsApp verification** — confirm whether `+91 99428 71292` is WhatsApp-enabled. Set `businessConfig.whatsapp.enabled = true` in `src/data/business.ts` to activate live WhatsApp enquiry links.
- **Operating hours** — confirm exact daily opening/closing times and holiday closures (the Google listing indicates 24 hours; currently shown as requiring confirmation).
- **Exact GPS pin URL** — share the exact Google Maps place/pin link (the supplied URL centers at `9z` zoom rather than the exact shop pin) so `geo` coordinates and pin links can be locked accurately.
- **Production website domain** — confirm the HTTPS domain to pass via `SITE_URL` at build time for canonical URLs, `sitemap.xml` and `robots.txt`.
- **Social media handles** (Instagram, Facebook, YouTube, etc.), if any.

## 3. Products, Pricing & Services
- Confirm current product brands, models, technical specifications, capacities, stock availability and pricing (if intended to be displayed).
- Confirm exact scope of services — especially **Solar Installation Support**, **Solar System Setup** and **Technical Support and Maintenance** (currently flagged as requiring confirmation).
- Confirm service area boundaries around Madurai / Tamil Nadu.
- Confirm any **government approvals, empanelments, subsidy assistance, certifications and product/installation warranties** with supporting documentation before publishing claims.

## 4. Photography & Reviews
- Supply genuine storefront, team, stocked equipment and completed installation photographs (with customer/staff permission where applicable) to replace illustrative Pexels stock images.
- Recheck live **Google rating and review count** before launch (currently `4.8 / 5` across `4` reviews from the supplied snapshot).
- Supply permissioned customer testimonials only if approved for public display.

## 5. Enquiry Delivery & Legal
- Confirm whether to keep browser-side enquiry preparation (copy / call / optional `mailto:` or WhatsApp) or connect a server/form delivery provider with a privacy notice and retention policy.
- Confirm whether Privacy Policy and Terms pages should be added prior to launch.
