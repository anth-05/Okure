# Okuré · website

Hoogwaardige zorg en ondersteuning thuis, met particuliere nachtzorg als specialisatie. Voornamelijk Noord-Holland en het Gooi, ook daarbuiten.

Zie [CHANGELOG.md](CHANGELOG.md) voor wat er per versie is veranderd, en `brand/logo-varianten/` voor de logo-opties.
Static site: plain HTML, CSS and a little JavaScript. No build step, no dependencies. Google measurement (`assets/track.js`) only loads after the visitor consents, and is off until the IDs are filled in.

## Structure

```
index.html                 Homepage: day-to-night scene, night care timeline, services overview, who it's for
nachtzorg.html             Night care (flagship): tailored hours, crisis nights, bridging care, why private, how it works
24-uurszorg.html           24-hour care
zorg-aan-huis.html         Day/evening care, crisis & bridging care, weekend & holiday care
specialistische-zorg.html  Dementia, Parkinson's, palliative, recovery care
begeleiding.html           Carer support/respite, companionship, appointments, activities, care coordination, families far away
huishouden-schoonmaak.html Household help and professional cleaning
zorgorganisaties.html      Secondment/staffing for care organisations + business quote form (#offerte)
verwijzers.html            Referrers & partners + referral form
tarieven.html              Rate structure and ways to pay (private, pgb, via care organisation, business)
over-ons.html              About, values, team, area map
werken-bij.html            Careers + application form
vragen.html                FAQ
contact.html               Request care + contact form
privacy.html          Dutch privacy statement (draft, see TODO)
404.html              Not-found page (absolute /assets paths, served by GitHub Pages for any missing URL)
en/                        English versions of every page
assets/theme.css      ALL brand colours + fonts (edit here)
assets/b.css          Layout and components
assets/b.js           Scroll scene (day to night), sideways hours, back-to-top, form
assets/track.js       Google Analytics 4 + Google Ads conversions, behind a cookie notice (see "Google measurement")
assets/fonts/         Montserrat (self-hosted, OFL licence)
assets/logo/          Logo "woordmerk met maan" (text as outlines, no font needed): logo (with tagline, -en = English tagline) / woordmerk / beeldmerk, each in kleur / navy / wit; okure-logo-kleur.png for search engines and email
assets/*.png, favicon.ico, favicon.svg, safari-pinned-tab.svg, site.webmanifest, browserconfig.xml   Icons
assets/og-image.jpg, og-image-en.jpg   Share images (1200x630) for WhatsApp, Facebook, LinkedIn
sitemap.xml, robots.txt, humans.txt, .nojekyll
```

## Deploy on GitHub Pages

1. Push this folder as the root of a repository (branch `main`).
2. Settings, Pages: Source "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Custom domain: enter `okure.nl` (GitHub creates a `CNAME` file), then tick "Enforce HTTPS".
4. At the domain registrar: `CNAME www -> <github-username>.github.io` and the four GitHub `A` records for the bare domain.

The site expects to live at the domain root. On a `username.github.io/repo/` URL without a custom domain, the 404 page loses its styling; everything else works.

## SEO in place

- Unique title + meta description per page and language, canonical, `hreflang` nl-NL / en / x-default
- Open Graph + Twitter card with share image and alt text
- JSON-LD: MedicalBusiness (services, area, contact), WebSite, WebPage, BreadcrumbList, FAQPage
- `sitemap.xml` with language alternates, `robots.txt`, 404 set to `noindex`
- Self-hosted fonts, no cookies or trackers (no cookie banner needed)
- Lighthouse (mobile, local): Performance 99, Accessibility 96, Best practices 100, SEO 100

## Security

Static site: no database, no server code, no cookies, no third-party scripts, so there is nothing for SQL injection to attack and no stored visitor data that could leak from the site itself.

In place:
- `Content-Security-Policy` (meta tag in every page): only scripts, styles, fonts and images from this domain load; plugins, frames and `<base>` tricks are blocked. **If you add a form service, add its domain to `form-action`** (e.g. `form-action 'self' https://formspree.io`) in every page, or submissions will be blocked.
- `referrer` policy: other sites only see the domain a visitor came from, never which care page they were reading.
- Clickjacking guard in `assets/b.js`: the site refuses to render inside another site's frame (GitHub Pages cannot send `X-Frame-Options`).
- `maxlength` on every form field, and the forms warn against sharing medical details.
- All external links use `rel="noopener"`; `/.well-known/security.txt` for reporting problems; `/brand/` is `noindex`.

Owner checklist (cannot be done in code):
- [ ] GitHub: two-factor authentication on the account; Settings > Pages > **Verify the custom domain** (prevents domain takeover) and tick **Enforce HTTPS**.
- [ ] Registrar: turn on domain lock (transfer lock) and 2FA; add a `CAA` record allowing only `letsencrypt.org`.
- [ ] Anti-phishing for email: once on own-domain mail, set **SPF, DKIM and DMARC** (`p=quarantine`, later `p=reject`) so nobody can send mail as `@okure.nl`. Also add DMARC `p=reject` + an empty SPF (`v=spf1 -all`) on any domain you own but do not send mail from.
- [ ] Move away from Gmail for care requests to a business mailbox under a processing agreement (verwerkersovereenkomst, AVG); same for any form service (EU-hosted, with a honeypot/spam filter).
- [ ] Optional, strongest: put the domain behind Cloudflare (free) to send real HTTP headers: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'`, `Permissions-Policy`.
- [ ] Renew `Expires` in `.well-known/security.txt` before 2027-12-01.

## Google measurement

Off by default. To switch it on, fill in `CFG` at the top of `assets/track.js`: the GA4 ID (`G-...`), the Google Ads ID (`AW-...`) and the conversion labels from Google Ads. The cookie notice then appears by itself.

Counted: clicks on Okuré's phone number (`bel_klik`), clicks on WhatsApp (`whatsapp_klik`) and sent care, referral and quote forms (`formulier_verzonden`). Job applications are not counted. Form content is never sent to Google and personalised ads are off.

Use either the Google Ads labels or imported GA4 events as conversions, not both, otherwise leads count twice.

## TODO before going live (owner / client)

- [ ] Fill in KvK number, address and complaints procedure (Wkkgz: klachtenfunctionaris + geschilleninstantie). Search for `todo` in the HTML.
- [ ] Founder name + photo for the hero card ("Naam volgt") and team photos
- [ ] Confirm that the night carer stays awake all night (prices are deliberately not on the site; discussed in the intro call)
- [ ] Final privacy statement
- [ ] Contact form: set the form `action` to a form service (e.g. Formspree). Until then it opens the visitor's email app.
- [ ] Own-domain email address instead of Gmail (also update `EMAIL` in the HTML and JSON-LD)
- [ ] After launch: Google Search Console (paste the verification code in the commented meta tag in `<head>`), submit `sitemap.xml`, create a Google Business Profile with the same name and phone number

Built by [Branch](https://branch.nu).
