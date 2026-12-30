/**
 * Client HTTP pour `user-service` (voir `service.md`, section 3).
 *
 * Routes utilisées :
 *   POST /api/users        -> inscription
 *   POST /api/users/login  -> connexion
 *
 * En développement, Vite proxifie `/api/users` vers http://localhost:8081.
 * On peut aussi pointer directement vers le service avec VITE_USER_SERVICE_URL
 * (ex. VITE_USER_SERVICE_URL=http://localhost:8081/api/users).
 */
export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role?: "STUDENT" | "PROFESSOR";
}

const AUTH_API_BASE = (import.meta.env.VITE_USER_SERVICE_URL ?? "/api/users").replace(/\/+$/, "");

export const AUTH_STORAGE_KEY = "codequest.user";

async function postJson<T>(path: string, payload: unknown): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${AUTH_API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Impossible de joindre user-service. Vérifiez qu'il est démarré sur http://localhost:8081.",
    );
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    // Réponse non JSON (proxy, service arrêté, ...)
  }

  if (!response.ok) {
    const message =
      data && typeof data === "object" && "message" in data && typeof data.message === "string"
        ? data.message
        : `Erreur d'authentification (HTTP ${response.status}).`;
    throw new Error(message);
  }

  if (!data || typeof data !== "object") {
    throw new Error("Réponse invalide de user-service.");
  }

  return data as T;
}

/** Inscrit un nouvel utilisateur (rôle STUDENT par défaut). */
export function registerUser(payload: RegisterPayload): Promise<AuthUser> {
  return postJson<AuthUser>("", { ...payload, role: payload.role ?? "STUDENT" });
}

/** Connecte un utilisateur existant. */
export function loginUser(payload: LoginPayload): Promise<AuthUser> {
  return postJson<AuthUser>("/login", payload);
}

/** Enregistre l'utilisateur connecté dans le navigateur. */
export function saveAuthUser(user: AuthUser): void {
  try {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // stockage indisponible (navigation privée, ...)
  }
}

/** Récupère l'utilisateur connecté, ou null. */
export function getAuthUser(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

/** Supprime l'utilisateur connecté du navigateur. */
export function clearAuthUser(): void {
  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // stockage indisponible
  }
}
