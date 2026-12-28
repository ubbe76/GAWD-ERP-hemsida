import Link from "next/link";
import { GuideTable } from "@/components/GuideTable";
import type { Guide } from "./index";

// Written from the user manual (forsaljning.md, tillverkning.md, terminal.md)
// — button, field and status names are quoted from the app.
export const KUNDORDER_GENOM_VERKSTADEN: Guide = {
  slug: "kundorder-genom-verkstaden",
  group: "Flöden",
  title: "Kundordern genom verkstaden",
  cardTitle: "Kundordern genom verkstaden",
  summary:
    "Från kundorder till tillverkningsorder, materialinköp, stämpling och färdig vara i lager — och vad ordern kostade i efterkalkylen.",
  seoTitle: "Från kundorder till tillverkning och efterkalkyl",
  description:
    "En tillverkning från början till slut i gawd|ERP: tillverkningsorder och inköp från kundordern, planering, stämpling i terminalen, inleverans och efterkalkyl.",
  lead:
    "Ett exempel från början till slut: Storkök Norr har beställt 4 diskbänkar på KO-5012, och inget av det finns i lager. gawd|ERP skapar tillverkningsordrarna och inköpen, verkstaden stämplar på jobben och efterkalkylen visar vad bänkarna kostade.",
  checked: "2026-12-28",
  needs: [
    <>
      Artikeln med beredning: komponenterna i strukturen och operationerna med resurs, ställtid och stycktid. Koppla
      materialet till operationen som använder det, så dras det från lagret av sig självt.
    </>,
    <>
      Resurserna upplagda under <strong>Tillverkning → Resurser</strong> med timkostnad och kapacitet per dag.
    </>,
    "En huvudleverantör med pris och ledtid på det som köps.",
    "De anställda upplagda med anställningsnummer, för stämpelterminalen.",
    <>
      En kundorder i status <strong>Bekräftad</strong>. Vägen dit står i{" "}
      <Link href="/guider/offert-till-inbetalning/">Från offert till inbetalning</Link>.
    </>,
  ],
  steps: [
    {
      title: "Order på det som saknas",
      text: (
        <>
          Klicka <strong>Order på det som saknas…</strong> på kundorderkortet. Dialogen visar allt innan något skapas: vad som
          tillverkas, vad som köps och av vem, och om leveransdatumet håller. Knappen längst ned säger vad det blir, till
          exempel <strong>Skapa 2 TO och 1 IO</strong>: diskbänken, dess stativ och de diskhoar som saknas.
        </>
      ),
      more: (
        <ul>
          <li>
            Lager och öppna ordrar som andra ordrar redan räknar med tas inte.
          </li>
          <li>
            Lagerstyrda artiklar, till exempel tätningslist, köps inte per order. Kryssa i <strong>Fyll på nu</strong> om de
            ska fyllas på samtidigt.
          </li>
          <li>
            Ska alla tillverkade delar göras till just den här ordern, även de som finns i lager, välj{" "}
            <strong>Strukturorder…</strong> på tillverkningsordern i stället. Se{" "}
            <Link href="/hjalp/tillverkning/#strukturorder">Strukturorder</Link>.
          </li>
          <li>
            I ett brett fönster med <strong>Flikar</strong> påslaget visas tillverkningsordern till höger om kundordern när
            dialogen stängs. Där kan ni ändra den utan att lämna kundordern, se <a href="#nar-kunden-andrar-sig">När kunden ändrar sin beställning</a>.
          </li>
        </ul>
      ),
    },
    {
      title: "Skicka inköpen",
      text: (
        <>
          Inköpsordrarna är utkast. Granska dem och klicka <strong>Maila</strong> direkt i dialogen, eller skicka dem från
          inköpsorderkortet. Resten av inköpet, till och med betalningen, står i{" "}
          <Link href="/guider/inkop-till-betalning/">Från inköp till betalning</Link>.
        </>
      ),
    },
    {
      title: "Se när jobben ska köras",
      text: (
        <>
          Tillverkningsordrarna är <strong>Frisläppta</strong> och planerade på resursernas lediga tid från början. Under{" "}
          <strong>Tillverkning → Beläggning</strong> ser ni timmarna per resurs och vecka. <strong>Planera</strong> lägger om
          alla öppna ordrar efter färdigdatum, och operationer som ni har flyttat för hand ligger kvar.
        </>
      ),
      more: (
        <p>
          <strong>Dagplan</strong> visar dagens jobb för alla resurser och passar på en skärm i verkstaden.{" "}
          <strong>Körplan</strong> visar de kommande jobben på en resurs i ordning.
        </p>
      ),
    },
    {
      title: "Ta emot materialet",
      text: (
        <>
          Rapportera diskhoarna under <strong>Inköp → Inleverans</strong> när de kommer. I tabellen{" "}
          <strong>Material</strong> på tillverkningsordern har varje rad en etikett: <strong>I lager</strong>, till exempel{" "}
          <em>Kommer 14 dec</em>, <strong>Sent</strong> eller <em>Saknas 4 st</em>. <strong>Täcks av</strong> visar vilket lager
          eller vilken order det gäller.
        </>
      ),
    },
    {
      title: "Stämpla in på jobbet",
      text: (
        <>
          I stämpelterminalen skriver medarbetaren sitt anställningsnummer, väljer <strong>Stämpla in på arbete</strong>,
          markerar operationen och trycker <strong>Starta valda</strong>. Tillverkningsordern blir <strong>Pågår</strong>.
        </>
      ),
      more: (
        <p>
          <strong>Tillverkning → Pågående arbete</strong> visar vem som arbetar med vad just nu.
        </p>
      ),
    },
    {
      title: "Stämpla ut med antal",
      text: (
        <>
          Vid <strong>Stämpla ut</strong> anger medarbetaren <strong>Antal OK</strong> och eventuellt <strong>Kasserat</strong>{" "}
          med orsak. Tiden blir en tidrapport på operationen, och materialet som är kopplat till den dras från lagret, även för
          det som kasserades.
        </>
      ),
      more: (
        <p>
          Utan terminal rapporterar ni samma sak i <strong>Rapportera</strong> på tillverkningsordern: antal och tid per
          operation, och <strong>Slutför</strong>.
        </p>
      ),
    },
    {
      title: "Färdiga varor läggs i lager",
      text: (
        <>
          Det ni rapporterar på den sista operationen läggs i lager direkt. När alla 4 bänkarna är rapporterade blir
          tillverkningsordern <strong>Klar</strong> av sig själv. Sedan levererar och fakturerar ni kundordern som i{" "}
          <Link href="/guider/offert-till-inbetalning/">Från offert till inbetalning</Link>.
        </>
      ),
    },
    {
      title: "Efterkalkylera och stäng",
      text: (
        <>
          Klicka <strong>Efterkalkylera</strong> på tillverkningsordern. Kalkylen räknar på det material som gick åt och den
          tid som rapporterades. <strong>Spara kalkyl</strong> lägger den bredvid förkalkylen. När allt är rapporterat
          avslutar ni med <strong>Stäng order</strong>.
        </>
      ),
      more: (
        <p>
          Efter <strong>Stäng order</strong> går det inte att ångra eller efterrapportera, så vänta tills all tid är inne.
        </p>
      ),
    },
  ],
  sections: [
    {
      id: "lagret",
      title: "Det här händer i lagret",
      body: (
        <>
          <p>Ingen behöver justera saldot för hand. Varje rapportering bokför sin egen rörelse:</p>
          <GuideTable
            label="Lagerrörelser i flödet"
            head={["När", "Saldot"]}
            rows={[
              ["Inköpet tas emot", "Diskhoarna ökar"],
              ["En operation rapporteras", "Operationens material minskar, för OK och kasserat"],
              ["Sista operationen rapporteras", "Diskbänkarna ökar, och material utan operation minskar i samma takt"],
              ["Kundordern levereras", "Diskbänkarna minskar"],
            ]}
          />
        </>
      ),
    },
    {
      id: "utan-kundorder",
      title: "Tillverka utan kundorder",
      body: (
        <p>
          Det ni tillverkar mot lager börjar i <strong>Tillverkning → Tillverkningsförslag</strong> i stället. Där står vad som
          behövs enligt ordrar, prognos, beställningspunkt och säkerhetslager. Markera raderna och klicka{" "}
          <strong>Skapa ordrar</strong>. Därefter är flödet detsamma.
        </p>
      ),
    },
    {
      id: "nar-kunden-andrar-sig",
      title: "När kunden ändrar sin beställning",
      body: (
        <ul>
          <li>
            <strong>Fler bänkar.</strong> Ändra antalet på kundorderraden. Öppna sedan tillverkningsordern, skriv det nya{" "}
            <strong>Antal</strong> och klicka <strong>Spara</strong>. Materialet räknas om, och en operation som var klar för
            det gamla antalet öppnas igen. <strong>Order på det som saknas…</strong> på tillverkningsordern skapar det som inte
            längre räcker.
          </li>
          <li>
            <strong>Färre bänkar.</strong> Sänk antalet på kundorderraden. Dialogen <strong>När raden ändras</strong> föreslår
            vad tillverkningsordern kan minskas till, och ni klickar <strong>Minska</strong>. Halvfabrikat och inköp ändras
            inte; det som blir över går till lager.
          </li>
          <li>
            <strong>Ett annat utförande.</strong> Med <strong>+ Lägg till material</strong> och{" "}
            <strong>+ Lägg till operation</strong> på tillverkningsordern, och <strong>Ändra</strong> på raderna, får just den
            här ordern en egen struktur. Artikelns beredning är oförändrad.
          </li>
        </ul>
      ),
    },
    {
      id: "nar-nagot-gar-fel",
      title: "När något går fel",
      body: (
        <ul>
          <li>
            <strong>Fel antal eller fel operation.</strong> <strong>Ångra</strong> under <strong>Rapporteringar</strong> på
            tillverkningsordern tar tillbaka antal, material, inleverans och stämplad tid på en gång.
          </li>
          <li>
            <strong>En tidigare operation glömdes bort.</strong> Den går att efterrapportera på en <strong>Klar</strong> order,
            fram till <strong>Stäng order</strong>.
          </li>
          <li>
            <strong>Materialet räcker inte.</strong> Inställningen <strong>Materialbrist vid rapportering</strong> avgör om det
            blir en fråga eller ett stopp.
          </li>
          <li>
            <strong>Kasserade bänkar görs inte om.</strong> Stäng ordern på <strong>Slutför order</strong> med antalet 0, så
            väntar den inte på resten.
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
            Tillverkningsordrarna är <strong>Klar</strong> eller <strong>Stängd</strong>, och alla operationer är rapporterade.
          </li>
          <li>
            <strong>Leveransläge</strong> på kundordern visar att raderna är i tid.
          </li>
          <li>
            Efterkalkylen har inga varningar om operationer utan rapporterad tid — de räknas annars som 0 kronor.
          </li>
        </ul>
      ),
    },
  ],
  sources: [
    { label: "Order på det som saknas", href: "/hjalp/forsaljning/#order-pa-det-som-saknas" },
    { label: "Tillverkningsorder", href: "/hjalp/tillverkning/#tillverkningsorder" },
    { label: "Ändra antal och färdigdatum", href: "/hjalp/tillverkning/#andra-antal-och-fardigdatum" },
    { label: "Tillverkningsordrarna bredvid kundordern", href: "/hjalp/forsaljning/#tillverkningsordrarna-bredvid-kundordern" },
    { label: "När kundordern ändras", href: "/hjalp/forsaljning/#nar-kundordern-andras" },
    { label: "Beläggning", href: "/hjalp/tillverkning/#belaggning" },
    { label: "Dagplan", href: "/hjalp/tillverkning/#dagplan" },
    { label: "Stämpla på order", href: "/hjalp/terminal/#stampla-pa-order" },
    { label: "Efterkalkyl", href: "/hjalp/tillverkning/#efterkalkyl" },
  ],
};
