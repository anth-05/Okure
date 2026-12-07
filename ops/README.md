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

## 2. Google Search Console

1. Voeg een **domeineigendom** `okure.nl` toe en verifieer met het TXT-record bij de registrar.
2. Dien de sitemap in: `https://okure.nl/sitemap.xml`.
3. Vraag via URL-inspectie indexering aan voor de homepage en nachtzorg.html.
4. Voeg ook `okurezorggroepsolutions.nl` toe als domeineigendom.
5. Staan de 301's? Gebruik dan bij het oude eigendom **Instellingen > Adreswijziging** naar okure.nl.

## 3. Vertrouwen en vindbaarheid (door Okuré)

- KvK-nummer aanleveren (footer en privacyverklaring).
- Klachtenfunctionaris en geschilleninstantie aanleveren (verplicht onder de Wkkgz); de pagina klachten.html staat klaar.
- Een e-mailadres op eigen domein (bijv. info@okure.nl). Wij zetten het pas op de site als de mailbox werkt.
- Google Bedrijfsprofiel aanmaken met dezelfde naam, telefoon en werkgebied als de site (servicegebied, geen adres tonen als er geen bezoekadres is).
- Echte cliënten en families vragen om een beoordeling op ZorgkaartNederland. Geen beloningen in ruil voor reviews, geen reviews van medewerkers.
- Bevestigen: de plaatsen waar Okuré werkt (bijv. Hilversum, Bussum, Huizen), of Okuré inwonende zorg biedt, en dat nachtverpleging door bevoegde verpleegkundigen kan worden ingezet.
