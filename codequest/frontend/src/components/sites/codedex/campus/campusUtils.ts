/** Petites fonctions partagées par les écrans CodeCampus. */

/** Formate un pourcentage (arrondi à 2 décimales côté backend) sans zéros inutiles. */
export function formatPercent(value: number | null | undefined): string {
  const n = typeof value === "number" && Number.isFinite(value) ? value : 0;
  if (Number.isInteger(n)) return String(n);
  return n.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

/** Borne une valeur entre 0 et 100 pour les barres de progression. */
export function clampPercent(value: number | null | undefined): number {
  const n = typeof value === "number" && Number.isFinite(value) ? value : 0;
  return Math.max(0, Math.min(100, n));
}

/** Premier mot du nom, pour saluer l'utilisateur. */
export function firstName(name: string | null | undefined): string {
  const trimmed = (name ?? "").trim();
  if (!trimmed) return "là";
  return trimmed.split(/\s+/)[0];
}

/** Initiales (1 ou 2 lettres) pour les avatars pixel. */
export function initials(name: string | null | undefined): string {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/** Classe de score pour colorer les badges (seuils 70 % / 40 %). */
export function scoreTone(score: number | null | undefined): "high" | "mid" | "low" {
  const n = typeof score === "number" && Number.isFinite(score) ? score : 0;
  if (n >= 70) return "high";
  if (n >= 40) return "mid";
  return "low";
}

/** Copie un texte dans le presse-papiers avec repli pour les navigateurs sans Clipboard API. */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // on tente le repli ci-dessous
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
