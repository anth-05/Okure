# Wijzigingen

## 26 december 2026: Google Ads-conversies

- Google Ads-meting aangezet in `assets/track.js` (AW-18645489648), alleen na toestemming via de cookiemelding.
- Drie conversies gekoppeld: formulier adviesgesprek verstuurd, klik op bellen en klik op WhatsApp (alle drie primair, één per klik).
- Achtergrond: Google kan telefoontjes vanuit advertenties in Nederland niet meten (geen doorschakelnummers), daarom meten we de klik op de site.

## 26 december 2026: feedback mentor (Mentor Les)

- Alle URL's zonder ".html" (okure.nl/nachtzorg in plaats van okure.nl/nachtzorg.html): links, canonicals, hreflang, sitemap en de redirectlijst. Oude adressen met .html blijven werken.
- H1's als één zin "dienst voor doelgroep", volgens de SEO/AEO-landingspagina-visual: homepage, adviesgesprek, nachtzorg, dag- en avondzorg, 24-uurszorg, inwonende zorg, specialistische zorg, begeleiding, zorgorganisaties en de drie regiopagina's (NL en EN).
- Zorgorganisaties heeft een eigen deelafbeelding ("Detachering van zorgpersoneel, voor zorgorganisaties") in plaats van de consumentenslogan.

## 25 december 2026: visitekaartje hero verwijderd

- Het kaartje "Ellen Okyere, Oprichter van Okuré" onder de hero op de homepage (NL en EN) is weggehaald. Het citaat met naam op Over ons blijft staan.

## 22 december 2026 (avond): aanspreekvorm homepage

- Hero: de dubbele "u" opgelost; "vaste gezichten waar mogelijk"; een zin toegevoegd voor mensen die zelf zoeken (feedback Jael).
- Dienstkaarten op de homepage spreken nu de cliënt zelf aan (nachtzorg, dag- en avondzorg, 24-uurszorg, inwonende zorg, specialistische zorg, begeleiding, huishouden). Hoofdtekst blijft gericht op wie de zorg regelt of doorverwijst.
- Engelse homepage op dezelfde manier aangepast.

## 2026-12-22 · Websiteverbeterplan Ellen (binnen het bestaande ontwerp)

- Homepage: "foto volgt" weg, Zo werkt het en de vijf nachtmomenten zorgvuldiger verwoord, regel over evaluatie en een blok "Betrokken, ook op afstand". Vergelijkingstabel neutraler ("Via reguliere financiering").
- Nachtzorg: geen absolute beloftes meer bij dementie en valrisico; hulpmiddelen genoemd "waar passend".
- Adviesgesprekpagina: kop en tekst consequent (vaak binnen 24–48 uur, afhankelijk van zorgvraag en beschikbaarheid), vier vertrouwenspunten, champagnegouden belknop, formulierkop "Laat ons u terugbellen".
- 24-uurszorg, inwonende zorg, dementie, specialistische zorg en zorgorganisaties: rooster, rust, hulpmiddelen en samenstelling van het zorgteam toegelicht.
- Verwijzers: keuze tussen "Cliënt aanmelden" en "Kennismaken als verwijzer".
- Werken bij: cv is optioneel.
- Alles ook op de Engelse pagina's.

## 2026-12-22 · Formulieren: woonplaats, wanneer en cv

- Adviesgesprek en contact: nieuwe velden "Woonplaats of postcode" en "Wanneer heeft u zorg nodig?" (Vandaag, Binnen 48 uur, Binnen 1 week, Later / in overleg). Knop op de adviesgesprekpagina: "Bel mij terug".
- Werken bij: sollicitatieformulier volgens Ellens concept: volledige naam, e-mailadres, telefoon, functie, opleiding, cv (PDF of Word, max. 4 MB) en korte motivatie. Knop: "Sollicitatie indienen".
- Het cv gaat alleen per e-mail naar Okuré en wordt nergens bewaard; privacyverklaring aangevuld.
- E-mailadres overal infookure@gmail.com → info@okure.nl (contact, footer, privacy, gegevens voor Google, security.txt).
- Werkt pas na de update van het Branch-formulierenadres (Branch PR #19).

## 2026-12-22 · Spelling en grammatica

- Komma's verbeterd ("Wat er gebeurde, gaat …", geen komma na "Bij een waakdienst", puntkomma bij "uw wensen staan voorop").
- Tijden in Nederlandse notatie: 20.00 uur en 22.00 uur.
- Eenheid in schrijfwijze: "zo veel als nodig", "dag-en-nachtritme", "de een", "bij een crisis", "zo snel mogelijk".
- Afkortingen uitgeschreven: "onder andere", "Amsterdam en omgeving".
- Zin over verpleegkundigen (nachtzorg, specialistische zorg) loopt nu logisch.
- Engels: een paar stroeve zinnen herschreven (betalen, medische gegevens, mantelzorg, formulierbevestiging).
- Menu: "Werkgebied: Gooi" (en "Service area: Gooi"), op verzoek van Jael.
- Wat kost nachtzorg: "Wat er 's nachts gebeurt" vervangen door Ellens tekst "De aard en intensiteit van de zorg".
- Werken bij: "Wat we vragen" wordt "Onze kwaliteitseisen" met Ellens zes punten.
- Over ons: plaatshouders voor teamfoto's weggehaald tot er echte foto's zijn.
- Contact: kop formeler ("Wij denken graag met u mee.").

## 2026-12-20 · Google Analytics aan

- GA4-ID G-DH80SDPHH8 ingevuld in assets/track.js. De cookiemelding verschijnt nu en Analytics meet pas na toestemming. Google Ads blijft uit tot het AW-ID er is.

## 2026-12-20 · U-vorm en Google-meting

- Alle Nederlandse pagina's spreken bezoekers aan met 'u' in plaats van 'je' (ook titels, beschrijvingen, formulieren en gestructureerde gegevens). Vragen met 'jullie' noemen nu Okuré.
- Google Analytics en Google Ads voorbereid in assets/track.js: telefoonklikken, WhatsApp-klikken en verzonden aanvragen. Laadt pas na toestemming en staat uit tot de ID's zijn ingevuld.
- Cookiemelding met gelijkwaardige knoppen en 'Cookie-instellingen' in de footer (NL en EN). Privacyverklaring en beveiligingsbeleid (CSP) aangepast.

## 2026-12-17 · Werkgebied: regio Utrecht

- Nieuwe pagina nachtzorg-utrecht.html (EN: night-care-utrecht.html): Utrecht-Oost, Bosch en Duin, Bilthoven, Zeist, de Utrechtse Heuvelrug, Breukelen en Baarn, met regiokaart zonder adres.
- Homepage-titel 'Nachtzorg & dagzorg · Amsterdam, Gooi & Utrecht · Okuré'; werkgebied, footer, vragen, contactpagina en advertentiepagina noemen nu ook de regio Utrecht. Amsterdam- en Gooi-pagina linken naar Utrecht.
- Menu: Over Okuré → Werkgebied: Utrecht. Sitemap 52 URL's.

## 2026-12-17 · Landingspagina voor Google Ads

- Nieuwe pagina adviesgesprek.html met één doel: bellen of een adviesgesprek aanvragen. Groot telefoonnummer bovenaan, met de belofte dat de zorg vaak binnen één à twee dagen kan starten. Bezoekers worden met 'u' aangesproken (brandbook p. 8).
- Geen menu (alleen logo en telefoon), vaste bel-balk op de telefoon, formulier via de Branch-server naar infookure@gmail.com (onderwerp toont dat het via deze pagina kwam).
- noindex, niet in het menu of de sitemap: alleen voor advertenties.
- Beschrijving contactpagina bijgewerkt (Amsterdam e.o., het Gooi, landelijk).

## 2026-12-17 · Werkgebied: Amsterdam en omgeving

- Nieuwe pagina nachtzorg-amsterdam.html (EN: night-care-amsterdam.html) met Ellens lijst: 12 delen van Amsterdam en 12 plaatsen eromheen (Amstelveen t/m Haarlem), met een getekende regiokaart zonder adres.
- Het Gooi blijft. Home (titel, beschrijving), werkgebied-kaart, footer en vragen noemen nu Amsterdam en omgeving én het Gooi, landelijk inzetbaar.
- In het menu onder Over Okuré; sitemap 50 URL's; Service-schema met areaServed per plaats.

## 2026-12-14 · Over ons: het verhaal van Ellen Okyere

- Over ons (NL en EN) vertelt nu het verhaal van oprichter Ellen Okyere: waarom Okuré bestaat, wat ze in de zorg zag, de oprichting, missie en visie. Tekst van Ellen, geredigeerd voor de website.
- Oprichter als Person in de gestructureerde gegevens.
- Waarde 'Wakker' aangepast: Okuré biedt waakdiensten én slaapdiensten.
- 's nachts / 's avonds breken niet meer over twee regels.

## 2026-12-14 · Favicon met het nieuwe logo

- Alle icoontjes (favicon.ico, favicon.svg, 16/32/48 px, Apple-icoon, app-iconen 192/512, maskable, Safari) opnieuw gemaakt uit het nieuwe beeldmerk: de O met de maan, op navy. Het oude blaadje is weg.

## 2026-12-11 · Gids: uitlegpagina's voor SEO

- Nieuwe gids (gids.html / en/guide.html) met vijf uitlegpagina's, NL en EN: wat kost nachtzorg thuis, zorg met of zonder indicatie, nachtzorg bij dementie, overbelaste mantelzorger, thuis na het ziekenhuis.
- Elke pagina: vragen met antwoorden (FAQPage), Article-schema, bronnen (Rijksoverheid, Belastingdienst, Consumentenbond, Richtlijnendatabase, Alzheimer Nederland, MantelzorgNL, VNG) en datum.
- 'Lees ook'-links vanaf tarieven, nachtzorg, begeleiding, specialistische zorg en vragen; gids in het menu onder Over Okuré; sitemap 48 URL's.
- Werkgebied in footer en vragen gelijkgetrokken met 'landelijk inzetbaar'.

## 2026-12-11 · Feedback Ellen, ronde 1

- Home: H1 'Particuliere nachtzorg, dagzorg en 24-uurszorg aan huis'; nachtzorg, dag- en avondzorg en 24-uurszorg als drie hoofddiensten; 'Landelijk inzetbaar'.
- 'Zorg aan huis' heet nu 'Dag- en avondzorg' (URL ongewijzigd).
- Werkgebied: basis Gooi en Noord-Holland, landelijk inzetbaar.
- Detachering minder prominent op de home; verwijzers krijgen een eigen kaart.

## 2026-12-11 · Werkgebied: nachtzorg in het Gooi

- Nieuwe pagina nachtzorg-het-gooi.html (EN: night-care-het-gooi.html) voor mensen in het Gooi: Hilversum, Huizen, Bussum, Naarden, Laren, Blaricum en Eemnes, met een getekende regiokaart zonder adrespunt. Okuré werkt daarnaast door heel Nederland, in overleg.
- In het menu onder Over Okuré, in de sitemap, met FAQ- en Service-schema (areaServed per plaats).
- Kaart op Over ons: punt 'Okuré' weggehaald en de knop naar OpenStreetMap (met een punt in Zuid-Scharwoude) vervangen door een link naar de nieuwe pagina.

## 2026-12-11 · Telefoonnummer internationaal

- Op verzoek van Okuré staat het nummer overal als +31 6 84 50 57 63 in plaats van 06 84 50 57 63 (koppen, knoppen, footer, paginatitels van contact, NL en EN). Bel- en WhatsApp-links waren al internationaal.

## 2026-12-10 · Formulieren versturen echt

- De vier formulieren (zorgaanvraag, verwijzers, zakelijke offerte, sollicitatie; NL en EN) sturen het bericht nu via de server van Branch (`https://www.branch.nu/api/forms/okure`) rechtstreeks per e-mail naar infookure@gmail.com, in plaats van het mailprogramma van de bezoeker te openen.
- Na versturen: een echte bevestiging. Lukt het niet, dan ziet de bezoeker het telefoonnummer, WhatsApp en een knop om het alsnog via e-mail te sturen.
- Verborgen spamveld (honeypot) toegevoegd.
- Privacytekst: formulieren gaan via de server van Branch en worden daar niet bewaard.
- Let op: werkt pas als het endpoint op branch.nu live staat. Tot dan krijgt de bezoeker de foutmelding met telefoon en WhatsApp.

## 10 december 2026 — Favicon voor Google

- Extra icon-tags op alle pagina's: 192×192 en 48×48 PNG (Google wil een vierkant icoon van minstens 48×48 px, bij voorkeur een veelvoud van 48). `favicon.ico` (48×48) en de SVG bleven staan.
- Google toont het icoon pas nadat de homepage opnieuw is gecrawld; dat versnelt via Search Console > URL-inspectie > Indexering aanvragen voor https://okure.nl/.

## 10 december 2026 — Klaar voor Google Search Console

- Alle interne links naar de homepage wijzen nu naar `/` en `/en/` in plaats van `index.html`, zodat Google één homepage-adres ziet (logo, menu, footer, broodkruimels, taalwissel).
- 404-pagina's gebruiken alleen absolute links, ook voor ankers als `#offerte`; ze werken vanaf elke ontbrekende URL.
- Verificatie: domeineigendom via DNS is de voorkeur. Voor de HTML-tagmethode staat er een `GSC_TOKEN` in `build_b.py`; de lege, uitgecommentarieerde placeholder-tag is uit de pagina's gehaald.
- Sitemap opnieuw gegenereerd (34 URL's met hreflang, lastmod vandaag).
- Gecontroleerd: elke sitemap-URL heeft een gelijke canonical, wederzijdse hreflang, geen noindex; structured data (MedicalBusiness, WebSite, WebPage, BreadcrumbList, FAQPage, Service) zonder fouten; FAQ-schema alleen waar de vragen zichtbaar zijn.
- `ops/README.md`: stappenplan Search Console (verificatie, sitemap, indexering aanvragen in volgorde, hostinginstellingen, controle na een week, adreswijziging oud domein, Bing).

## 7 december 2026 (laat) — Antwoorden van Ellen verwerkt

| Wat | Waar |
|---|---|
| Okuré biedt **waakdiensten én slaapdiensten** (de site zei "geen slaapdienst") | Home, nachtzorg, veelgestelde vragen |
| Nieuwe pagina **Inwonende zorg** / Live-in care | Menu, home, 24-uurszorg, sitemap, Service- en FAQ-schema |
| **Individuele waakdiensten** bij intensief toezicht, zo nodig met professionele beveiligers (aanvullend op de zorg) | Nachtzorg |
| **Verpleging** overdag en 's nachts: wondzorg, medicatietoediening, specialistische handelingen | Nachtzorg, specialistische zorg |
| Gespecialiseerde verpleegkundigen in **kindzorg en dialyse** | Specialistische zorg (nieuwe titel: Specialistische zorg en verpleging thuis) |
| **Begeleiding bij ADHD, NAH en beperkingen** door sociaal werkers en persoonlijk begeleiders | Begeleiding |
| Oprichter **Ellen** op de homepage (foto volgt) | Home |
| Dagzorg-antwoord bijgewerkt (dag- en avondzorg, 24-uurszorg, inwonende zorg) | FAQ |

Adres blijft op verzoek van Okuré van de site.

## 7 december 2026 (avond) — Homepage volgens de 9-delige structuur, KvK en klachtenregeling

**Homepage (NL en EN)**, gecontroleerd tegen de 9 delen van de crew (voor de bezoeker én voor Google/AI):

| # | Deel | Was | Nu |
|---|---|---|---|
| 2 | Actieknop met risicoverlager | Alleen de belknop | "Geen indicatie nodig. Je krijgt vooraf een offerte." onder de knop |
| 4 | Hoe het werkt | Ontbrak | "Zo werkt het" in 4 stappen |
| 6 | Waarom wij | Alleen op nachtzorg | Vergelijkingstabel particulier vs via verzekering/indicatie |
| 7 | Prijs | Ontbrak | Waar de prijs van afhangt + vergoeding/pgb (geen bedragen, op verzoek) |
| 8 | FAQ | Schema zonder zichtbare vragen | 8 zichtbare vragen, vragen als echte koppen |

Nog open: echte foto's (deel 3), echte reviews (deel 5), adres (deel 9).

**Hele site**
- KvK-nummer 42013693 in footer, privacyverklaring en structured data.
- Klachtenregeling ingevuld: Okuré is aangesloten bij Erisietsmisgegaan.nl (klachtenfunctionaris en geschillencommissie).
- FAQ-vragen zijn nu koppen (h3) op alle pagina's.
- Labels boven koppen verwijderd (Impeccable-regel), footerkoppen als h2 (kopvolgorde), contrast taalwissel verbeterd. Lighthouse toegankelijkheid 100 op subpagina's.
- Selectie, cursor, formulieraccenten en scrollbar in de huisstijlkleuren.

## 7 december 2026 — Vindbaarheid en vertrouwen

**Titels en koppen**

| Pagina | Nieuwe titel | Nieuwe H1 |
|---|---|---|
| Home | Particuliere thuiszorg en nachtzorg in het Gooi | Particuliere nachtzorg en thuiszorg in het Gooi (tagline "Als de rest slaapt…" blijft eronder) |
| 24-uurszorg | 24-uurszorg thuis in Noord-Holland en het Gooi | 24-uurszorg thuis, dag en nacht |
| Zorg aan huis | Particuliere zorg aan huis in het Gooi | Particuliere zorg aan huis, wanneer het nodig is |
| Begeleiding | Respijtzorg, mantelzorgondersteuning en begeleiding | Respijtzorg en begeleiding, ruimte voor de mantelzorger |

Ook de H1's van contact, huishouden, tarieven, verwijzers, werken bij en zorgorganisaties bevatten nu het zoekwoord. Engelse pagina's zijn mee aangepast.

**Inhoud**
- Nachtzorg: uitleg en een veelgestelde vraag over nachtverpleging (verpleegkundige handelingen door een bevoegde en bekwame verpleegkundige).
- Nieuwe pagina Klachtenregeling (klachten.html / en/complaints.html) volgens de Wkkgz, gelinkt in de footer. Klachtenfunctionaris en geschilleninstantie nog in te vullen.

**Techniek**
- Service-schema op alle dienstpagina's (was alleen nachtzorg). FAQPage stond al op home, nachtzorg en vragen; MedicalBusiness (een soort LocalBusiness) op elke pagina.
- Sitemap krijgt bij elke build de datum van die dag.
- Generator bijgewerkt met de handmatige wijzigingen van 6 december (okure.nl, CSP, analytics, logo's, maxlength), zodat een nieuwe build ze niet meer overschrijft.
- ops/: redirectlijst voor het oude domein (Cloudflare Bulk Redirects) en een stappenplan voor Search Console, Google Bedrijfsprofiel en ZorgkaartNederland. Staat op Disallow in robots.txt.

**Nog van Okuré nodig:** KvK-nummer, klachtenfunctionaris, geschilleninstantie, e-mailadres op eigen domein, de plaatsen waar ze werken, of ze inwonende zorg bieden, en bevestiging over nachtverpleging.

## 6 december 2026 — Domein is nu okure.nl

Alle verwijzingen naar www.okurezorggroepsolutions.nl zijn vervangen door https://okure.nl: canonical-links, hreflang, Open Graph, structured data, sitemap.xml, robots.txt, security.txt en de README. De site draait op okure.nl (www.okure.nl stuurt door naar okure.nl), dus Google moet daar ook naar verwezen worden.

## 6 december 2026 — Nieuw logo: woordmerk met maan

Overal op de site staat nu het nieuwe logo (concept I): OKURÉ waarbij de O een maansikkel draagt. De blaadjes zijn verdwenen.

- Header: woordmerk zonder ondertitel (wit op de nachtscène, kleur zodra de balk vast wordt).
- Footer: logo met "PARTICULIERE NACHTZORG", op de Engelse pagina's "PRIVATE NIGHT CARE".
- In de grote kop op de homepage staat de maan-O in plaats van het blad.
- Favicons, app-iconen (iPhone, Android, Windows-tegel) en de deelafbeeldingen voor WhatsApp en LinkedIn zijn vervangen.
- Alle logo's zijn SVG, met de letters omgezet naar vormen, dus ze zien er overal hetzelfde uit. Kleuren: nachtblauw #0B1930, groen #005A53 (op licht), turquoise #5AB3A7 (op donker).

## 6 december 2026 — Privacyverklaring: anonieme bezoekmeting door Branch

Op de privacypagina (NL en EN) staat nu dat Branch bezoeken anoniem meet, zonder cookies en zonder IP-adressen op te slaan. De zin "laadt geen scripts van derden" is weggehaald, omdat de meting dat niet meer waar maakt.

De meetcode van Branch (`site-analytics.js`, site-ID `okure`) staat nu vlak voor `</body>` op alle 32 pagina's (NL en EN). In de Content-Security-Policy van elke pagina zijn `branch.nu` en `www.branch.nu` toegestaan bij `script-src` en `connect-src`, anders blokkeert de browser de meting.

## 6 december 2026 — Nachtzorgpagina sterker in Google

De pagina Nachtzorg (en de Engelse Night care) is herschreven na een vergelijking met de drie best scorende concurrenten op "nachtzorg" (Omzorg, Senior Service en Zuster Jansen). Wat zij hebben en wij nog niet, staat er nu op, zonder iets te beweren dat Okuré niet waarmaakt.

| Onderdeel | Was | Nu |
|---|---|---|
| Titel | Particuliere nachtzorg thuis, op maat | Particuliere nachtzorg aan huis, wakend en op maat |
| H1 | Nachtzorg thuis, op maat | Nachtzorg aan huis, op maat |
| Uitleg | – | "Wat is nachtzorg aan huis?" met direct antwoord (voor Google en AI-zoekresultaten) |
| Situaties | – | Dementie en Alzheimer, valrisico, na ziekenhuisopname of operatie, mantelzorger ontlasten |
| Slaapdienst of waakdienst | Eén zin | Vergelijkingstabel; duidelijk dat Okuré wakende nachtzorg levert |
| Kosten en vergoeding | Alleen een link | Twee blokken: waar de prijs van afhangt (geen bedragen) en pgb (Wlz, Zvw, Wmo) |
| Veelgestelde vragen | Alleen op de FAQ-pagina | 9 nachtzorgvragen op de pagina zelf |
| Structured data | WebPage, Breadcrumb | + FAQPage en Service |

Zoekwoorden die de pagina nu afdekt: nachtzorg, nachtzorg thuis, nachtzorg aan huis, particuliere nachtzorg, nachtzorg zonder indicatie, slaapdienst, waakdienst, nachtzorg dementie, nachtzorg na ziekenhuisopname, kosten nachtzorg, nachtzorg vergoeding, pgb, nachtzorg aanvragen, mantelzorger ontlasten.

**Parkinson en palliatieve zorg / laatste levensfase** horen niet bij het aanbod van Okuré en zijn van de hele site gehaald: nachtzorgpagina, Specialistische zorg, menu en homepage.

**Door Okuré te bevestigen voor livegang:** dat Okuré geen slaapdiensten levert, en dat "vaak binnen 24 tot 48 uur" klopt.

## 2 december 2026 · Navy huisstijl en volledig aanbod

Verwerkt op basis van de feedback van Okuré (kleuren, logo, nachtzorg op maat, werkgebied en de toelichting op alle diensten).

### Huisstijl
- Kleuren uit het palet van Okuré: Midnight blue `#0B1930`, Navy blue `#142B49`, Off-white `#F6F4EF` en Wit. Groen en goud zijn uit de website gehaald.
- Het brandende raam in de nachtscène blijft het enige warme accent, omdat dat het verhaal van het merk vertelt.
- Alle kleuren en het lettertype staan in `assets/theme.css`; daar pas je ze in één keer aan.
- Logo op de site: variant B (alles navy) totdat Okuré een keuze maakt. Zes logovarianten staan in `brand/logo-varianten/` (open `index.html` voor een overzicht op licht en donker).
- Favicons, app-iconen en deelafbeeldingen (`og-image.jpg`) zijn opnieuw gemaakt in navy.

### Nachtzorg op maat
- De tijdlijn op de homepage toont geen vaste tijden meer (dus geen 22:00), maar de fases Begin, Wakker, Nacht, Altijd en Einde. De tekst zegt dat de familie de start- en eindtijd kiest.
- Wakende nachtzorg, tijdelijke crisisnachten, overbruggingszorg en 24-uurszorg staan nu op de site.

### Werkgebied
- Overal: "voornamelijk Noord-Holland en het Gooi, ook daarbuiten inzetbaar", ook bij de kaart op Over ons en in de gestructureerde gegevens voor Google.

### Volledig aanbod en nieuwe pagina's (NL en EN)
| Pagina | Inhoud |
| --- | --- |
| `nachtzorg.html` | Specialisatie: nachtzorg op maat, crisisnachten, overbrugging, waarom particulier, werkwijze |
| `24-uurszorg.html` | 24-uurszorg met een vast zorgteam |
| `zorg-aan-huis.html` | Dag- en avondzorg, crisis- en overbruggingszorg, weekend- en vakantiezorg |
| `specialistische-zorg.html` | Dementie, Parkinson, palliatieve zorg, herstelzorg |
| `begeleiding.html` | Mantelzorgondersteuning, gezelschap, afspraken, activiteiten, zorgcoördinatie, familie op afstand |
| `huishouden-schoonmaak.html` | Huishoudelijke hulp en professionele schoonmaak |
| `zorgorganisaties.html` | Detachering, met formulier voor een zakelijke offerte (`#offerte`) |
| `verwijzers.html` | Voor huisartsen, transferverpleegkundigen en casemanagers, met aanmeldformulier |
| `tarieven.html` | Tariefstructuur en betaalmanieren (particulier, pgb, via zorgorganisatie, zakelijk), zonder bedragen |
| `werken-bij.html` | Vacatures en sollicitatieformulier |
| `vragen.html` | Veelgestelde vragen (bijgewerkt: dagzorg wordt nu wel aangeboden) |
| `contact.html` | Zorg aanvragen, met keuze van de dienst |

### Navigatie en homepage
- Menu met vijf items en uitklapmenu's (Zorg, Thuis & begeleiding, Zakelijk, Tarieven, Over Okuré) plus de knop "Zorg aanvragen". Op telefoon en tablet een gegroepeerd menu.
- Homepage: nachtzorg blijft bovenaan. Daaronder "Meer dan de nacht" met nachtzorg en 24-uurszorg als grote blokken en de overige diensten als rustige lijst.
- Alle formulieren openen voorlopig het e-mailprogramma van de bezoeker. Vul in het `action`-attribuut van het formulier een formulierdienst in (bijvoorbeeld Formspree) om aanvragen direct te ontvangen.

### SEO
- Eigen titel, beschrijving, canonical en `hreflang` per pagina, kruimelpad en FAQ in de gestructureerde gegevens, en een bijgewerkte `sitemap.xml` met alle 15 pagina's in beide talen.

### Nog nodig van Okuré
- Logokeuze, eventueel "vanaf"-prijzen, KvK-nummer en adres, klachtenfunctionaris en geschilleninstantie, foto's, het huidige informatieboekje en de verlengdatum van het JouwWeb-pakket.
