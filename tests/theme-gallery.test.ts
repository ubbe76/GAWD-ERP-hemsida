import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { THEME_GALLERY } from "@/content/theme-gallery";
import { loadScreenshot } from "@/lib/screenshots";

describe("temagalleriet", () => {
  it("visar varje inbyggt tema i appens tokens.css, och inget annat", () => {
    const css = readFileSync("styles/tokens.css", "utf8");
    const ids = new Set([...css.matchAll(/data-theme="([a-z]+)"/g)].map((m) => m[1]));
    expect(THEME_GALLERY.map((t) => t.id).sort()).toEqual([...ids].sort());
  });

  it("har en egen bild per tema, som syns i alla hemsidans teman", () => {
    const files = THEME_GALLERY.map((t) => {
      const images = loadScreenshot(t.shot);
      expect(images, t.name).toHaveLength(1);
      expect(images[0]!.themes).toEqual(["light", "dark", "dracula"]);
      return images[0]!.src;
    });
    expect(new Set(files).size).toBe(THEME_GALLERY.length);
  });
});
