// Alt text per screenshot key (see lib/screenshots.ts for the file naming).
export const SCREENSHOTS = {
  dashboard:
    "Översikten i gawd|ERP: öppna inköps-, tillverknings- och försäljningsordrar, sådant att bevaka, pågående tillverkning och senaste lagerhändelser.",
  article:
    "Artikelkortets flik Beredning: artikelträdet till vänster med tillverkade artiklar i fetstil och köpta i grått, och till höger saldo, ritning och förkalkyl, operationerna med summa och materialet med den operation det går till.",
  "article-overview":
    "Artikelöversikten: lagersaldo, beställningspunkt och huvudleverantör, och därunder alla behov och allt inkommande i datumordning med löpande disponibelt.",
  "manufacturing-orders":
    "Tillverkningsordrarna: den smala listan med artikel, antal, färdigdatum och status till vänster och till höger en pågående tillverkningsorder där varje grupp står i en egen ram: materialet har grön kant eftersom allt är förbrukat, och en rad med genvägar visar att en av fyra operationer är klar.",
  belaggning:
    "Beläggningen per resurs och vecka: planerade timmar mot tillgänglig tid, där svetsningen är överbelagd vecka 49 och markeras röd.",
  "dagplan-mote":
    "Dagplanen i mötesläge för skärmen på väggen: dagens arbeten per resurs i körordning med antal och tid kvar, färdigdatum, status och material, och vilka som är på plats vid varje resurs.",
  "pagaende-arbete":
    "Pågående arbete: vilka anställda som är instämplade på vilken tillverkningsorder och operation, och vem som är på plats utan arbete.",
  tillverkningsforslag:
    "Tillverkningsförslag: saldo, behov, inkommande och nettobehov per tillverkad artikel, med förslag på tillverkningsordrar och senaste dag att starta.",
  inkopsforslag:
    "Inköpsförslag: saldo, behov, inkommande och nettobehov per köpt artikel, med förslag på inköp från huvudleverantören och senaste dag att beställa.",
  "lager-transaktioner":
    "Lagrets transaktionslogg: varje rörelse med datum, artikel, lagerplats, typ, mängd och källa, till exempel kundleverans eller materialförbrukning.",
  "lager-saldon": "Saldon per artikel, lager och lagerplats.",
  kundorder:
    "Ett kundorderkort bredvid den smala listan över kundordrar: orderns status, orderbekräftelse och leveransläge, vad som saknar order, och under det kund, kundens ordernummer, leveransdatum och villkor.",
  forhandsvisning:
    "Fliken Förhandsvisning på kundorder KO-5008: orderbekräftelsen som PDF med kund, leveransdatum, rader, rabatt, moms och summa, visad på kortet innan den skickas.",
  "delad-vy":
    "Delad vy: kundorder KO-5008 till vänster med orderrader, pris och belopp, och till höger en av orderns tillverkningsordrar med antal, färdigdatum och material.",
  "las-in-ritning":
    "Läs in struktur från ritning: ritningens stycklista som en lista med kryssrutor, där varje rad har ett märke som visar om artikeln redan finns i strukturen, finns i registret eller är en ny artikel, och antal och enhet går att ändra innan raderna läggs till.",
  faktura:
    "En betald kundfaktura bredvid den smala listan över fakturor: OCR-nummer, fakturarader, moms och den registrerade betalningen med sitt verifikat.",
  inkopsordrar:
    "Listan över inköpsordrar med leverantör, status som Utkast, Bekräftad, Mottagen eller Delvis mottagen och leveransdatum.",
  kalkyl:
    "Artikelkortets flik Kalkyl: sparade förkalkyler och efterkalkyler med material, lön, självkostnad, styckpris och försäljningspris.",
  kalkylspecifikation:
    "Kalkylspecifikationen för en förkalkyl på 10 st: material, lön, tillverkningskostnad, självkostnad, generellt påslag från varugruppen och försäljningspris, och under det artikelns nuvarande priser jämförda med kalkylens i kronor och procent.",
  importera:
    "Importera och exportera, steget Kontrollera: tre filer med artiklar, inköpspriser och kunder, där varje fil visar hur många som är nya och vad som ändras med värdet före och efter. Under filerna knappen Importera 3 filer och texten Inget är sparat än.",
  marginal: "Marginalrapporten: nettoomsättning, självkostnad, täckningsbidrag och täckningsgrad per månad.",
  terminal: "Stämpelterminalen: en sifferknappsats för anställningsnumret och en rad som visar vilka som är närvarande.",
  operationsval:
    "Stämpelterminalens Välj operationer: en rad per operation med tillverkningsorder, artikel, resurs, antal kvar, om den är redo, färdigdatum och material. En operation är vald och knappen Starta valda är aktiv.",
  momsrapport:
    "Momsrapporten för tredje kvartalet med momsdeklarationens rutor, här momspliktig försäljning och utgående moms.",
  verifikat: "Verifikatlistan med automatiskt bokförda kundfakturor, betalningar och leverantörsfakturor i sina serier.",
  kundreskontra: "Kundreskontrans öppna poster med faktura, kund, förfallodatum och öppet belopp.",
  offertuppfoljning:
    "Offertuppföljningen: antal och värde för vunna, förlorade och öppna offerter, hit rate i antal och värde, och samma siffror per kund.",
  fakturagranskning:
    "En leverantörsfaktura i fakturainkorgen: originalet till vänster och de tolkade uppgifterna till höger, matchade mot leverantören och en delvis mottagen inköpsorder.",
  reklamation: "En kundreklamation under utredning med rubrik, orsak, ansvarig, sista åtgärdsdatum och kund.",
  matinstrument:
    "Registret över mätinstrument: benämning, typ, innehavare, var instrumentet förvaras, tillåten avvikelse, senaste kalibrering med uppmätt avvikelse, nästa kalibrering och status, som Kalibrerad, Kalibreras snart, Förfallen, Underkänd och Spärrad.",
  veckoschema:
    "Ett veckoschema med 40 timmars ordinarie arbetstid och 60 minuter ATF per vecka: fredagen blir den korta dagen, och en vecka med helgdag på fredag får den korta dagen på torsdagen.",
  attestering:
    "Attesteringen för oktober: schema, arbetad tid, frånvaro och övertid per anställd, avvikelser och vilka som är attesterade.",
  arbetskort:
    "Arbetskortet, en utskriven tillverkningsorder med operationer, instruktioner, packning och material att signera.",
  flikar:
    "Flikar per funktion: Tillverkningsordrar, Artikelregister, Fakturor och Kundorder öppna samtidigt i flikraden, med kundorder KO-5008 framme bredvid listan.",
  sok: "Sök eller gå till (Ctrl+K): sökningen arbetsbord hittar offerter, tillverkningsordrar och artiklar.",
  kolumner:
    "Kolumnvalet i kundorderlistan: kolumner som visas eller döljs och flyttas upp och ned, och bredden dras i rubriken.",
  pallkort:
    "Ett pallkort till kund med artikelnummer, antal, kolli, kund och ordernummer, och streckkoder för artikel och order.",
  // The theme gallery (content/theme-gallery.ts): the same order in every built-in theme.
  "ljust-tema": "En tillverkningsorder i färgtemat Ljust.",
  "fjord-tema": "En tillverkningsorder i färgtemat Fjord.",
  "sand-tema": "En tillverkningsorder i färgtemat Sand.",
  "honung-tema": "En tillverkningsorder i färgtemat Honung.",
  "hog-kontrast-tema": "En tillverkningsorder i färgtemat Hög kontrast.",
  "morkt-tema": "En tillverkningsorder i färgtemat Mörkt.",
  "midnatt-tema": "En tillverkningsorder i färgtemat Midnatt.",
  "nord-tema": "En tillverkningsorder i färgtemat Nord.",
  "valnot-tema": "En tillverkningsorder i färgtemat Valnöt.",
  "te-tema": "En tillverkningsorder i färgtemat Te.",
  "dracula-tema": "En tillverkningsorder i färgtemat Dracula.",
} as const;

export type ScreenshotKey = keyof typeof SCREENSHOTS;
