import type { AuthUser } from "./auth/authApi";

/**
 * Suivi local du démarrage des cours par utilisateur.
 * Tant qu'aucun cours n'a été démarré, la page d'accueil affiche la carte
 * de bienvenue à la place de la carte de cours.
 */
const STARTED_KEY_PREFIX = "codequest.courseStarted.";

function keyFor(user: Pick<AuthUser, "id">): string {
  return `${STARTED_KEY_PREFIX}${user.id}`;
}

/** Indique si l'utilisateur a déjà démarré au moins un cours. */
export function hasStartedAnyCourse(user: Pick<AuthUser, "id"> | null): boolean {
  if (!user) return false;
  try {
    return window.localStorage.getItem(keyFor(user)) === "true";
  } catch {
    return false;
  }
}

/** Marque le premier cours comme démarré pour cet utilisateur. */
export function markCourseStarted(user: Pick<AuthUser, "id"> | null): void {
  if (!user) return;
  try {
    window.localStorage.setItem(keyFor(user), "true");
  } catch {
    // stockage indisponible (navigation privée, ...)
  }
}
