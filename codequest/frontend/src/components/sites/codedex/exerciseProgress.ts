/**
 * Suivi local (localStorage) du mini-projet « une seule node de question » :
 * seul le node Hello World peut être validé ; sa réussite crédite le XP une
 * seule fois et débloque le bouton Next vers la certification.
 */
export const HELLO_WORLD_SLUG = "02-hello-world";
export const HELLO_WORLD_XP = 10;

const PASSED_KEY_PREFIX = "codequest.exercisePassed.";
const XP_KEY_PREFIX = "codequest.exerciseXp.";

function storageScope(): string {
  try {
    const raw = window.localStorage.getItem("codequest.user");
    if (raw) {
      const parsed = JSON.parse(raw) as { id?: number | string };
      if (parsed?.id !== undefined && parsed?.id !== null) return String(parsed.id);
    }
  } catch {
    // localStorage indisponible ou contenu invalide
  }
  return "guest";
}

function passedKey(slug: string): string {
  return `${PASSED_KEY_PREFIX}${storageScope()}.${slug}`;
}

function xpKey(): string {
  return `${XP_KEY_PREFIX}${storageScope()}`;
}

/** Indique si le node a déjà été validé par l'utilisateur courant (ou l'invité). */
export function isExercisePassed(slug: string): boolean {
  try {
    return window.localStorage.getItem(passedKey(slug)) === "true";
  } catch {
    return false;
  }
}

/** XP total gagné par l'utilisateur courant (ou l'invité). */
export function getTotalXp(): number {
  try {
    const raw = window.localStorage.getItem(xpKey());
    const value = raw ? Number(raw) : 0;
    return Number.isFinite(value) && value > 0 ? value : 0;
  } catch {
    return 0;
  }
}

/**
 * Enregistre la réussite du node et crédite le XP une seule fois.
 * Retourne le XP total après l'opération et indique si le node était déjà validé.
 */
export function markExercisePassed(
  slug: string,
  xp: number,
): { alreadyPassed: boolean; totalXp: number } {
  const earned = xp > 0 ? xp : 0;
  try {
    if (isExercisePassed(slug)) {
      return { alreadyPassed: true, totalXp: getTotalXp() };
    }
    const totalXp = getTotalXp() + earned;
    window.localStorage.setItem(passedKey(slug), "true");
    window.localStorage.setItem(xpKey(), String(totalXp));
    return { alreadyPassed: false, totalXp };
  } catch {
    return { alreadyPassed: false, totalXp: earned };
  }
}
