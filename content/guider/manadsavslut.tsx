import Link from "next/link";
import { GuideTable } from "@/components/GuideTable";
import type { Guide } from "./index";

// Written from the user manual (ekonomi.md, forsaljning.md, inkop.md) — button,
// field and status names are quoted from the app. The VAT example adds up:
// 48 300,60 → 48 301 and 21 140,20 → 21 140, ruta 49 = 27 161, and
// 48 300,60 + 0,60 (3740) = 21 140,20 + 27 161,00.
export const MANADSAVSLUT: Guide = {
  slug: "manadsavslut",
  group: "Flöden",
  title: "Månadsavslut",
  cardTitle: "Månadsavslut",
  summary:
    "De sista fakturorna, bankavstämning, löner, avskrivningar, momsrapport och låst period — i den ordning som fungerar.",
  seoTitle: "Månadsavslut: bankavstämning, moms och låst period",
  description:
    "Ett månadsavslut från början till slut i gawd|ERP: de sista fakturorna, bankavstämning, avskrivningar, momsrapport med fil till Skatteverket och låst period.",
  lead:
    "Ett exempel från början till slut: november ska stängas. Ni får med de sista fakturorna, stämmer av banken, bokför avskrivningarna, deklarerar 27 161 kr i moms och låser månaden.",
  checked: "2026-12-22",
  needs: [
    <>
      Rättigheten <strong>Ekonomi</strong> i er behörighetsgrupp.
    </>,
    <>
      Kontoplan och räkenskapsår under <strong>Ekonomi &amp; lön</strong>. Året får en period per månad av sig själv.
    </>,
    <>
      Bankkontot upplagt under <strong>Ekonomi &amp; lön → Bankkonton</strong>, med en{" "}
      <Link href="/hjalp/ekonomi/#startpunkt-for-avstamningen">startpunkt</Link> för avstämningen.
    </>,
    <>
      <strong>Redovisningsperiod för moms</strong> inställd på <strong>Momsrapport</strong>. Exemplet redovisar moms varje
      månad.
    </>,
    <>
      Maskiner och inventarier i <strong>Anläggningsregister</strong>, om gawd|ERP ska räkna avskrivningarna.
    </>,
  ],
  steps: [
    {
      title: "Fakturera det som är levererat",
      text: (
        <>
          Gör det här senast månadens sista dag. En kundfaktura får datumet då ni klickar <strong>Utfärda</strong>, så en
          faktura som utfärdas den 1 december hör till december. <strong>Försäljning → Samlingsfakturering</strong> tar alla
          kunder med <strong>Samlingsfaktura</strong> på en gång.
        </>
      ),
      more: (
        <p>
          Titta också efter kundfakturor som står kvar som <strong>Utkast</strong>. De är inte bokförda.
        </p>
      ),
    },
    {
      title: "Få med leverantörsfakturorna",
      text: (
        <>
          Töm <strong>Inköp → Fakturainkorg</strong> och godkänn det som ligger under fliken <strong>Att godkänna</strong> i{" "}
          <strong>Leverantörsfakturor</strong>. En leverantörsfaktura bokförs på sitt <strong>Fakturadatum</strong>, så
          novemberfakturor kan godkännas en bit in i december, så länge november är öppen.
        </>
      ),
      more: (
        <p>
          <strong>Inköp → Fakturaunderlag</strong> visar inköpsorder som är inlevererade men saknar faktura. Där ser ni vilka
          fakturor ni fortfarande väntar på.
        </p>
      ),
    },
    {
      title: "Läs in bankfilerna och stäm av banken",
      text: (
        <>
          Bokför först in- och utbetalningarna under <strong>Bankfiler</strong> i Försäljning och Inköp. Importera sedan
          kontoutdraget under <strong>Ekonomi &amp; lön → Bankavstämning</strong>, bokför det som saknas och klicka{" "}
          <strong>Markera som avstämd</strong> med datumet 30 november.
        </>
      ),
      more: (
        <ul>
          <li>
            Bankens avgift på 150 kr finns bara på kontoutdraget. Klicka <strong>Bokför</strong> på posten, eller{" "}
            <strong>Bokför enligt regel</strong> när en bankregel känner igen den.
          </li>
          <li>
            Står det <strong>Avvikelse</strong> saknas oftast ett kontoutdrag för en del av månaden.
          </li>
        </ul>
      ),
    },
    {
      title: "Bokför lönerna",
      text: (
        <>
          Har lönesystemet en SIE-fil läser ni in den under <strong>Ekonomi &amp; lön → SIE-filer</strong>, fliken{" "}
          <strong>Importera verifikat</strong>. Den hamnar i serien <strong>LÖ — Lönejournal</strong> som utkast. Granska och
          klicka <strong>Bokför</strong>.
        </>
      ),
      more: (
        <p>
          Utan fil skriver ni ett eget verifikat. Spara det som mall, så är kontona ifyllda nästa månad.
        </p>
      ),
    },
    {
      title: "Bokför det som återkommer",
      text: (
        <>
          Kontrollera under <strong>Återkommande verifikat</strong> att månadens hyra, leasing och fördelade kostnader har
          skapats. Poster i läget <strong>Utkast</strong> måste ni bokföra själva. Filtrera{" "}
          <strong>Ekonomi &amp; lön → Verifikat</strong> på <strong>Utkast</strong> så ser ni vad som är kvar.
        </>
      ),
      more: (
        <p>
          En kostnad som gäller flera månader delas upp med <strong>Fördela över perioder</strong>. En årsförsäkring på
          12&nbsp;000&nbsp;kr blir då 1&nbsp;000&nbsp;kr i månaden.
        </p>
      ),
    },
    {
      title: "Bokför avskrivningarna",
      text: (
        <>
          Välj november i <strong>T.o.m. månad</strong> under <strong>Ekonomi &amp; lön → Anläggningsregister</strong> och
          klicka <strong>Bokför avskrivningar</strong>. Dialogen visar beloppet för varje anläggning innan något bokförs. Här är
          det kantpressen, 8&nbsp;000&nbsp;kr.
        </>
      ),
      more: <p>Glömde ni en tidigare månad tas den med nu, även om den är låst.</p>,
    },
    {
      title: "Granska resultatet",
      text: (
        <>
          Öppna <strong>Resultaträkning</strong> med <strong>Från</strong> 1 november och <strong>Till</strong> 30 november, och{" "}
          <strong>Balansräkning</strong> med <strong>Per datum</strong> 30 november. Leta efter kostnader som saknas och belopp
          som sticker ut.
        </>
      ),
      more: (
        <p>
          Rapporterna räknar bara bokförda verifikat. Är ett eget verifikat fel rättar ni det nu, medan månaden är öppen:{" "}
          <strong>Omför</strong> ger ett omvänt utkast och <strong>Kopiera</strong> ett nytt att rätta. Kontrollera att båda är
          daterade i november innan ni bokför dem.
        </p>
      ),
    },
    {
      title: "Deklarera momsen",
      text: (
        <>
          Öppna <strong>Ekonomi &amp; lön → Momsrapport</strong> för november. Rätta det som eventuella varningar pekar på. Klicka{" "}
          <strong>Ladda ned fil till Skatteverket</strong> och ladda upp filen i deras e-tjänst. Klicka sedan{" "}
          <strong>Bokför momsomföring</strong>, så visar kortet <strong>Deklarerad</strong>.
        </>
      ),
      more: (
        <p>
          gawd|ERP skickar ingenting till Skatteverket. Filen heter <em>momsdeklaration-202611.xml</em> och kräver att
          organisationsnumret är ifyllt i <strong>System → Företagsinformation</strong>.
        </p>
      ),
    },
    {
      title: "Lås månaden",
      text: (
        <>
          Klicka <strong>Visa perioder</strong> på året under <strong>Ekonomi &amp; lön → Räkenskapsår</strong> och sedan{" "}
          <strong>Lås period</strong> på november. Därefter kan inget mer bokföras med ett datum i november.
        </>
      ),
      more: (
        <p>
          Löneperioden är ett eget lås. Det sitter under <strong>Attestering</strong> och gäller tid och frånvaro, inte
          bokföringen.
        </p>
      ),
    },
  ],
  sections: [
    {
      id: "momsen-i-exemplet",
      title: "Momsen i exemplet",
      body: (
        <>
          <p>
            Deklarationen lämnas i hela kronor. Varje ruta avrundas för sig, och ruta 49 räknas på de avrundade beloppen.
          </p>
          <GuideTable
            label="Momsrapporten för november"
            head={["Ruta", "Belopp", "Att deklarera"]}
            rows={[
              ["10 Utgående moms 25 %", "48 300,60 kr", "48 301 kr"],
              ["48 Ingående moms", "21 140,20 kr", "21 140 kr"],
              ["49 Moms att betala", "27 160,40 kr", "27 161 kr"],
            ]}
          />
          <p>
            Momsomföringen flyttar skulden till ett eget konto. När momsen betalas bokför ni det som ett vanligt verifikat.
          </p>
        </>
      ),
    },
    {
      id: "moms-per-kvartal",
      title: "Om ni redovisar moms per kvartal eller år",
      body: (
        <>
          <p>
            Då hoppar ni över steg 8 de flesta månader och låser ändå. I kvartalets sista månad gör ni momsrapporten för hela
            kvartalet <strong>innan</strong> ni låser. Omföringen får kvartalets sista dag som datum och nekas om den månaden är
            låst.
          </p>
          <p>
            Säljer ni till företag i andra EU-länder ska ni också lämna en{" "}
            <Link href="/hjalp/ekonomi/#periodisk-sammanstallning">periodisk sammanställning</Link>. För varor är det varje
            månad, om inte Skatteverket har beviljat kvartal.
          </p>
        </>
      ),
    },
    {
      id: "bokforingen",
      title: "Det här bokförs",
      body: (
        <>
          <p>
            Utöver fakturor, betalningar och löner ger avslutet tre verifikat i exemplet, alla daterade i november. Kontona för
            avskrivningen kommer från anläggningsgruppen.
          </p>
          <GuideTable
            label="Verifikaten i exemplet"
            head={["När", "Serie", "Debet", "Kredit"]}
            rows={[
              ["Bankavgiften bokförs", "B", "6570: 150 kr", "1930: 150 kr"],
              ["Avskrivningarna bokförs", "AV", "7830: 8 000 kr", "1219: 8 000 kr"],
              [
                "Momsomföringen bokförs",
                "M",
                "2610: 48 300,60 kr, 3740: 0,60 kr",
                "2640: 21 140,20 kr, 2650: 27 161 kr",
              ],
            ]}
          />
          <p>
            Lagerförändring och produkter i arbete bokförs i{" "}
            <Link href="/guider/arsskifte-och-bokslut/">årsbokslutet</Link>, inte här. Månadens resultat tar alltså inte hänsyn till
            att lagret har vuxit eller minskat.
          </p>
        </>
      ),
    },
    {
      id: "nar-nagot-dyker-upp-efterat",
      title: "När något dyker upp efteråt",
      body: (
        <ul>
          <li>
            <strong>Lås upp period</strong> öppnar månaden igen. Ni måste skriva en <strong>Motivering</strong>, och den sparas
            i loggen med vem som låste upp. Lås igen när ni är klara.
          </li>
          <li>
            Påverkar rättelsen momsen behöver momsomföringen göras om: öppna M-verifikatet, klicka <strong>Omför</strong>, ändra
            utkastets datum till 30 november och bokför det. Sedan går månaden att deklarera igen.
          </li>
          <li>
            Bokförs något på bankkontot i en avstämd månad visar <strong>Bankavstämning</strong> varningen{" "}
            <strong>Bokföringen har ändrats efter avstämningen</strong>. Matcha det nya och stäm av igen.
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
            November är <strong>Låst</strong> under <strong>Räkenskapsår</strong>.
          </li>
          <li>
            Bankkontot är avstämt till och med 30 november under <strong>Bankkonton</strong>.
          </li>
          <li>
            Momsrapporten för november visar <strong>Deklarerad</strong>, med en länk till verifikatet.
          </li>
          <li>
            Inga verifikat daterade i november står kvar som <strong>Utkast</strong>.
          </li>
        </ul>
      ),
    },
  ],
  sources: [
    { label: "Samlingsfakturering", href: "/hjalp/forsaljning/#samlingsfakturering" },
    { label: "Fakturaunderlag", href: "/hjalp/inkop/#fakturaunderlag" },
    { label: "Bankavstämning", href: "/hjalp/ekonomi/#bankavstamning" },
    { label: "Importera verifikat (löner)", href: "/hjalp/ekonomi/#importera-verifikat" },
    { label: "Återkommande verifikat", href: "/hjalp/ekonomi/#aterkommande-verifikat" },
    { label: "Bokför avskrivningar", href: "/hjalp/ekonomi/#bokfor-avskrivningar" },
    { label: "Momsrapport", href: "/hjalp/ekonomi/#momsrapport" },
    { label: "Lås och lås upp perioder", href: "/hjalp/ekonomi/#las-och-las-upp-perioder" },
  ],
};
