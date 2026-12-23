import { javaChapterIconSvg } from "./javaChapterIcons";
import type { JavaChapter } from "./java-data";

export type JavaTheme = "dark" | "light";
export type JavaAccordionVariant = "desktop" | "mobile";

/**
 * Chapter badge shown at the left of every accordion header: a numbered pixel
 * circle for regular chapters, or an icon circle for the Checkpoint, Final and
 * Certificate chapters. Stroke/fill colors follow the active theme and open
 * state exactly as captured on the source (docs/research/codedex-java).
 */
export default function JavaChapterIcon({
  chapter,
  variant,
  open,
  theme,
}: {
  chapter: JavaChapter;
  variant: JavaAccordionVariant;
  open: boolean;
  theme: JavaTheme;
}) {
  const desktop = variant === "desktop";
  const stroke = theme === "light" ? "#E2E8F0" : "#334155";
  const fill = theme === "light" ? "#FFFFFF" : "#020617";
  const outerOpen = `<svg xmlns="http://www.w3.org/2000/svg" width="${desktop ? 49 : 32}" height="${desktop ? 48 : 32}" viewBox="${desktop ? "0 0 49 48" : "0 0 32 32"}" fill="none"><circle cx="${desktop ? 24.5 : 16}" cy="${desktop ? 24.5 : 16}" r="${desktop ? 22 : 14}" stroke="${stroke}" stroke-width="4" fill="${fill}"></circle>`;

  let markup: string;
  if (chapter.num !== null) {
    const y = desktop ? "27px" : "55%";
    const fontSize = desktop ? 23 : 16;
    const textClass = open ? "false false" : "inactive-chapter false";
    markup = `${outerOpen}<text x="50%" y="${y}" font-size="${fontSize}" text-anchor="middle" dominant-baseline="middle" class="${textClass}">${chapter.num}</text></svg>`;
  } else {
    const kind = chapter.kind === "certificate" ? "certificate" : "project";
    markup = `${outerOpen}${javaChapterIconSvg(kind, variant, open, theme)}</svg>`;
  }

  return <span aria-hidden="true" style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: markup }} />;
}
