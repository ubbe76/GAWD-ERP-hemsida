import Link from "next/link";
import { GuideTable } from "@/components/GuideTable";
import type { Guide } from "./index";

// Written from the user manual (ekonomi.md, lager.md, personal-tid.md) —
// button, field and status names are quoted from the app. The example was run
// through gawd's own year-end code and adds up:
// 274 000 + 70 000 + 64 000 − 8 000 + 20 000 = 420 000;
// − 100 000 (at most 25 % of 420 000 = 105 000) = 320 000;
// × 20,6 % = 65 920; 320 000 − 65 920 = 254 080 = 100 000 + 154 080.
// Tax rate, periodiseringsfond and filing dates: skatteverket.se 2026-12-30.
export const ARSSKIFTE_OCH_BOKSLUT: Guide = {
  slug: "arsskifte-och-bokslut",
  group: "Flöden",
  title: "Årsskifte och bokslut",
  cardTitle: "Årsskifte och bokslut",
  summary: "Nytt räkenskapsår före nyår, inventering, bokslutets steg, skatt och vinstdisposition — i den ordning som fungerar.",
  seoTitle: "Årsskifte och årsbokslut steg för steg",
  description:
    "Byt räkenskapsår och gör årsbokslut i gawd|ERP: nytt år, inventering, lagerförändring, periodiseringar, skatt, stängt år och vinstdisposition.",
  lead:
    "Ett exempel från början till slut: 2026 ska stängas och 2027 börja. Ni lägger upp det nya året före nyår, arbetar vidare i januari och gör bokslutet när allt på 2026 är bokfört. Årets resultat blir 254 080 kr.",
  checked: "2026-12-30",
  notice: {
    title: "Ni ansvarar själva för att uppgifterna stämmer",
    body: (
      <p>
        Guiden visar hur arbetet går till i gawd|ERP och är inte rådgivning om redovisning eller skatt. Regler, skattesatser,
        datum och konton kan ha ändrats eller vara annorlunda för ert företag. Kontrollera dem hos Skatteverket och
        Bolagsverket eller med er redovisningskonsult innan ni bokför eller lämnar in något.
      </p>
    ),
  },
  needs: [
    <>
      Rättigheten <strong>Ekonomi</strong> i er behörighetsgrupp. Inventeringen görs av en administratör.
    </>,
    <>
      Förra räkenskapsåret stängt, om det finns i gawd|ERP. Annars spärras bokslutets steg.
    </>,
    <>
      Årets månader avslutade som i guiden <Link href="/guider/manadsavslut/">Månadsavslut</Link>.
    </>,
    <>
      Någon som räknar fram skatten och gör årsredovisningen, till exempel er redovisningskonsult. gawd|ERP gör inte det.
    </>,
  ],
  steps: [
    {
      title: "Lägg upp det nya året",
      text: (
        <>
          Gör det före nyår. Klicka <strong>+ Nytt räkenskapsår</strong> under{" "}
          <strong>Ekonomi &amp; lön → Räkenskapsår</strong>. Fälten är ifyllda med året efter det senaste, här 1 januari till
          31 december 2027. Utan ett räkenskapsår för dagens datum går det inte att bokföra eller utfärda fakturor.
        </>
      ),
      more: (
        <p>
          Fyll samtidigt i nästa års helgdagar: öppna <strong>Tillverkning → Planering → Scheman</strong>, fliken{" "}
          <strong>Helgdagar</strong>, välj 2027 och klicka <strong>Förifyll svenska helgdagar</strong>. Annars räknas
          nyårsdagen och trettondagen som vanliga arbetsdagar i planeringen.
        </p>
      ),
    },
    {
      title: "Rapportera klart och inventera",
      text: (
        <>
          Lagret värderas som det var registrerat när den 31 december tog slut. Rapportera därför uttag, inleveranser och tid
          före nyår. Skapa underlagen under <strong>Artiklar &amp; lager → Inventering</strong> den 31 december.
        </>
      ),
      more: (
        <ul>
          <li>
            Räkningen kan matas in och registreras i januari. Välj <strong>Underlagets datum</strong> i{" "}
            <strong>Bokför differenserna per</strong>, så räknas differenserna in per den 31 december.
          </li>
          <li>
            Kryssa i <strong>Spärra lagertransaktioner under inventeringen</strong> om inget får röras förrän räkningen är
            registrerad. Rör sig en artikel med differens efter att underlaget skapades går underlagets datum inte att välja.
          </li>
          <li>
            Fakturera också det som är levererat. En kundfaktura får datumet då ni klickar <strong>Utfärda</strong>.
          </li>
        </ul>
      ),
    },
    {
      title: "Arbeta vidare i januari",
      text: (
        <>
          Det finns inget att växla om. Varje verifikat hamnar i det räkenskapsår som datumet ligger i, och båda åren är öppna
          samtidigt. Verifikatnumren börjar om på 1 för 2027. Fakturanumren fortsätter där de var.
        </>
      ),
    },
    {
      title: "Bokför det sista på 2026",
      text: (
        <>
          Gör december som en vanlig månad: leverantörsfakturor med fakturadatum i december, löner, bankavstämning till och med
          31 december och momsrapport med <strong>Bokför momsomföring</strong>. Vänta med att låsa december, för bokslutet
          bokförs där.
        </>
      ),
      more: (
        <p>
          Momsomföringen måste göras innan året stängs. Efteråt går den inte att bokföra. Stegen finns i guiden{" "}
          <Link href="/guider/manadsavslut/">Månadsavslut</Link>.
        </p>
      ),
    },
    {
      title: "Starta bokslutet",
      text: (
        <>
          Välj 2026 under <strong>Ekonomi &amp; lön → Bokslut</strong> och klicka <strong>Starta bokslut</strong>. Alla steg
          syns på samma sida, och ni kan lämna den och fortsätta en annan dag. Steg 1, <strong>Kontroller</strong>, visar vad
          som måste rättas först.
        </>
      ),
      more: (
        <ul>
          <li>
            Spärrar måste bort: verifikat som står kvar som <strong>Utkast</strong>, en låst decembermånad eller ett öppet år
            före.
          </li>
          <li>
            Varningar hindrar inget, men ska granskas: moms som inte är omförd, en bank som inte är avstämd eller en reskontra
            som inte stämmer med kontot.
          </li>
        </ul>
      ),
    },
    {
      title: "Bokför lager och produkter i arbete",
      text: (
        <>
          Klicka <strong>Visa lagervärdering</strong> i steg 2 och sedan <strong>Bokför lagerförändring</strong>. Lagret är värt
          1&nbsp;250&nbsp;000&nbsp;kr och kontot står på 1&nbsp;180&nbsp;000&nbsp;kr, så 70&nbsp;000&nbsp;kr bokförs. Kortet{" "}
          <strong>Produkter i arbete</strong>{" "}
          bokför 64&nbsp;000&nbsp;kr för en halvfärdig tillverkningsorder.
        </>
      ),
      more: (
        <p>
          Artiklar utan pris räknas som 0 kr och visas som en varning. Ge dem ett pris och gör om steget. Registreras något på
          2026 i efterhand visar steget <strong>Inaktuell</strong>, och då kör ni det igen.
        </p>
      ),
    },
    {
      title: "Avskrivningar och periodiseringar",
      text: (
        <>
          Steg 3 bokför de avskrivningar som saknas, här 8&nbsp;000&nbsp;kr för december. I steg 4 lägger ni in kostnader och
          intäkter som hör till ett annat år. Januarihyran på 20&nbsp;000&nbsp;kr betalades i december och läggs in som{" "}
          <strong>Förutbetald kostnad</strong>.
        </>
      ),
      more: (
        <ul>
          <li>
            Periodiseringarna återförs av sig själva den 1 januari 2027. Har ni inga klickar ni{" "}
            <strong>Inga periodiseringar</strong>.
          </li>
          <li>
            Har ni obetalda fakturor i annan valuta gör ni också <strong>Valutaomvärdering</strong>. Kursen hämtas från
            Riksbanken.
          </li>
        </ul>
      ),
    },
    {
      title: "Bokför dispositioner och skatt",
      text: (
        <>
          De har inget eget steg i guiden. Läs av <strong>Resultat efter finansiella poster</strong> i{" "}
          <strong>Resultaträkning</strong>{" "}
          för hela 2026, här 420&nbsp;000&nbsp;kr, och låt den som gör deklarationen räkna fram
          beloppen. Bokför dem under <strong>Ekonomi &amp; lön → Verifikat</strong> med datumet 31 december.
        </>
      ),
      more: (
        <p>
          I exemplet sätts 100&nbsp;000&nbsp;kr av till periodiseringsfond, och skatten blir 65&nbsp;920&nbsp;kr.{" "}
          <Link href="#skatten-i-exemplet">Så räknas den.</Link>
        </p>
      ),
    },
    {
      title: "För över resultatet och lämna underlaget",
      text: (
        <>
          Klicka <strong>Bokför resultatöverföring</strong>{" "}
          i steg 5. Årets resultat, 254&nbsp;080&nbsp;kr, flyttas till eget
          kapital. Skicka sedan balansräkningen, resultaträkningen och årets SIE-fil till den som gör årsredovisningen och
          inkomstdeklarationen.
        </>
      ),
      more: (
        <p>
          SIE-filen hämtar ni under <strong>Ekonomi &amp; lön → SIE-filer</strong> med <strong>Ladda ner SIE-fil</strong>.
          Kommer det rättelser tillbaka bokför ni dem på 2026 och gör om steg 5.
        </p>
      ),
    },
    {
      title: "Stäng året",
      text: (
        <>
          Gör det när årsredovisningen är klar. Granska varningarna i steg 6, kryssa i{" "}
          <strong>Jag har granskat varningarna</strong> och klicka <strong>Stäng räkenskapsåret</strong>. Alla månader låses, och
          inget mer kan bokföras på 2026.
        </>
      ),
      more: (
        <p>
          Har ni en krypterad säkerhetskopia utanför servern sparas årets SIE-fil och en kopia av databasen där natten efter,
          som ett <Link href="/hjalp/drift-utveckling/#arsarkivet">årsarkiv</Link>.
        </p>
      ),
    },
    {
      title: "Bokför stämmans beslut",
      text: (
        <>
          Efter årsstämman öppnar ni 2026 under <strong>Bokslut</strong> igen. Fyll i <strong>Stämmodatum</strong> och{" "}
          <strong>Utdelning (kr)</strong>, här 100&nbsp;000&nbsp;kr, och klicka <strong>Bokför vinstdisposition</strong>. Resten,
          154&nbsp;080&nbsp;kr, blir balanserad vinst.
        </>
      ),
      more: <p>Utbetalningen av utdelningen bokför ni som ett vanligt verifikat när den görs.</p>,
    },
  ],
  sections: [
    {
      id: "skatten-i-exemplet",
      title: "Resultatet och skatten i exemplet",
      body: (
        <>
          <GuideTable
            label="Från resultatet före bokslutet till årets resultat"
            head={["Post", "Belopp"]}
            rows={[
              ["Resultat före bokslutets steg", "274 000 kr"],
              ["Lagerförändring", "+70 000 kr"],
              ["Produkter i arbete", "+64 000 kr"],
              ["Avskrivningar för december", "−8 000 kr"],
              ["Förutbetald hyra", "+20 000 kr"],
              ["Resultat efter finansiella poster", "420 000 kr"],
              ["Avsättning till periodiseringsfond", "−100 000 kr"],
              ["Resultat före skatt", "320 000 kr"],
              ["Skatt, 20,6 %", "−65 920 kr"],
              ["Årets resultat", "254 080 kr"],
            ]}
          />
          <p>
            Exemplet gäller ett aktiebolag och är förenklat: skatten räknas rakt på resultatet. I verkligheten justeras
            underlaget först, bland annat för kostnader som inte är avdragsgilla. Ett aktiebolag får sätta av högst 25 % av det
            skattemässiga överskottet till{" "}
            <a href="https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/aktiebolag/periodiseringsfond.4.4887341d16e1e2b8ddf30e.html">
              periodiseringsfond
            </a>
            , och avsättningen ska återföras senast sjätte året efter.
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
            Allt utom vinstdispositionen dateras den 31 december 2026. Serien <strong>BS</strong> är bokslutets egen, och{" "}
            <strong>AV</strong> är anläggningsregistrets.
          </p>
          <GuideTable
            label="Verifikaten i exemplet"
            head={["När", "Serie", "Debet", "Kredit"]}
            rows={[
              ["Lagerförändring", "BS", "1460: 70 000 kr", "4990: 70 000 kr"],
              ["Produkter i arbete", "BS", "1440: 64 000 kr", "4940: 64 000 kr"],
              ["Avskrivningar", "AV", "7830: 8 000 kr", "1219: 8 000 kr"],
              ["Periodiseringar", "BS", "1790: 20 000 kr", "5010: 20 000 kr"],
              ["Periodiseringsfond", "A", "8811: 100 000 kr", "2110: 100 000 kr"],
              ["Skatt", "A", "8910: 65 920 kr", "2510: 65 920 kr"],
              ["Resultatöverföring", "BS", "8999: 254 080 kr", "2099: 254 080 kr"],
              ["Vinstdisposition (2027)", "BS", "2099: 254 080 kr", "2898: 100 000 kr, 2091: 154 080 kr"],
            ]}
          />
          <p>
            Den 1 januari 2027 bokförs dessutom periodiseringen omvänt, så att hyran blir en kostnad i januari.
          </p>
        </>
      ),
    },
    {
      id: "datum",
      title: "Datum att hålla reda på",
      body: (
        <>
          <p>De här gäller ett aktiebolag vars räkenskapsår slutar den 31 december 2026.</p>
          <GuideTable
            label="Datum efter årsskiftet"
            head={["Vad", "Senast"]}
            rows={[
              ["Årsstämma", "30 juni 2027 (inom sex månader)"],
              ["Årsredovisning till Bolagsverket", "31 juli 2027 (inom sju månader)"],
              ["Inkomstdeklaration", "2 augusti 2027"],
            ]}
          />
          <p>
            Kontrollera datumen hos{" "}
            <a href="https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraatettaktiebolagellerekonomiskforening.4.46ae6b26141980f1e2d1261.html">
              Skatteverket
            </a>{" "}
            och{" "}
            <a href="https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag/arsredovisningsguidenforaktiebolag.5550.html">
              Bolagsverket
            </a>
            . gawd|ERP påminner inte om dem.
          </p>
        </>
      ),
    },
    {
      id: "brutet-rakenskapsar",
      title: "Om ni har brutet räkenskapsår",
      body: (
        <p>
          Stegen är desamma, men med era egna datum. Slutar året den 30 april lägger ni upp nästa räkenskapsår i april och
          inventerar den 30 april. Helgdagarna läggs alltid in per kalenderår, så dem fyller ni i före nyår.
        </p>
      ),
    },
    {
      id: "nar-nagot-dyker-upp-efterat",
      title: "När något dyker upp efteråt",
      body: (
        <ul>
          <li>
            Är året inte stängt bokför ni det som saknas. Steg som påverkas visar <strong>Inaktuell</strong>. Gör om dem, och
            räkna om skatten om resultatet har ändrats.
          </li>
          <li>
            Är året stängt använder ni <strong>Öppna året igen</strong> och skriver en <strong>Motivering</strong>.
            Resultatöverföringen tas tillbaka och december låses upp. Stäng året igen när ni är klara.
          </li>
          <li>
            Året går inte att öppna när nästa år är stängt eller vinstdispositionen är bokförd. Vinstdispositionen kan ni ta
            tillbaka med <strong>Ångra</strong>.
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
            2026 visar <strong>Stängt</strong> under <strong>Räkenskapsår</strong>.
          </li>
          <li>
            Balansräkningen per 31 december 2026 visar <strong>Årets resultat</strong> 0,00, och resultatet står på konto 2099.
          </li>
          <li>
            Lagerkontot i balansräkningen är detsamma som lagervärdet i steg 2.
          </li>
          <li>
            Skatten i resultaträkningen är densamma som i underlaget till inkomstdeklarationen.
          </li>
          <li>
            Periodiseringarna är återförda den 1 januari 2027.
          </li>
        </ul>
      ),
    },
  ],
  sources: [
    { label: "Årsskiftet", href: "/hjalp/ekonomi/#arsskiftet" },
    { label: "Räkenskapsår och perioder", href: "/hjalp/ekonomi/#rakenskapsar-och-perioder" },
    { label: "Helgdagar", href: "/hjalp/personal-tid/#helgdagar" },
    { label: "Inventering", href: "/hjalp/lager/#inventering" },
    { label: "Årsbokslut", href: "/hjalp/ekonomi/#arsbokslut" },
    { label: "Skatt och bokslutsdispositioner", href: "/hjalp/ekonomi/#skatt-och-bokslutsdispositioner" },
    { label: "Stäng året", href: "/hjalp/ekonomi/#stang-aret" },
    { label: "Vinstdisposition", href: "/hjalp/ekonomi/#vinstdisposition" },
    { label: "SIE-filer", href: "/hjalp/ekonomi/#sie-filer" },
  ],
};
