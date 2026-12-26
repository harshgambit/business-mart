# Business Mart — Digital Growth Partner Website

A responsive, static single-page website for **Business Mart** — a technology-driven
digital growth partner (**Build. Grow. Lead.**), based in Indore, Madhya Pradesh
and backed by Metal-India LLP, helping startups, entrepreneurs,
SMEs and established companies in India and international markets with website
design & development, SEO, AEO (answer engine optimization), AI & business
automation, and digital strategy & business optimization.

**Visual identity:** near-black editorial surfaces (with a light day mode),
electric violet accents
(`#7000ff` / `#9d6aff`), Inter typography with system serif italic accents.
No build step or package installation is required.

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

> Note: the contact form POSTs to `/api/contact`, which only runs as a Vercel
> serverless function. Locally (static server) submissions will show the
> designed error state — that's expected. On Vercel it works end-to-end.

## Deploy (Vercel)

Import this repository into Vercel as a static site — no build command, output
directory `.` (or blank). The `api/contact.js` function is picked up
automatically.

**Required environment variable:** `WEB3FORMS_ACCESS_KEY` — set it in the
Vercel project settings. The enquiry form proxies through Web3Forms
server-side; no keys or email addresses are exposed in frontend code.

## Structure

- `index.html` — semantic page content, SEO/Open Graph metadata, JSON-LD
  (ProfessionalService, WebSite, FAQPage)
- `styles.css` — the full design system (tokens, sections, responsive rules)
- `script.js` — mobile navigation, day/night toggle (saved preference), scroll
  reveal, animated-card tilt/spotlight, active-section tracking,
  service pre-fill, and the enquiry-form handler
- `api/contact.js` — Vercel serverless endpoint proxying enquiries to Web3Forms
- `logo.svg` (primary logo lockup), `logo-mark.svg` (BM monogram), `favicon.svg`,
  `og-cover.png` — brand assets and social share image

## Page journey

Hero with live status panel (Build. Grow. Lead.) → spec strip → Services (five
capabilities + start-here card) → About with growth-system panel → Why Business
Mart (six cards) → Selected capabilities (animated, tilt-interactive cards) →
Process (six steps) → toolkit marquee → field notes → FAQ → CTA → enquiry
form (footer), with a day-mode toggle in the header, and a floating WhatsApp button
(+91 88174 34477 via wa.me). Section structure follows
a premium agency pattern; all branding, copy and claims are Business Mart's own.

Service cards, work cards and CTAs link to the form and pre-fill its subject
(e.g. “SEO & organic visibility”), which is why the form asks for a subject.

## Before publishing — checklist

1. Confirm `WEB3FORMS_ACCESS_KEY` is set in Vercel (the form returns a
   friendly “not configured yet” message until it is).
2. The BM monogram logo (`logo.svg` / `logo-mark.svg`) is integrated in the
   header, footer, hero panel, favicon and social share image. Swap the SVG
   paths if an approved final logo is supplied later.
3. Add real project examples, case studies and testimonials only when
   supplied — the current “Selected capabilities” panels are illustrative
   and explicitly labelled as such (no invented clients or statistics).
4. Review the service list and remove anything Business Mart does not
   actually provide.
5. Add a privacy notice if analytics, cookies or third-party trackers are
   added later.
