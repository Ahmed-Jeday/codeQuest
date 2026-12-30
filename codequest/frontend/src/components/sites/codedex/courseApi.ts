/**
 * Client HTTP pour `course-service` (voir `service.md`, section 4).
 *
 * En développement, Vite proxifie `/api/courses`, `/api/lessons`,
 * `/api/exercises` et `/api/groups` vers http://localhost:8082.
 * On peut aussi pointer directement vers le service avec
 * VITE_COURSE_SERVICE_URL=http://localhost:8082/api.
 */
import type { JavaChapter } from "./java-data";

export interface CourseDto {
  id: number;
  title: string;
  language: string;
  description: string | null;
  available: boolean;
  xpReward: number;
}

export interface ExerciseDto {
  id: number;
  lessonId: number;
  chapterSlug: string | null;
  chapterTitle: string | null;
  slug: string | null;
  label: string | null;
  title: string | null;
  href: string | null;
  position: number;
  question: string;
  starterCode: string | null;
  description: string | null;
  hint: string | null;
  solution: string | null;
  xpReward: number;
}

const COURSE_API_BASE = (import.meta.env.VITE_COURSE_SERVICE_URL ?? "/api").replace(/\/+$/, "");

async function getJson<T>(path: string): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${COURSE_API_BASE}${path}`);
  } catch {
    throw new Error(
      "Impossible de joindre course-service. Vérifiez qu'il est démarré sur http://localhost:8082.",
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
        : `Erreur course-service (HTTP ${response.status}).`;
    throw new Error(message);
  }

  return data as T;
}

/** Liste tous les cours enregistrés dans course_db. */
export function fetchCourses(): Promise<CourseDto[]> {
  return getJson<CourseDto[]>("/courses");
}

function findJavaCourse(courses: CourseDto[]): CourseDto | undefined {
  return (
    courses.find((course) => course.language?.toLowerCase() === "java") ??
    courses.find((course) => course.title?.toLowerCase().includes("java"))
  );
}

/** Récupère les chapitres et exercices du cours Java depuis course-service. */
export async function fetchJavaChapters(): Promise<JavaChapter[]> {
  const courses = await fetchCourses();
  const javaCourse = findJavaCourse(courses);
  if (!javaCourse) {
    throw new Error("Cours Java introuvable dans course-service.");
  }
  const chapters = await getJson<JavaChapter[]>(`/courses/${javaCourse.id}/chapters`);
  return chapters.map((chapter) => ({ ...chapter, rows: chapter.rows ?? [] }));
}

/** Récupère un exercice complet (page d'exercice) par son slug, depuis course_db. */
export function fetchExerciseBySlug(slug: string): Promise<ExerciseDto> {
  return getJson<ExerciseDto>(`/exercises/slug/${encodeURIComponent(slug)}`);
}

/** Liste tous les exercices enregistrés dans course_db. */
export function fetchExercises(): Promise<ExerciseDto[]> {
  return getJson<ExerciseDto[]>("/exercises");
}
