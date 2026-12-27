// Search titles and meta descriptions for the manual chapters. The chapter list
// itself is synced from the app, whose short descriptions suit the in-app help
// but are too thin for a search result — so the site keeps its own here.
export const MANUAL_META: Record<string, { title: string; description: string }> = {
  "komma-igang": {
    title: "Komma igång: inloggning och navigering",
    description:
      "Så loggar du in i gawd|ERP och hittar i menyerna, översikten och listorna: sökning, filter och bläddring, artikelväljaren och de vanliga knapparna.",
  },
  artiklar: {
    title: "Artiklar, artikelstruktur och import",
    description:
      "Artikelregistret och artikelkortet, artikelöversikten, artikelgrupper och import av artiklar, alternativa enheter, strukturer och operationer från Excel.",
  },
  grunddata: {
    title: "Grunddata: villkor, speditörer, enheter",
    description:
      "Leveransvillkor, betalningsvillkor, speditörer, enheter och kollityper i gawd|ERP – och hur de används på order, fakturor och frakt.",
  },
  importera: {
    title: "Importera och exportera från Excel",
    description:
      "Läs in artiklar, kunder, leverantörer, priser och lagersaldon från Excel eller CSV i gawd|ERP. Se vad som ändras innan det sparas, och följ upp i loggen.",
  },
  importmallar: {
    title: "Importmallar i Excel",
    description:
      "Excelmallar för alla importer i gawd|ERP – artiklar, struktur, operationer, kunder, leverantörer, priser och resurser – med förklaring och exempel per kolumn.",
  },
  tillagg: {
    title: "Tillägg: webhooks, sidor och flikar",
    description:
      "Så installeras och hanteras tillägg i gawd|ERP – API-nyckel, rättigheter, signerade webhooks, egna sidor och flikar – och hur man bygger ett eget tillägg.",
  },
  kvalitet: {
    title: "Kvalitet: avvikelser och mätinstrument",
    description:
      "Reklamationer, leverantörsavvikelser och interna avvikelser i gawd|ERP, och mätinstrument med kalibrering, intyg och vem som har instrumentet.",
  },
  aviseringar: {
    title: "Aviseringar: det som behöver åtgärdas",
    description:
      "Försenade ordrar, negativa saldon, förfallna fakturor och misslyckade utskick samlade på ett ställe i gawd|ERP, plus den dagliga sammanställningen via e-post.",
  },
  "personal-tid": {
    title: "Personal, scheman och tidrapporter",
    description:
      "Personalregistret, arbetsscheman per anställd, ATF (arbetstidsförkortning) och tidrapporter – underlaget för stämpling, efterkalkyl och lön.",
  },
  inkop: {
    title: "Inköp: order, inleverans och fakturor",
    description:
      "Leverantörer, prisförfrågningar, inköpsorder och inleverans, fakturaunderlag och leverantörsfakturor, reskontra och betalfiler – med import från Excel.",
  },
  forsaljning: {
    title: "Försäljning: order, leverans och faktura",
    description:
      "Kunder och prislistor, offert och kundorder, leveranstidskontroll, utleverans och frakt, fakturor och samlingsfakturering, kundreskontra och bankfiler.",
  },
  tillverkning: {
    title: "Tillverkningsorder och planering",
    description:
      "Resurser och produktionsgrupper, tillverkningsorder, tillverkningsförslag, beläggning och planering per dag, pågående arbete och tidrapporter.",
  },
  mobilen: {
    title: "Mobilen: gawd på telefon och surfplatta",
    description:
      "gawds mobildel på telefon och surfplatta: inleverans, utleverans, inköps- och kundorder, artikel och saldo, flytt, rapportering och stämpling av arbeten.",
  },
  terminal: {
    title: "Stämpelterminalen i verkstaden",
    description:
      "Så stämplar personalen i gawd|ERP:s stämpelterminal: identifiera sig, stämpla närvaro (kom/gå), stämpla på tillverkningsorder och ta ut ATF.",
  },
  lon: {
    title: "Lön: attestering och PAXml-export",
    description:
      "Lönekoder, frånvaro, övertid och attestering av tid i gawd|ERP, och hur löneunderlaget exporteras som en PAXml-fil till lönesystemet.",
  },
  lager: {
    title: "Lager: saldon, inventering, värdering",
    description:
      "Hur saldot fungerar, transaktionsloggen, lagerplatser och lagerflytt, inventering, justeringar och lagervärdering – varje saldo går att spåra bakåt.",
  },
  ekonomi: {
    title: "Bokföring: verifikat, moms och bokslut",
    description:
      "Kontoplan, räkenskapsår, verifikat och huvudbok, balans- och resultaträkning, momsrapport, SIE-filer, anläggningsregister, årsbokslut och automatkontering.",
  },
  rapporter: {
    title: "Rapporter och statistik",
    description:
      "Leveransprecision, försäljnings- och inköpsstatistik, kassation, kalkylutfall, marginal och lagervärde – och hur rapporterna exporteras till Excel (CSV).",
  },
  system: {
    title: "Användare, behörigheter och inställningar",
    description:
      "Användare och behörighetsgrupper, företagsinformation, nummerserier, bank, e-post, integrationer, exempeldata, säkerhetskopiering och händelseloggen.",
  },
  "drift-utveckling": {
    title: "Drift och utveckling: backup och tester",
    description:
      "Installera och uppdatera gawd|ERP, säkerhetskopiera på servern och utanför den, läs in en kopia igen och flytta till en ny server – för den som sköter driften.",
  },
};
