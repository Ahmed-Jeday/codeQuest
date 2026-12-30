import type { Metadata, Viewport } from "next";
import "@/components/sites/codedex/codedex.css";
import "@/components/sites/codedex/custom.css";

export const metadata: Metadata = {
  title: "CodeQuest | Start Your Coding Adventure ⋆˙⟡",
  description:
    "CodeQuest is a new way to learn to code for kids and adults alike. Journey through the fantasy land of Python, HTML, CSS, or JavaScript, earn experience points (XP) to unlock new regions, and collect all the badges at your own pace. Start your adventure today.",
  icons: {
    icon: [
      { url: "/sites/codedex/images/favicon.png", sizes: "96x96", type: "image/png" },
      { url: "/sites/codedex/images/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/sites/codedex/images/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#020617",
};

export default function CodedexLayout({ children }: { children: React.ReactNode }) {
  return children;
}
