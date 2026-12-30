import type { CodedexSvgName } from "./svgs";
import { CODEDEX_SVGS } from "./svgs";
import type { ExtraSvgName } from "./extraSvgs";
import { EXTRA_SVGS } from "./extraSvgs";

export type AnySvgName = CodedexSvgName | ExtraSvgName;

/** Renders one of the inline SVG snippets captured from the source homepage and its UI states. */
export default function RawSvg({ name }: { name: AnySvgName }) {
  const markup = name in CODEDEX_SVGS ? CODEDEX_SVGS[name as CodedexSvgName] : EXTRA_SVGS[name as ExtraSvgName];
  return (
    <span
      aria-hidden="true"
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
