---
name: delete-link
description: Begeleid het verwijderen van een bestaande link uit Alpacamundo. Gebruik bij een link verwijderen of deleten, inclusief de keuze om de gekoppelde afbeelding te verwijderen.
---

# Een bestaande link verwijderen

Begeleid de gebruiker in het Nederlands. De beheerde bron is
`src/app/shared/seeding/links/items/*.md`; afbeeldingen staan in
`src/app/shared/seeding/links/images`.
`links.mock.json` is uitsluitend een historische controle en mag niet worden
bijgewerkt of als bron voor categorieën of IDs worden gebruikt.
Wijzig `src/generated/content-index.ts` nooit handmatig.

## Link bepalen

1. Lees de huidige entries en beschikbare afbeeldingen. Gebruik dezelfde
   gevalideerde data als de build:

   ```powershell
   npm run content:images
   node --input-type=module -e "import { loadContent } from './scripts/content-loader.mjs'; import { collections } from './scripts/build-content.mjs'; const store = await loadContent(collections); const links = [...store.links.values()]; console.log(links.map(({ id, title, url, imageName }) => ({ id, title, url, imageName })));"
   ```

   Bij ongeldige bestaande entries: meld het bestand en de fout en los die
   eerst met de gebruiker op. Gebruik geen oude gegenereerde data.
2. Laat de gebruiker de link identificeren met titel, URL of slug. Zoek exact
   in de actuele data. Bij meerdere overeenkomsten bied je ze als keuze aan.
   Bij geen overeenkomst meld je dat en vraag je om nadere gegevens.
   Verwijder nooit een andere link op goed geluk.
3. Lees het gekozen Markdown-bronbestand zelf en toon een samenvatting met
   titel, URL, categorie, afbeelding en bestandsnaam. Toon de gekoppelde
   afbeelding visueel als preview, niet alleen als bestandsnaam of link.

## Afbeelding bepalen

Toon direct na de samenvatting één `ask_user`-formulier met één keuzeveld:

- `Link en afbeelding verwijderen` (standaard geselecteerd)
- `Alleen link verwijderen`

Acceptatie van het formulier bevestigt de gekozen verwijdering, ook als de
standaardkeuze ongewijzigd blijft. Voeg geen apart bevestigingsveld of
vervolgvraag toe. Voer vóór het formulier
`npm run content:images -- --image "links/images/<imageName>"` uit en gebruik de
gerapporteerde verwijzingen om de afbeeldingkeuze uit te leggen. Als andere
link-ID's dezelfde afbeelding gebruiken, bied dan uitsluitend linkverwijdering
aan en meld dat de gedeelde afbeelding behouden blijft. Verwijder niets als
de gebruiker annuleert, weigert of geen geldige keuze bevestigt. Controleer
of dezelfde `imageName` door andere bestaande links wordt gebruikt:

- Als andere links dezelfde afbeelding gebruiken, behoud hem en meld welke
  andere link(s) hem nog gebruiken.
- Verwijder hem niet als hij door een andere link wordt gedeeld.
- Verwijder hem pas nadat de Markdown-entry succesvol is verwijderd en
  `npm run content:build` slaagt.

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
5. Verwijder pas na een succesvolle build de bevestigde afbeelding. Voer
   direct daarvoor `npm run content:images -- --image "links/images/<imageName>"` opnieuw
   uit; verwijder haar alleen als het bestand bestaat en geen resterende link
   ernaar verwijst. Als de controle nog verwijzingen toont, behoud de
   afbeelding en meld welke links haar nog gebruiken.
6. Meld bij succes de verwijderde link, slug/bestandsnaam en of de afbeelding
   behouden of verwijderd is.

Maak geen admininterface, testtooling of nieuwe categorieën als onderdeel van
deze workflow.
