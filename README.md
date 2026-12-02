# Okuré · website

Hoogwaardige zorg en ondersteuning thuis, met particuliere nachtzorg als specialisatie. Voornamelijk Noord-Holland en het Gooi, ook daarbuiten.

Zie [CHANGELOG.md](CHANGELOG.md) voor wat er per versie is veranderd, en `brand/logo-varianten/` voor de logo-opties.
Static site: plain HTML, CSS and a little JavaScript. No build step, no dependencies, no third-party requests.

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
assets/fonts/         Montserrat (self-hosted, OFL licence)
assets/logo/          Logo SVGs: horizontaal / gestapeld / beeldmerk / woordmerk, each in kleur / navy / wit
assets/*.png, favicon.ico, favicon.svg, safari-pinned-tab.svg, site.webmanifest, browserconfig.xml   Icons
assets/og-image.jpg, og-image-en.jpg   Share images (1200x630) for WhatsApp, Facebook, LinkedIn
sitemap.xml, robots.txt, humans.txt, .nojekyll
```

## Deploy on GitHub Pages

1. Push this folder as the root of a repository (branch `main`).
2. Settings, Pages: Source "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Custom domain: enter `www.okurezorggroepsolutions.nl` (GitHub creates a `CNAME` file), then tick "Enforce HTTPS".
4. At the domain registrar: `CNAME www -> <github-username>.github.io` and the four GitHub `A` records for the bare domain.

The site expects to live at the domain root. On a `username.github.io/repo/` URL without a custom domain, the 404 page loses its styling; everything else works.

## SEO in place

- Unique title + meta description per page and language, canonical, `hreflang` nl-NL / en / x-default
- Open Graph + Twitter card with share image and alt text
- JSON-LD: MedicalBusiness (services, area, contact), WebSite, WebPage, BreadcrumbList, FAQPage
- `sitemap.xml` with language alternates, `robots.txt`, 404 set to `noindex`
- Self-hosted fonts, no cookies or trackers (no cookie banner needed)
- Lighthouse (mobile, local): Performance 99, Accessibility 96, Best practices 100, SEO 100

## TODO before going live (owner / client)

- [ ] Fill in KvK number, address and complaints procedure (Wkkgz: klachtenfunctionaris + geschilleninstantie). Search for `todo` in the HTML.
- [ ] Founder name + photo for the hero card ("Naam volgt") and team photos
- [ ] Confirm that the night carer stays awake all night (prices are deliberately not on the site; discussed in the intro call)
- [ ] Final privacy statement
- [ ] Contact form: set the form `action` to a form service (e.g. Formspree). Until then it opens the visitor's email app.
- [ ] Own-domain email address instead of Gmail (also update `EMAIL` in the HTML and JSON-LD)
- [ ] After launch: Google Search Console (paste the verification code in the commented meta tag in `<head>`), submit `sitemap.xml`, create a Google Business Profile with the same name and phone number

Built by [Branch](https://branch.nu).
