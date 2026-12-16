import { Fragment, createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { withBrand } from "@/components/Brand";

const html = (node: ReactNode) => renderToStaticMarkup(createElement(Fragment, null, node));
const text = (markup: string) => markup.replace(/<[^>]+>/g, "");
const brands = (markup: string) => (markup.match(/>gawd</g) ?? []).length;

describe("withBrand", () => {
  it("sets every gawd|ERP in a heading as the brand, and the text stays gawd|ERP", () => {
    const out = html(withBrand("gawd|ERP bakom Tailscale, gawd|ERP:s port"));
    expect(brands(out)).toBe(2);
    expect(text(out)).toBe("gawd|ERP bakom Tailscale, gawd|ERP:s port");
  });

  it("sets only the first mention in a lead; the rest stay plain text", () => {
    const out = html(withBrand("gawd|ERP har ingen licens. Installera gawd|ERP själva.", "first"));
    expect(brands(out)).toBe(1);
    expect(out).toContain("Installera gawd|ERP själva.");
    expect(text(out)).toBe("gawd|ERP har ingen licens. Installera gawd|ERP själva.");
  });

  it("leaves text without the name untouched, and the name alone as plain text", () => {
    expect(withBrand("Guider")).toBe("Guider");
    expect(withBrand("Namnet gawd uttalas /ɡɑːd/")).toBe("Namnet gawd uttalas /ɡɑːd/");
  });
});
