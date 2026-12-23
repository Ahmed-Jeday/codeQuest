import { JAVA_SVGS } from "./javaSvgs";
import type { JavaSvgName } from "./javaSvgs";

/** Renders one of the inline SVG snippets captured from the Codédex Java course page. */
export default function JavaSvg({
  name,
  className,
}: {
  name: JavaSvgName;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: JAVA_SVGS[name] }}
    />
  );
}
