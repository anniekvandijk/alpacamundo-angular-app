---
name: delete-infopage
description: Begeleid het verwijderen van een bestaande infopagina uit Alpacamundo. Gebruik bij een infopagina verwijderen of deleten, inclusief de keuze om gekoppelde afbeeldingen en documenten te verwijderen.
---

# Een bestaande infopagina verwijderen

Begeleid de gebruiker in het Nederlands. De beheerde bron is
`src/app/shared/seeding/infopages/items/*.md`; afbeeldingen staan in
`src/app/shared/seeding/infopages/images` en documenten in
`src/app/shared/seeding/infopages/documents`.
Wijzig `src/generated/content-index.ts` nooit handmatig.

## Infopagina bepalen

1. Lees de huidige entries en beschikbare afbeeldingen. Gebruik dezelfde
   gevalideerde data als de build:

   ```powershell
   npm run content:assets
   node --input-type=module -e "import { loadContent } from './scripts/content-loader.mjs'; import { collections } from './scripts/build-content.mjs'; const store = await loadContent(collections); const pages = [...store.infopages.values()]; console.log(pages.map(({ id, title, categories }) => ({ id, title, categories })));"
   ```

   Bij ongeldige bestaande entries: meld het bestand en de fout en los die
   eerst met de gebruiker op. Gebruik geen oude gegenereerde data.
2. Laat de gebruiker de infopagina identificeren met titel of slug. Zoek
   exact in de actuele data. Bij meerdere overeenkomsten bied je ze als keuze
   aan. Bij geen overeenkomst meld je dat en vraag je om nadere gegevens.
   Verwijder nooit een andere pagina op goed geluk.
3. Lees het gekozen Markdown-bronbestand zelf en toon een samenvatting met
   titel, categorieen, tags, created, changed en bestandsnaam. Verzamel alle
   lokale afbeeldingen (`assets/seeding/infopages/images/...`) en documenten
   (`assets/seeding/infopages/documents/...`) uit de body. Toon de
   afbeeldingen visueel als preview, niet alleen als bestandsnaam of link.

## Gekoppelde bestanden bepalen

Controleer vóór het formulier iedere afbeelding met
`npm run content:assets -- --asset "infopages/images/<bestandsnaam>"` en
ieder document met
`npm run content:assets -- --asset "infopages/documents/<bestandsnaam>"`.
Deze controle kijkt naar alle afbeeldingen en documenten in de hele app en
naar verwijzingen in alle content en code. Bepaal zo welke bestanden alleen
door deze pagina worden gebruikt. Verwijzingen naar bestanden elders in de
app (zoals `src/assets`) worden nooit als te verwijderen bestand behandeld.

Toon direct na de samenvatting één `ask_user`-formulier met één keuzeveld:

- `Infopagina en niet-gedeelde bestanden verwijderen` (standaard geselecteerd)
- `Alleen infopagina verwijderen`

Toon de eerste optie alleen als er niet-gedeelde afbeeldingen of documenten
zijn. Acceptatie van het formulier bevestigt de gekozen verwijdering, ook als
de standaardkeuze ongewijzigd blijft. Voeg geen apart bevestigingsveld of
vervolgvraag toe. Verwijder niets als de gebruiker annuleert, weigert of geen
geldige keuze bevestigt.

- Bestanden die ook door andere content of code gebruikt worden, blijven
  altijd behouden; meld waar ze nog gebruikt worden.
- Externe afbeeldingen, documenten en video's worden nooit verwijderd.

## Bevestigen en verwijderen

1. Vraag de verwijderkeuze direct na de samenvatting in het hierboven
   beschreven formulier.
2. Lees het bronbestand vlak voor het verwijderen opnieuw. Als het bestand
   sinds de eerste controle is gewijzigd of niet meer bestaat, meld dat
   conflict en vraag de gebruiker hoe te handelen. Overschrijf of verwijder
   niets op basis van verouderde gegevens.
3. Verwijder uitsluitend het bevestigde Markdown-bestand uit `items`.
   Verwijder nooit andere bestanden of automatisch gegenereerde bestanden,
   waaronder `src/generated/content-index.ts`.
4. Voer `npm run content:build` uit. Meld validatiefouten expliciet met bestand
   en veld. Als generatie faalt, herstel alleen de verwijdering of meld het
   probleem; geef geen succesmelding zolang de build faalt.
5. Verwijder pas na een succesvolle build de bevestigde, niet-gedeelde
   afbeeldingen en documenten. Voer direct daarvoor de gerichte controles
   opnieuw uit; verwijder een bestand alleen als het bestaat en geen
   resterende content of code ernaar verwijst.
6. Meld bij succes de verwijderde infopagina, slug/bestandsnaam en welke
   afbeeldingen en documenten behouden of verwijderd zijn. Wijs erop dat de
   route `/info/detail/<slug>` daarna niet meer bestaat.

Maak geen admininterface, testtooling of nieuwe categorieën als onderdeel van
deze workflow.
