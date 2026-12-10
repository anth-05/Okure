# Okuré – livegang en verhuizing naar okure.nl

Deze map staat in robots.txt op Disallow en is niet bedoeld voor bezoekers.

## 1. 301-redirects van de oude site

De oude site (okurezorggroepsolutions.nl, JouwWeb) had vijf pagina's. Elke pagina moet met een 301 naar de bijbehorende pagina op okure.nl wijzen, anders gaat de opgebouwde Google-positie verloren.

| Oude URL | Nieuwe URL |
|---|---|
| / | https://okure.nl/ |
| /over-ons | https://okure.nl/over-ons.html |
| /onze-diensten | https://okure.nl/ (overzicht van alle diensten) |
| /werkwijze-kwaliteit | https://okure.nl/over-ons.html |
| /veelgestelde-vragen | https://okure.nl/vragen.html |
| alle andere paden | https://okure.nl/ |

GitHub Pages kan geen redirects voor een ander domein doen, en JouwWeb kan niet per pagina naar een extern domein doorsturen. Aanpak:

1. Zeg JouwWeb op en vraag de verhuiscode van okurezorggroepsolutions.nl aan (let op de opzegtermijn vóór de verlengdatum).
2. Verhuis het domein naar een registrar en zet de DNS op Cloudflare (gratis plan).
3. In Cloudflare: Bulk Redirects, importeer `redirects-okurezorggroepsolutions.csv` (geldt voor www en zonder www; de laatste regel vangt alle overige paden op).
4. Zet een proxied DNS-record (A 192.0.2.1) voor `@` en `www`, zodat Cloudflare de redirects kan uitvoeren.
5. Test: `curl -I https://www.okurezorggroepsolutions.nl/over-ons` moet `301` en `location: https://okure.nl/over-ons.html` geven.

Houd het oude domein minstens een jaar aan, liefst langer.

## 2. Google Search Console (stap voor stap)

De site is technisch klaar: 34 URL's in de sitemap (NL + EN, met hreflang), elke pagina met een eigen canonical, geen noindex behalve de 404, robots.txt laat alles toe behalve /brand/ en /ops/, structured data zonder fouten, en interne links wijzen naar de canonieke adressen (`/` in plaats van `index.html`).

**A. Eigendom toevoegen (eenmalig, ±10 minuten)**
1. Ga naar https://search.google.com/search-console en kies **Domein** (niet URL-voorvoegsel). Vul `okure.nl` in.
2. Google geeft een TXT-record (`google-site-verification=...`). Zet dat bij de registrar van okure.nl als TXT-record op `@`.
3. Klik op Verifiëren (DNS kan tot een paar uur duren). Een domeineigendom dekt http, https, www en alle paden in één keer.
4. Geen toegang tot de DNS? Kies dan **URL-voorvoegsel** `https://okure.nl/` met de methode **HTML-tag**, plak alleen de code (de `content`-waarde) in `GSC_TOKEN` bovenin `build_b.py`, bouw opnieuw en push. Verifieer daarna.
5. Voeg het Branch-account toe via Instellingen > Gebruikers en rechten (Volledig).

**B. Sitemap en indexering**
1. Sitemaps > voer `sitemap.xml` in > Verzenden. Status moet "Gelukt" worden met 34 gevonden URL's.
2. URL-inspectie > test de live URL en klik **Indexering aanvragen** voor, in deze volgorde:
   `https://okure.nl/`, `/nachtzorg.html`, `/24-uurszorg.html`, `/inwonende-zorg.html`, `/zorg-aan-huis.html`, `/specialistische-zorg.html`, `/begeleiding.html`, `/tarieven.html`, `/vragen.html`, `/contact.html` (Google staat een beperkt aantal aanvragen per dag toe; de rest vindt Google via de sitemap).
3. Controleer bij URL-inspectie: "Door Google geselecteerde canonieke URL" = de pagina zelf, en "Mobiel bruikbaar".

**C. Instellingen bij de hosting (GitHub Pages)**
- Settings > Pages: custom domain `okure.nl`, **Enforce HTTPS** aan.
- `www.okure.nl` moet doorsturen naar `okure.nl` (GitHub doet dit vanzelf als `www` een CNAME naar `<gebruiker>.github.io` heeft en het custom domain zonder www is ingesteld). De canonicals wijzen al naar `https://okure.nl/`, dus ook zonder redirect kiest Google het goede adres.

**D. Na 3–7 dagen controleren**
- Pagina's (Indexering): alles onder "Geïndexeerd". "Alternatieve pagina met correcte canonieke tag" voor `index.html` is normaal.
- Verbeteringen: Broodkruimels zonder fouten.
- Prestaties: de eerste zoekopdrachten (nachtzorg, inwonende zorg, 24-uurszorg).

**E. Oud domein (zodra de redirects uit stap 1 staan)**
- Voeg ook `okurezorggroepsolutions.nl` toe als domeineigendom en gebruik **Instellingen > Adreswijziging** naar okure.nl.

**F. Extra:** importeer de eigendom daarna in Bing Webmaster Tools (knop "Importeren vanuit Google Search Console"); dat dekt ook Bing en de zoekfuncties die erop draaien.

## 3. Vertrouwen en vindbaarheid (door Okuré)

- KvK-nummer aanleveren (footer en privacyverklaring).
- Klachtenfunctionaris en geschilleninstantie aanleveren (verplicht onder de Wkkgz); de pagina klachten.html staat klaar.
- Een e-mailadres op eigen domein (bijv. info@okure.nl). Wij zetten het pas op de site als de mailbox werkt.
- Google Bedrijfsprofiel aanmaken met dezelfde naam, telefoon en werkgebied als de site (servicegebied, geen adres tonen als er geen bezoekadres is).
- Echte cliënten en families vragen om een beoordeling op ZorgkaartNederland. Geen beloningen in ruil voor reviews, geen reviews van medewerkers.
- Bevestigen: de plaatsen waar Okuré werkt (bijv. Hilversum, Bussum, Huizen), of Okuré inwonende zorg biedt, en dat nachtverpleging door bevoegde verpleegkundigen kan worden ingezet.
