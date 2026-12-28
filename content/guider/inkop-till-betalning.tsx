import Link from "next/link";
import { GuideTable } from "@/components/GuideTable";
import type { Guide } from "./index";

// Written from the user manual (inkop.md, system.md#bank, ekonomi.md) — button,
// field and status names are quoted from the app. The example adds up:
// 60 × 1 100 = 66 000, moms 25 % = 16 500, brutto 82 500.
export const INKOP_TILL_BETALNING: Guide = {
  slug: "inkop-till-betalning",
  group: "Flöden",
  title: "Från inköp till betalning",
  cardTitle: "Från inköp till betalning",
  summary:
    "Inköpsförslag, inköpsorder, inleverans, leverantörsfaktura och betalfil till banken — och hur fakturan blir betald och avstämd.",
  seoTitle: "Från inköpsorder till betalfil och betald faktura",
  description:
    "Ett inköp från början till slut i gawd|ERP: inköpsorder, inleverans, leverantörsfaktura, betalfil (pain.001) till banken, debiteringsavi och bankavstämning.",
  lead:
    "Ett exempel från början till slut: ni köper 60 skivor plåt för 1 100 kr styck av Exempel Stålhandel AB, tar emot dem, godkänner fakturan på 82 500 kr och betalar den med en betalfil. Bokföringen sköter gawd|ERP under tiden.",
  checked: "2026-12-28",
  needs: [
    <>
      Leverantören upplagd, med <strong>Betalningsvillkor</strong> och <strong>Betalningssätt</strong> på fliken{" "}
      <strong>Villkor &amp; frakt</strong>: bankgiro, plusgiro, bankkonto, IBAN eller utländskt kontonummer. Utan
      betalningssätt kan leverantören inte betalas med betalfil. Har ni många leverantörer kan en administratör läsa in
      uppgifterna från en fil, se <Link href="/hjalp/inkop/#importera-betaluppgifter">Importera betaluppgifter</Link>.
    </>,
    <>
      Företagets bankgiro och IBAN i <strong>System → Företagsinformation</strong>.
    </>,
    <>
      <strong>System → Bank</strong> ifyllt av en administratör: Handelsbanken, SEB, Swedbank eller Nordea, och det
      avtals- eller kund-ID banken har gett er.
    </>,
    <>
      Ett avtal med banken om filöverföring. Saknas det går flödet att köra ändå, se{" "}
      <a href="#utan-filoverforing">Utan filöverföring</a>.
    </>,
    <>
      Kontoplan och räkenskapsår under <strong>Ekonomi &amp; lön</strong>. Utan dem går fakturan inte att godkänna,
      eftersom den bokförs samtidigt.
    </>,
  ],
  steps: [
    {
      title: "Se vad som behöver köpas",
      text: (
        <>
          Öppna <strong>Inköp → Inköpsförslag</strong>. Listan visar vad som behöver köpas och senaste dag att beställa,
          räknat på saldo, behov och det som redan är på väg in. Markera plåten och klicka <strong>Skapa ordrar</strong>:
          det blir en inköpsorder per huvudleverantör, här IO-1024, i status <strong>Utkast</strong>.
        </>
      ),
      more: (
        <p>
          Vet ni redan vad ni ska köpa går det lika bra med <strong>+ Ny inköpsorder</strong> under{" "}
          <strong>Inköp → Inköpsorder</strong>.
        </p>
      ),
    },
    {
      title: "Skicka och bekräfta inköpsordern",
      text: (
        <>
          Granska utkastet på fliken <strong>Förhandsvisning</strong> och klicka <strong>Skicka via e-post</strong>. Ordern går iväg som PDF och blir{" "}
          <strong>Skickad</strong>. När leverantörens ordererkännande har kommit klickar ni <strong>Bekräfta</strong>, och
          ordern blir <strong>Bekräftad</strong>.
        </>
      ),
      more: (
        <ul>
          <li>
            Ritningar och andra filer som är ikryssade för <strong>Inköp</strong> på artikelkortet följer med till
            leverantören. Det är de från början, så kryssa ur det leverantören inte ska ha. I mejldialogen kan ni ändra för
            just det här mejlet. Se{" "}
            <Link href="/hjalp/artiklar/#filer-som-foljer-med-pa-dokument">Filer som följer med på dokument</Link>.
          </li>
          <li>
            Stämmer inte leverantörens datum med det ni önskade, ändra det bekräftade leveransdatumet på raden. Då räknar
            planeringen med rätt dag.
          </li>
        </ul>
      ),
    },
    {
      title: "Ta emot godset",
      text: (
        <>
          När plåten kommer: öppna <strong>Inköp → Inleverans</strong>, välj IO-1024 och lagerplats, kontrollera{" "}
          <strong>Ta emot nu</strong> mot följesedeln och klicka <strong>Rapportera inleverans</strong>. Saldot ökar
          direkt, och ordern blir <strong>Stängd</strong> när allt är mottaget.
        </>
      ),
      more: (
        <p>
          Kommer bara en del skriver ni det antalet. Ordern blir <strong>Delvis mottagen</strong>, och resten väntar till
          nästa leverans.
        </p>
      ),
    },
    {
      title: "Registrera leverantörens faktura",
      text: (
        <>
          Dra fakturans PDF till <strong>Inköp → Fakturainkorg</strong>. gawd|ERP tolkar den och visar ett förslag bredvid
          originalet, med raderna från inköpsordern. Kontrollera leverantör, fakturanummer, förfallodatum, OCR och belopp,
          och klicka <strong>Skapa leverantörsfaktura</strong>. Den blir ett <strong>Utkast</strong> med originalet som
          underlag.
        </>
      ),
      more: (
        <ul>
          <li>
            Utan skanning: <strong>+ Ny leverantörsfaktura</strong> under <strong>Inköp → Leverantörsfakturor</strong>, och{" "}
            <strong>Hämta underlag från inköpsorder</strong> med <strong>Mottaget antal</strong>.
          </li>
          <li>
            Raderna är kopplade till inköpsordern, så fakturakortet visar om priset eller antalet avviker från det ni
            beställde och tog emot.
          </li>
        </ul>
      ),
    },
    {
      title: "Godkänn fakturan",
      text: (
        <>
          Klicka <strong>Godkänn</strong> på fakturakortet. Fakturan låses, bokförs och hamnar under fliken{" "}
          <strong>Att betala</strong>.
        </>
      ),
      more: (
        <p>
          Verifikatet dateras med fakturadatumet. Är den perioden låst säger gawd|ERP till, och fakturan står kvar som
          utkast.
        </p>
      ),
    },
    {
      title: "Skapa betalfilen",
      text: (
        <>
          Under <strong>Inköp → Leverantörsfakturor</strong>, fliken <strong>Att betala</strong>: kryssa i fakturorna som ska
          betalas och klicka <strong>Skapa betalfil</strong>. De samlas i en omgång, här BO-7, med fakturans öppna belopp och
          förfallodagen som betalningsdag.
        </>
      ),
      more: (
        <ul>
          <li>
            I utkastet kan ni ändra belopp och betalningsdag, ta bort poster och välja <strong>Lägg till fakturor</strong>.
          </li>
          <li>
            Saknas något som banken kräver står det i rött vid posten, och <strong>Exportera betalfil</strong> är avstängd
            tills det är rättat.
          </li>
          <li>Ingenting bokförs än, eftersom banken fortfarande kan avvisa betalningen.</li>
        </ul>
      ),
    },
    {
      title: "Exportera filen och ladda upp den i internetbanken",
      text: (
        <>
          Klicka <strong>Exportera betalfil</strong>. Filen kontrolleras mot bankens regler, arkiveras och laddas ner. Ladda
          upp den i internetbankens filöverföring och attestera betalningarna där. Fakturan står nu som{" "}
          <strong>Skickad till banken</strong>, under fliken <strong>Väntar på banken</strong>.
        </>
      ),
      more: (
        <p>
          Prova den allra första filen i bankens testverktyg innan ni betalar på riktigt, till exempel Swedbank Validex eller
          SEB Test Bench. Gör likadant före den första utlandsbetalningen.
        </p>
      ),
    },
    {
      title: "Läs in bankens debiteringsavi",
      text: (
        <>
          När banken har dragit pengarna lämnar den en debiteringsavi (camt.054). Hämta den i internetbanken och välj{" "}
          <strong>Läs in bankfil</strong> under <strong>Inköp → Bankfiler</strong>. Poster med exakt betalfilens belopp blir{" "}
          <strong>Matchad</strong> och bokförs direkt, och fakturan blir <strong>Betald</strong>.
        </>
      ),
      more: (
        <p>
          När alla poster är klara blir betalfilen <strong>Bekräftad</strong>. Får ni ingen avi klickar ni i stället{" "}
          <strong>Bekräfta utförd</strong> på betalfilen och kryssar i det banken har betalat.
        </p>
      ),
    },
    {
      title: "Stäm av banken",
      text: (
        <>
          Importera kontoutdraget under <strong>Ekonomi &amp; lön → Bankavstämning</strong>. Betalningen matchas mot
          verifikatet, och det som bara finns på kontoutdraget, till exempel bankens avgift, bokför ni därifrån. Avsluta med{" "}
          <strong>Markera som avstämd</strong>.
        </>
      ),
    },
  ],
  sections: [
    {
      id: "filerna",
      title: "Filerna mellan er och banken",
      body: (
        <>
          <p>
            Det är tre olika filer, och de går åt olika håll. Ni flyttar dem själva mellan gawd|ERP och internetbanken;
            gawd|ERP loggar aldrig in i banken.
          </p>
          <GuideTable
            label="Filerna mellan gawd|ERP och banken"
            head={["Fil", "Riktning", "Var", "Vad den gör"]}
            rows={[
              ["Betalfil (pain.001)", "Till banken", "Leverantörsfakturor → Skapa betalfil", "Ber banken betala"],
              ["Debiteringsavi (camt.054)", "Från banken", "Inköp → Bankfiler", "Bekräftar och bokför betalningarna"],
              [
                "Kontoutdrag (camt.053 eller CSV)",
                "Från banken",
                "Ekonomi & lön → Bankavstämning",
                "Stämmer av bankkontot mot bokföringen",
              ],
            ]}
          />
          <p>Bankerna drar inrikes betalningar från olika konton, så rätt uppgift måste finnas i Företagsinformation:</p>
          <GuideTable
            label="Kontot som inrikes betalningar dras från"
            head={["Bank", "Inrikes betalningar dras från"]}
            rows={[
              ["Swedbank", "Bankgiro"],
              ["Handelsbanken", "IBAN"],
              ["SEB", "IBAN eller bankgiro"],
              ["Nordea", "IBAN eller plusgiro"],
            ]}
          />
          <p>
            Betalningar utomlands dras från företagets IBAN hos alla fyra. Kraven på mottagaren står under{" "}
            <Link href="/hjalp/inkop/#utlandsbetalningar">Utlandsbetalningar</Link>.
          </p>
        </>
      ),
    },
    {
      id: "utan-filoverforing",
      title: "Utan filöverföring",
      body: (
        <p>
          Har ni inget avtal om filer betalar ni som vanligt i internetbanken. Kryssa sedan i fakturan under{" "}
          <strong>Att betala</strong> och klicka <strong>Registrera betalning…</strong>. Fakturan blir{" "}
          <strong>Betald</strong> och betalningen bokförs på samma sätt. Bankavstämningen kan läsa den CSV-fil som
          internetbanken exporterar.
        </p>
      ),
    },
    {
      id: "bokforingen",
      title: "Det här bokförs",
      body: (
        <>
          <p>Med standardkontona och svensk moms blir det två verifikat. Inköpsordern och betalfilen bokför ingenting.</p>
          <GuideTable
            label="Verifikaten i exemplet"
            head={["När", "Serie", "Debet", "Kredit"]}
            rows={[
              ["Fakturan godkänns", "L", "4010: 66 000 kr, 2640: 16 500 kr", "2440: 82 500 kr"],
              ["Betalningen bekräftas", "U", "2440: 82 500 kr", "1930: 82 500 kr"],
            ]}
          />
          <p>
            Kontona ändras under <Link href="/hjalp/ekonomi/#konteringsregler">Konteringsregler</Link>, även per varugrupp.
          </p>
        </>
      ),
    },
    {
      id: "nar-nagot-gar-fel",
      title: "När något går fel",
      body: (
        <ul>
          <li>
            <strong>Banken avvisar hela filen.</strong> Välj <strong>Makulera omgång</strong>, rätta felet och skapa en ny
            betalfil. Fakturorna blir lediga igen.
          </li>
          <li>
            <strong>En enskild betalning gick inte iväg.</strong> Klicka <strong>Markera som avvisad</strong> på posten.
            Fakturan kan läggas i nästa betalfil.
          </li>
          <li>
            <strong>Pengarna kom tillbaka,</strong> till exempel för att kontonumret var fel. Posten visas som{" "}
            <strong>Retur</strong> i nästa bankfil. <strong>Bokför valda</strong> makulerar utbetalningen, och fakturan blir
            öppen igen.
          </li>
          <li>
            <strong>Beloppet avviker.</strong> Posten bokförs inte av sig själv. Kontrollera i internetbanken och bekräfta
            för hand.
          </li>
          <li>
            <strong>En kreditfaktura</strong> kan inte läggas i en betalfil. Kvitta den mot en annan faktura från samma
            leverantör med <strong>Registrera betalning…</strong>.
          </li>
        </ul>
      ),
    },
    {
      id: "kontrollera",
      title: "Kontrollera",
      body: (
        <ul>
          <li>
            Inköpsordern är <strong>Stängd</strong>, och plåten syns i saldot.
          </li>
          <li>
            Fakturan är <strong>Betald</strong> och finns inte kvar under <strong>Inköp → Öppna poster</strong>.
          </li>
          <li>
            Betalfilen är <strong>Bekräftad</strong>, och fliken <strong>Väntar på banken</strong> är tom.
          </li>
          <li>
            Bankavstämningen visar <strong>Skillnaden är förklarad</strong>, eller ingen skillnad alls.
          </li>
        </ul>
      ),
    },
  ],
  sources: [
    { label: "Inköpsorder", href: "/hjalp/inkop/#inkopsorder" },
    { label: "Inleverans", href: "/hjalp/inkop/#inleverans" },
    { label: "Fakturainkorg", href: "/hjalp/inkop/#fakturainkorg" },
    { label: "Leverantörsfakturor", href: "/hjalp/inkop/#leverantorsfakturor" },
    { label: "Betalfiler", href: "/hjalp/inkop/#betalfiler" },
    { label: "Bankens inställningar", href: "/hjalp/system/#bank" },
    { label: "Bankavstämning", href: "/hjalp/ekonomi/#bankavstamning" },
  ],
};
