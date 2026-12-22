# Bakkerij Bernard

Voorstel voor een website, gemaakt door Samuel. Nog geen officiële site: bovenaan staat een demobalk en zoekmachines worden geweigerd (`noindex`).

**Probleem:** Op drukke dagen staan klanten in de rij en is het lekkerste brood soms al weg. De openingsuren op Google, in de gidsen en in reviews spreken elkaar tegen, en er is geen eigen site.

**Oplossing:** Klanten leggen hun brood opzij met een kant-en-klare sms. De bakker weet vooraf wat hij moet bakken en de klant hoeft niet meer te gokken. De uren staan op één plek juist.

## Feiten en bronnen
| Feit | Bron |
|---|---|
| Adres Brusselsesteenweg 487, gsm 0477 40 52 17 | Google Maps |
| Moederdeeg van ongeveer 90 jaar, meegebracht uit Parijs | VRT NWS, 2020 |
| Stage bij Poilâne in Parijs | VRT NWS, 2020 |
| Geiwene Foersjet 2020, beste Gentse mastel, stem van de vakjury | VRT NWS en Brood en Banket, december 2020 |
| Mastelrecept van rond 1900, Ceylonkaneel, boter van een boer uit de buurt | Brood en Banket en VRT NWS, 2020 |
| 700 tot 800 speculaasplanken, 250 in de zaak, oudste uit 1700 | VRT NWS, 2021 |
| Bakkerij en brocante in dezelfde winkel | Belettering op het raam, foto op Google Maps |
| Dinsdag gesloten, woensdag open om 7 uur | Google Maps, december 2026 |
| Zuurdesem, koffiekoeken en olijvenbrood | Reviews van klanten |

## Nog na te vragen bij de zaak
- Openingsuren van donderdag, zaterdag en zondag (de bronnen verschillen).
- Einduur op maandag, woensdag en vrijdag.
- Welke broden klanten opzij mogen laten leggen, tot wanneer en met welke prijs.
- Of sms goed werkt of liever mail of telefoon.
- Welke planken er echt gebruikt worden voor speculaas. De figuren op de site zijn getekend als voorbeeld.
- Of er studenten nodig zijn en voor welke taken.
- Ondernemingsnummer voor de juridische pagina.
- Toestemming voor de foto van de gevel, of een eigen foto.

## Hoe het werkt
Gewone HTML, CSS en JavaScript, geen bouwstap. Openen kan met `index.html`, online zetten kan met GitHub Pages (branch `main`, map `/`).

- `js/zaak.js`: gegevens van de zaak (openingsuren, telefoon). Hier pas je de uren aan.
- `js/site.js`: de functies van deze site. `js/basis.js`: menu, live openingsuren, berichtvenster. `js/laad.js`: laadscherm.
- `css/site.css`: de stijl van de zaak. `css/basis.css`: gedeelde bouwstenen.
- Testen op een ander moment: zet `?nu=5-10:30` achter het adres (0 is maandag, dan het uur).

Zodra de zaak akkoord is: demobalk weg, `noindex` weg, foto's van de zaak erin en de knoppen laten versturen in plaats van het voorbeeld tonen.
