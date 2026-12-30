import type { ReactNode } from "react";
import type { Step } from "@/components/StepList";
import { ARSSKIFTE_OCH_BOKSLUT } from "./arsskifte-och-bokslut";
import { INKOP_TILL_BETALNING } from "./inkop-till-betalning";
import { KUNDORDER_GENOM_VERKSTADEN } from "./kundorder-genom-verkstaden";
import { MANADSAVSLUT } from "./manadsavslut";
import { NETBIRD } from "./netbird";
import { OFFERT_TILL_INBETALNING } from "./offert-till-inbetalning";
import { TAILSCALE } from "./tailscale";
import { TWINGATE } from "./twingate";

// Guider (/guider/), in two groups. "Flöden" follow one piece of work through
// Nav|ERP and are written from the user manual: their sources are manual
// sections (root-relative, so the build's link check covers the anchors), and
// they are re-checked when those chapters change. "Säker åtkomst" sets up
// another product next to Nav|ERP: checked against that product's own
// documentation, since its console and commands change. No ERP is named (site
// rule); a VPN product is not one.
export interface GuideSection {
  id: string;
  title: string;
  body: ReactNode;
}

export interface Guide {
  slug: string;
  group: GuideGroup;
  /** The page's h1. */
  title: string;
  /** The card on /guider/. */
  cardTitle: string;
  summary: string;
  /** <title> (the layout appends " · Nav|ERP"; 65 characters in all). */
  seoTitle: string;
  /** Meta description, 110–160 characters. */
  description: string;
  lead: string;
  /** YYYY-MM-DD: checked against the sources. */
  checked: string;
  /** What the reader answers for, above everything else on the page. For guides that touch law or tax. */
  notice?: { title: string; body: ReactNode };
  needs: ReactNode[];
  steps: Step[];
  sections: GuideSection[];
  sources: Array<{ label: string; href: string }>;
}

export const GUIDE_GROUPS = ["Flöden", "Säker åtkomst"] as const;
export type GuideGroup = (typeof GUIDE_GROUPS)[number];

export const GUIDES: Guide[] = [
  INKOP_TILL_BETALNING,
  OFFERT_TILL_INBETALNING,
  KUNDORDER_GENOM_VERKSTADEN,
  MANADSAVSLUT,
  ARSSKIFTE_OCH_BOKSLUT,
  TAILSCALE,
  NETBIRD,
  TWINGATE,
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
