/**
 * Chapter-circle icon markup captured from https://www.codedex.io/java
 * (desktop-dom.html / mobile-dom.html). Fill colors depend on the chapter's
 * open state and on the active color theme (see probe-light-active.json and
 * interactions.json checkpointHtml/finalHtml), so the captured SVG is kept as a
 * template with fill tokens filled in by JavaChapterIcon.
 */

const PROJECT_DESKTOP = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"33\" height=\"32\" viewBox=\"0 0 33 32\" fill=\"none\" x=\"8px\" y=\"8px\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M9.83333 4H23.1667V6.66667H25.8333V9.33333H28.5V20H25.8333V22.6667H23.1667V25.3333H20.5V28H17.8333V30.6667H15.1667V28H12.5V25.3333H9.83333V22.6667H7.16667V20H4.5V9.33333H7.16667V6.66667H9.83333V4ZM17.8333 13.3333H15.1667V16H17.8333V13.3333Z\" fill=\"__P1__\"></path><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M23.1667 4H9.83333V6.66667H7.16667V9.33333H4.5V20H7.16667V22.6667H9.83333V25.3333H12.5V28H15.1667V30.6667H17.8333V28H20.5V25.3333H23.1667V22.6667H25.8333V20H28.5V9.33333H25.8333V6.66667H23.1667V4ZM23.1667 6.66667V9.33333H25.8333V20H23.1667V22.6667H20.5V25.3333H17.8333V28H15.1667V25.3333H12.5V22.6667H9.83333V20H7.16667V9.33333H9.83333V6.66667H23.1667Z\" fill=\"__P2__\"></path><rect x=\"15.1666\" y=\"16\" width=\"2.66667\" height=\"2.66667\" fill=\"__P2__\"></rect><rect x=\"17.8334\" y=\"13.3335\" width=\"2.66667\" height=\"2.66667\" fill=\"__P2__\"></rect><rect x=\"15.1666\" y=\"10.6665\" width=\"2.66667\" height=\"2.66667\" fill=\"__P2__\"></rect><rect x=\"12.5\" y=\"13.3335\" width=\"2.66667\" height=\"2.66667\" fill=\"__P2__\"></rect></svg>";
const PROJECT_MOBILE = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"21\" viewBox=\"0 0 33 32\" fill=\"none\" x=\"5px\" y=\"5px\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M9.83333 4H23.1667V6.66667H25.8333V9.33333H28.5V20H25.8333V22.6667H23.1667V25.3333H20.5V28H17.8333V30.6667H15.1667V28H12.5V25.3333H9.83333V22.6667H7.16667V20H4.5V9.33333H7.16667V6.66667H9.83333V4ZM17.8333 13.3333H15.1667V16H17.8333V13.3333Z\" fill=\"__P1__\"></path><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M23.1667 4H9.83333V6.66667H7.16667V9.33333H4.5V20H7.16667V22.6667H9.83333V25.3333H12.5V28H15.1667V30.6667H17.8333V28H20.5V25.3333H23.1667V22.6667H25.8333V20H28.5V9.33333H25.8333V6.66667H23.1667V4ZM23.1667 6.66667V9.33333H25.8333V20H23.1667V22.6667H20.5V25.3333H17.8333V28H15.1667V25.3333H12.5V22.6667H9.83333V20H7.16667V9.33333H9.83333V6.66667H23.1667Z\" fill=\"__P2__\"></path><rect x=\"15.1666\" y=\"16\" width=\"2.66667\" height=\"2.66667\" fill=\"__P2__\"></rect><rect x=\"17.8334\" y=\"13.3335\" width=\"2.66667\" height=\"2.66667\" fill=\"__P2__\"></rect><rect x=\"15.1666\" y=\"10.6665\" width=\"2.66667\" height=\"2.66667\" fill=\"__P2__\"></rect><rect x=\"12.5\" y=\"13.3335\" width=\"2.66667\" height=\"2.66667\" fill=\"__P2__\"></rect></svg>";
const CERT_DESKTOP = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"33\" height=\"32\" viewBox=\"0 0 33 32\" fill=\"none\" x=\"8px\" y=\"10px\"><rect x=\"11.1666\" y=\"5.3335\" width=\"10.6667\" height=\"16\" fill=\"__RECT__\"></rect><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M21.8337 2.6665H11.1667H8.50004V5.33317L5.83354 5.33317H3.16687V7.99984V15.9998L5.83337 15.9998V18.6665L8.50004 18.6665H11.1667V7.99984H11.1669V5.33317L21.8337 5.33317V7.99984V18.6665L24.5002 18.6665L24.5004 18.6665L27.1669 18.6665V15.9998L29.8334 15.9998V7.99984H29.8337V5.33317H29.8334H27.1667H24.5004V2.6665H24.5H21.8337ZM27.1667 7.99984V15.9998L24.5004 15.9998V7.99984H27.1667ZM8.50004 15.9998L5.83354 15.9998V7.99984H8.50004V15.9998ZM21.8334 18.6665H11.1667V21.3332H21.8334V18.6665ZM15.1667 21.3333H17.8334V26.6665H21.8334V29.3332H11.1667V26.6665H15.1667V21.3333Z\" fill=\"__PATH__\"></path></svg>";
const CERT_MOBILE = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"21\" viewBox=\"0 0 33 32\" fill=\"none\" x=\"5px\" y=\"6.5px\"><rect x=\"11.1666\" y=\"5.3335\" width=\"10.6667\" height=\"16\" fill=\"__RECT__\"></rect><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M21.8337 2.6665H11.1667H8.50004V5.33317L5.83354 5.33317H3.16687V7.99984V15.9998L5.83337 15.9998V18.6665L8.50004 18.6665H11.1667V7.99984H11.1669V5.33317L21.8337 5.33317V7.99984V18.6665L24.5002 18.6665L24.5004 18.6665L27.1669 18.6665V15.9998L29.8334 15.9998V7.99984H29.8337V5.33317H29.8334H27.1667H24.5004V2.6665H24.5H21.8337ZM27.1667 7.99984V15.9998L24.5004 15.9998V7.99984H27.1667ZM8.50004 15.9998L5.83354 15.9998V7.99984H8.50004V15.9998ZM21.8334 18.6665H11.1667V21.3332H21.8334V18.6665ZM15.1667 21.3333H17.8334V26.6665H21.8334V29.3332H11.1667V26.6665H15.1667V21.3333Z\" fill=\"__PATH__\"></path></svg>";

export type JavaChapterIconKind = "project" | "certificate";
export type JavaChapterIconVariant = "desktop" | "mobile";

export function javaChapterIconSvg(
  kind: JavaChapterIconKind,
  variant: JavaChapterIconVariant,
  open: boolean,
  theme: "dark" | "light",
): string {
  if (kind === "project") {
    const p1 = open ? "#2CBAFF" : theme === "light" ? "#FFFFFF" : "#020617";
    const p2 = open ? "#0065AB" : theme === "light" ? "#94A3B8" : "#64748B";
    return (variant === "desktop" ? PROJECT_DESKTOP : PROJECT_MOBILE)
      .replaceAll("__P1__", p1)
      .replaceAll("__P2__", p2);
  }
  const rect = open ? "#FACC15" : theme === "light" ? "#FFFFFF" : "#020617";
  const path = open ? "#A16207" : theme === "light" ? "#94A3B8" : "#64748B";
  return (variant === "desktop" ? CERT_DESKTOP : CERT_MOBILE)
    .replaceAll("__RECT__", rect)
    .replaceAll("__PATH__", path);
}
