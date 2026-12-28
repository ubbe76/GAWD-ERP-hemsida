import Link from "next/link";
import { GuideTable } from "@/components/GuideTable";
import type { Guide } from "./index";

// Written from the user manual (forsaljning.md, ekonomi.md) — button, field
// and status names are quoted from the app. The example adds up:
// 4 × 2 500 = 10 000, moms 25 % = 2 500, brutto 12 500.
export const OFFERT_TILL_INBETALNING: Guide = {
  slug: "offert-till-inbetalning",
  group: "Flöden",
  title: "Från offert till inbetalning",
  cardTitle: "Från offert till inbetalning",
  summary:
    "Offert, kundorder, utleverans, faktura och bankens inbetalningsfil — och vad ni gör när kunden inte betalar.",
  seoTitle: "Från offert till faktura och inbetalning",
  description:
    "En försäljning från början till slut i gawd|ERP: offert, kundorder, utleverans, faktura med OCR-nummer, inläsning av bankens inbetalningar och påminnelse.",
  lead:
    "Ett exempel från början till slut: Storkök Norr vill ha 4 diskbänkar för 2 500 kr styck. Ni offererar, levererar, fakturerar 12 500 kr med moms och läser in betalningen från banken.",
  checked: "2026-12-28",
  needs: [
    <>
      Kunden upplagd, med fakturaadress, <strong>Betalningsvillkor</strong> och e-postadress.
    </>,
    <>
      Företagets bankgiro, plusgiro eller IBAN i <strong>System → Företagsinformation</strong>. Uppgifterna skrivs ut på
      fakturan.
    </>,
    <>
      E-post (SMTP) inställd under <strong>System → Inställningar</strong>, om offerten, orderbekräftelsen och fakturan ska
      mejlas härifrån. Annars skickar ni dem från Outlook eller Apple Mail med <strong>Öppna i e-postprogram</strong>.
    </>,
    <>
      Kontoplan och räkenskapsår under <strong>Ekonomi &amp; lön</strong>, eftersom fakturan bokförs när den utfärdas.
    </>,
    "Ett avtal med banken om filöverföring, om inbetalningarna ska läsas in från fil. Annars registrerar ni dem för hand.",
  ],
  steps: [
    {
      title: "Skapa och skicka offerten",
      text: (
        <>
          Klicka <strong>+ Ny offert</strong> under <strong>Försäljning → Offerter</strong>, välj kunden och lägg in raderna.
          Rutan <strong>Leveranstid</strong> visar hur tidigt ni kan leverera, eller om kundens datum håller. Se
          efter på fliken <strong>Förhandsvisning</strong> hur offerten ser ut och skicka den som PDF med{" "}
          <strong>Skicka offert</strong>. Här får den numret OF-1001.
        </>
      ),
      more: (
        <ul>
          <li>
            Ska kunden få en ritning kryssar ni i <strong>Försäljning</strong> på filen, under <strong>Filer</strong> på
            artikelkortet. Då följer den med både offerten och orderbekräftelsen. Från början får kunden inga filer.
          </li>
          <li>
            Offerten gäller i 30 dagar om ni inte ändrar <strong>Giltig t.o.m.</strong> Tackar kunden nej väljer ni{" "}
            <strong>Förlorad…</strong> och en orsak, så räknas den med i offertuppföljningen.
          </li>
        </ul>
      ),
    },
    {
      title: "Gör offerten till en kundorder",
      text: (
        <>
          När kunden beställer klickar ni <strong>Skapa kundorder</strong> på offerten. Rader och priser kopieras till en ny
          kundorder, KO-5012, i status <strong>Bekräftad</strong>. Skicka den till kunden med{" "}
          <strong>Skicka orderbekräftelse…</strong>.
        </>
      ),
      more: (
        <p>
          Offerten finns kvar. Beställer kunden samma sak igen skapar ni en ny kundorder från den. Kommer beställningen utan
          offert börjar ni med <strong>+ Ny kundorder</strong>.
        </p>
      ),
    },
    {
      title: "Se till att varorna finns",
      text: (
        <>
          <strong>Leveransläge</strong> på kundorderkortet visar om raderna är täckta av lager eller av en order som blir klar i
          tid. Saknas något skapar <strong>Order på det som saknas…</strong> tillverkningsordrarna och inköpen. Den delen har en
          egen guide: <Link href="/guider/kundorder-genom-verkstaden/">Kundordern genom verkstaden</Link>.
        </>
      ),
    },
    {
      title: "Leverera",
      text: (
        <>
          Öppna <strong>Försäljning → Utleverans</strong> och välj KO-5012. <strong>Plocklista (PDF)</strong> visar var varorna
          ligger. Kontrollera <strong>Leverera nu</strong> och klicka <strong>Rapportera utleverans</strong>. Saldot minskar,
          följesedeln skapas och ordern blir <strong>Levererad</strong>.
        </>
      ),
      more: (
        <p>
          Levererar ni bara en del står ordern kvar i sin status, och resten levereras senare med en ny följesedel. Det
          levererade går att fakturera direkt.
        </p>
      ),
    },
    {
      title: "Fakturera",
      text: (
        <>
          Klicka <strong>Fakturera</strong> på ordern, kontrollera raderna och välj <strong>Skapa faktura</strong>. Det blir ett{" "}
          <strong>Utkast</strong>. Med <strong>Utfärda</strong> får fakturan sitt nummer, OCR-nummer och förfallodatum. Den
          låses och bokförs samtidigt.
        </>
      ),
      more: (
        <ul>
          <li>
            Ett fel som upptäcks efter <strong>Utfärda</strong> rättas med en kreditfaktura.
          </li>
          <li>
            Vill kunden ha en faktura för flera ordrar kryssar ni i <strong>Samlingsfaktura</strong> på kundkortet. Levererade
            ordrar får då också knappen <strong>Samlingsfakturera</strong>, som öppnar{" "}
            <Link href="/hjalp/forsaljning/#samlingsfakturering">Samlingsfakturering</Link>. Med <strong>Fakturera</strong> kan
            ni fortfarande göra en egen faktura för en order, och den räknas bort från samlingsfakturan.
          </li>
        </ul>
      ),
    },
    {
      title: "Skicka fakturan",
      text: (
        <>
          Mejla den som PDF med <strong>Skicka faktura</strong>, eller skicka den som{" "}
          <Link href="/hjalp/forsaljning/#e-faktura-peppol">e-faktura via Peppol</Link> om kunden tar emot det. PDF:en
          arkiveras, så en utskrift om ett år ser likadan ut.
        </>
      ),
    },
    {
      title: "Läs in inbetalningarna",
      text: (
        <>
          Hämta bankens kreditavi (camt.054) i internetbanken och välj <strong>Läs in bankfil</strong> under{" "}
          <strong>Försäljning → Bankfiler</strong>. Har kunden angett OCR-numret är betalningen <strong>Matchad</strong> och
          redan ikryssad. Klicka <strong>Bokför valda</strong>, och fakturan blir <strong>Betald</strong>.
        </>
      ),
      more: (
        <ul>
          <li>
            Saknas OCR-numret kan posten stå som <strong>Förslag</strong>, utifrån belopp och namn. Kontrollera den och kryssa
            i den själv.
          </li>
          <li>
            Utan fil: <strong>+ Registrera betalning</strong> under <strong>Försäljning → Betalningar</strong>.
          </li>
        </ul>
      ),
    },
    {
      title: "Stäm av banken",
      text: (
        <>
          Importera kontoutdraget under <strong>Ekonomi &amp; lön → Bankavstämning</strong>. Inbetalningen matchas mot sitt
          verifikat, och när allt stämmer klickar ni <strong>Markera som avstämd</strong>.
        </>
      ),
    },
  ],
  sections: [
    {
      id: "utan-kundorder",
      title: "Sälja utan kundorder",
      body: (
        <>
          <p>
            Hämtar kunden en vara direkt behövs ingen order. Klicka <strong>+ Ny faktura</strong> under{" "}
            <strong>Försäljning → Fakturor</strong>, välj kunden och <strong>Lägg till fri rad</strong>, välj artikeln och skriv
            antal och pris. Kryssa i <strong>Dra från lagret</strong>, så minskar saldot när ni klickar{" "}
            <strong>Utfärda</strong>.
          </p>
          <ul>
            <li>Bocken är av från början. Utan den ändrar fakturan inte lagret.</li>
            <li>Räcker inte saldot säger gawd|ERP till innan fakturan utfärdas.</li>
            <li>
              Kommer varorna tillbaka gör ni en kreditfaktura och kryssar i <strong>Lägg tillbaka i lagret</strong>.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "nar-kunden-inte-betalar",
      title: "När kunden inte betalar",
      body: (
        <ul>
          <li>
            <strong>Försäljning → Öppna poster</strong> med <strong>Endast förfallna</strong> visar vilka fakturor som är
            försenade.
          </li>
          <li>
            <strong>Skicka påminnelse</strong> på fakturakortet mejlar en påminnelse, med eller utan påminnelseavgift. Avgiften
            kan bara tas ut en gång per faktura.
          </li>
          <li>
            Dröjsmålsränta faktureras i <Link href="/hjalp/forsaljning/#rantefakturering">Räntefakturering</Link>.
          </li>
          <li>
            Betalar kunden bara en del blir det en <strong>Delbetalning</strong>, och resten ligger kvar som öppen post. En
            öresskillnad inom betalningstoleransen skrivs av automatiskt.
          </li>
        </ul>
      ),
    },
    {
      id: "bokforingen",
      title: "Det här bokförs",
      body: (
        <>
          <p>
            Med standardkontona och 25 % moms blir det två verifikat. Offerten, kundordern och utleveransen bokför ingenting.
          </p>
          <GuideTable
            label="Verifikaten i exemplet"
            head={["När", "Serie", "Debet", "Kredit"]}
            rows={[
              ["Fakturan utfärdas", "F", "1510: 12 500 kr", "3001: 10 000 kr, 2610: 2 500 kr"],
              ["Betalningen bokförs", "K", "1930: 12 500 kr", "1510: 12 500 kr"],
            ]}
          />
          <p>
            Vid försäljning till andra länder styr momskoden både momsen och intäktskontot, se{" "}
            <Link href="/hjalp/forsaljning/#momsbehandling">Momsbehandling</Link>.
          </p>
        </>
      ),
    },
    {
      id: "kontrollera",
      title: "Kontrollera",
      body: (
        <ul>
          <li>
            Kundordern är <strong>Fakturerad</strong>. Det blir den av sig själv när alla rader är fakturerade.
          </li>
          <li>
            Fakturan är <strong>Betald</strong> och finns inte kvar under <strong>Försäljning → Öppna poster</strong>.
          </li>
          <li>Bankfilen har inga poster kvar att bokföra.</li>
        </ul>
      ),
    },
  ],
  sources: [
    { label: "Offerter", href: "/hjalp/forsaljning/#offerter" },
    { label: "Kundorder", href: "/hjalp/forsaljning/#kundorder" },
    { label: "Utleverans", href: "/hjalp/forsaljning/#utleverans" },
    { label: "Fakturor", href: "/hjalp/forsaljning/#fakturor" },
    { label: "Dra från lagret", href: "/hjalp/forsaljning/#dra-fran-lagret" },
    { label: "Bankfiler (inbetalningar)", href: "/hjalp/forsaljning/#bankfiler-inbetalningar" },
    { label: "Kundreskontra", href: "/hjalp/forsaljning/#kundreskontra" },
    { label: "Bankavstämning", href: "/hjalp/ekonomi/#bankavstamning" },
  ],
};
