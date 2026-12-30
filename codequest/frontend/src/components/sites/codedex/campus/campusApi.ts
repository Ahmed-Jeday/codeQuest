/**
 * Client HTTP pour l'API CodeCampus (`academic-service`, port 8086).
 *
 * En développement, Vite proxifie `/api/rooms` vers http://localhost:8086.
 * On peut aussi pointer directement vers le service avec
 * VITE_ACADEMIC_SERVICE_URL=http://localhost:8086/api/rooms.
 */
import type { ExerciseDto } from "../courseApi";

export interface RoomCreated {
  id: number;
  name: string;
  code: string;
  status: string;
  exerciseCount: number;
}

export interface ProfessorRoom {
  id: number;
  name: string;
  code: string;
  status: string;
  studentsCount: number;
  exerciseCount: number;
}

export interface StudentRoom {
  id: number;
  name: string;
  code: string;
  status: string;
  completedExercises: number;
  totalExercises: number;
  score: number;
  progressPercent: number;
}

export interface JoinRoomResult {
  roomId: number;
  roomName: string;
  message: string;
}

export interface RoomExercise {
  exerciseId: number;
  question: string;
  starterCode: string;
  points: number;
  position: number;
  title: string | null;
  slug: string | null;
}

export interface SubmissionResult {
  exerciseId: number;
  score: number;
  maxScore: number;
  passed: boolean;
  progressPercent: number;
}

export interface StudentSubmission {
  exerciseId: number;
  score: number;
  passed: boolean;
}

export interface StudentResults {
  roomId: number;
  roomName: string;
  studentId: number;
  completedExercises: number;
  totalExercises: number;
  score: number;
  progressPercent: number;
  submissions: StudentSubmission[];
}

export interface RoomStudentResult {
  studentId: number;
  studentName: string | null;
  completedExercises: number;
  totalExercises: number;
  score: number;
  progressPercent: number;
}

export class CampusApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "CampusApiError";
    this.status = status;
  }
}

const API_BASE = (import.meta.env.VITE_ACADEMIC_SERVICE_URL ?? "/api/rooms").replace(/\/+$/, "");

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: init?.body
        ? { "Content-Type": "application/json", ...(init.headers ?? {}) }
        : init?.headers,
    });
  } catch {
    throw new CampusApiError(
      "Impossible de joindre academic-service. Vérifiez qu'il est démarré sur http://localhost:8086.",
      0,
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
        : `Erreur academic-service (HTTP ${response.status}).`;
    throw new CampusApiError(message, response.status);
  }

  return data as T;
}

function post<T>(path: string, payload: unknown): Promise<T> {
  return request<T>(path, { method: "POST", body: JSON.stringify(payload) });
}

/** Crée une salle pour un professeur avec une liste d'exercices. */
export function createRoom(professorId: number, name: string, exerciseIds: number[]): Promise<RoomCreated> {
  return post<RoomCreated>("", { professorId, name, exerciseIds });
}

/** Liste les salles d'un professeur. */
export function fetchProfessorRooms(professorId: number): Promise<ProfessorRoom[]> {
  return request<ProfessorRoom[]>(`/professor/${professorId}`);
}

/** Liste les salles rejointes par un élève, avec sa progression. */
export function fetchStudentRooms(studentId: number): Promise<StudentRoom[]> {
  return request<StudentRoom[]>(`/student/${studentId}`);
}

/** Inscrit un élève à une salle via son code à 6 chiffres. */
export function joinRoom(studentId: number, code: string): Promise<JoinRoomResult> {
  return post<JoinRoomResult>("/join", { studentId, code });
}

/** Récupère les exercices d'une salle (enrichis par course-service). */
export function fetchRoomExercises(roomId: number): Promise<RoomExercise[]> {
  return request<RoomExercise[]>(`/${roomId}/exercises`);
}

/** Soumet une réponse pour un exercice d'une salle. */
export function submitExercise(
  roomId: number,
  studentId: number,
  exerciseId: number,
  answer: string,
): Promise<SubmissionResult> {
  return post<SubmissionResult>(`/${roomId}/submissions`, { studentId, exerciseId, answer });
}

/** Résultats d'un élève dans une salle. */
export function fetchStudentResults(roomId: number, studentId: number): Promise<StudentResults> {
  return request<StudentResults>(`/${roomId}/students/${studentId}/results`);
}

/** Résultats de tous les élèves d'une salle (vue professeur). */
export function fetchRoomResults(roomId: number): Promise<RoomStudentResult[]> {
  return request<RoomStudentResult[]>(`/${roomId}/results`);
}

/** Indique si un exercice du catalogue peut être proposé dans une salle. */
export function isSelectableExercise(exercise: ExerciseDto): boolean {
  return (
    Boolean(exercise.starterCode) &&
    Boolean(exercise.question) &&
    exercise.question !== "Complete chapter to unlock" &&
    exercise.title !== "Complete chapter to unlock"
  );
}
