import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import CampusIcon from "./CampusIcons";
import { CampusErrorCard, useCampusToast } from "./CampusChrome";
import { fetchRoomExercises, fetchRoomResults } from "./campusApi";
import type { ProfessorRoom, RoomExercise, RoomStudentResult } from "./campusApi";
import { clampPercent, copyToClipboard, formatPercent, initials, scoreTone } from "./campusUtils";

/** Vue professeur d'une salle : résultats de tous les élèves + exercices assignés. */
export default function CampusProfessorRoom({
  room,
  onBack,
}: {
  room: ProfessorRoom;
  onBack: () => void;
}) {
  const [exercises, setExercises] = useState<RoomExercise[]>([]);
  const [results, setResults] = useState<RoomStudentResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);
  const { toast, showToast } = useCampusToast();

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const load = useCallback(
    async (showSpinner = true) => {
      if (showSpinner) setLoading(true);
      else setRefreshing(true);
      setError("");
      try {
        const [roomExercises, roomResults] = await Promise.all([
          fetchRoomExercises(room.id),
          fetchRoomResults(room.id),
        ]);
        setExercises(roomExercises);
        setResults(roomResults);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Impossible de charger les résultats.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [room.id],
  );

  useEffect(() => {
    void load(true);
  }, [load]);

  const copyCode = async () => {
    const ok = await copyToClipboard(room.code);
    if (!ok) {
      showToast("Copie impossible — sélectionne le code manuellement.");
      return;
    }
    setCopied(true);
    showToast(`Code ${room.code} copié !`);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const summary = useMemo(() => {
    const totalStudents = loading ? room.studentsCount : results.length;
    const exerciseCount = exercises.length || room.exerciseCount;
    const maxPoints = exercises.reduce((sum, exercise) => sum + (exercise.points || 0), 0);
    const avgScore =
      results.length > 0
        ? Math.round((results.reduce((sum, result) => sum + result.score, 0) / results.length) * 100) /
          100
        : 0;
    return { totalStudents, exerciseCount, maxPoints, avgScore };
  }, [exercises, loading, results, room.exerciseCount, room.studentsCount]);

  return (
    <section className="campus-room-view">
      <div className="campus-room-bar">
        <div className="campus-room-bar-left">
          <button type="button" className="campus-btn campus-btn-ghost campus-btn-sm" onClick={onBack}>
            <CampusIcon name="arrowLeft" size={14} />
            Mes salles
          </button>
          <div>
            <p className="campus-eyebrow" style={{ marginBottom: 6 }}>Salle de classe</p>
            <h1>{room.name}</h1>
          </div>
        </div>
        <div className="campus-room-bar-meta">
          <span className={`campus-status ${room.status === "ACTIVE" ? "is-active" : "is-closed"}`}>
            <i />
            {room.status === "ACTIVE" ? "Active" : "Fermée"}
          </span>
          <button
            type="button"
            className="campus-copy-chip"
            onClick={() => void copyCode()}
            title="Copier le code de la salle"
          >
            Code {room.code}
            <CampusIcon name={copied ? "check" : "copy"} size={14} />
          </button>
        </div>
      </div>

      <div className="campus-card campus-room-summary">
        <div className="campus-summary-block" style={{ flex: "2 1 280px" }}>
          <p className="campus-summary-label">Code à partager avec les élèves</p>
          <div className="campus-share-code-row">
            <button
              type="button"
              className="campus-share-code"
              onClick={() => void copyCode()}
              title="Copier le code"
            >
              {room.code}
              <CampusIcon name={copied ? "check" : "copy"} size={16} />
            </button>
            <p className="campus-hint" style={{ margin: 0 }}>
              Les élèves rejoignent la salle avec ce code à 6 chiffres.
            </p>
          </div>
        </div>
        <div className="campus-summary-metrics">
          <div className="campus-summary-metric">
            <strong>{summary.totalStudents}</strong>
            <small>Élèves inscrits</small>
          </div>
          <div className="campus-summary-metric">
            <strong>{summary.exerciseCount}</strong>
            <small>Exercices</small>
          </div>
          <div className="campus-summary-metric">
            <strong>{formatPercent(summary.avgScore)}%</strong>
            <small>Score moyen</small>
          </div>
        </div>
      </div>

      <section className="campus-card campus-results-card">
        <div className="campus-section-head" style={{ marginBottom: 16 }}>
          <div>
            <p className="campus-eyebrow">
              <CampusIcon name="users" size={13} />
              Suivi de la classe
            </p>
            <h2>Résultats des élèves</h2>
          </div>
          <button
            type="button"
            className="campus-btn campus-btn-ghost campus-btn-sm"
            onClick={() => void load(false)}
            disabled={refreshing || loading}
          >
            <CampusIcon name="refresh" size={13} />
            {refreshing ? "Actualisation…" : "Actualiser"}
          </button>
        </div>

        {loading ? (
          <div aria-hidden="true">
            {[0, 1, 2].map((item) => (
              <div key={item} className="campus-skeleton campus-skeleton-line" style={{ height: 44, marginBottom: 10 }} />
            ))}
          </div>
        ) : error ? (
          <CampusErrorCard
            title="Impossible de charger les résultats"
            message={error}
            onRetry={() => void load(true)}
          />
        ) : results.length === 0 ? (
          <div className="campus-empty">
            <span className="campus-empty-icon">
              <CampusIcon name="users" size={22} />
            </span>
            <h3>Aucun élève n&apos;a encore rejoint la salle</h3>
            <p>
              Partage le code <strong>{room.code}</strong> à tes élèves. Leurs résultats et leur
              progression apparaîtront ici automatiquement.
            </p>
            <button type="button" className="campus-copy-chip" onClick={() => void copyCode()}>
              <span>{room.code}</span>
              <CampusIcon name={copied ? "check" : "copy"} size={14} />
              <span>Copier le code</span>
            </button>
          </div>
        ) : (
          <div className="campus-table-wrap">
            <table className="campus-table">
              <thead>
                <tr>
                  <th>Élève</th>
                  <th>Progression</th>
                  <th>Exercices</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result) => {
                  const displayName = result.studentName || `Élève #${result.studentId}`;
                  return (
                    <tr key={result.studentId}>
                      <td>
                        <div className="campus-student-cell">
                          <span className="campus-avatar">{initials(displayName)}</span>
                          <div>
                            <strong>{displayName}</strong>
                            <small>{result.studentName ? `ID ${result.studentId}` : "Nom indisponible"}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="campus-progress-row">
                          <div className="campus-progress is-blue">
                            <span style={{ width: `${clampPercent(result.progressPercent)}%` }} />
                          </div>
                          <span className="campus-progress-val">
                            {formatPercent(result.progressPercent)}%
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="campus-mono">
                          {result.completedExercises} / {result.totalExercises}
                        </span>
                      </td>
                      <td>
                        <span className={`campus-score-badge is-${scoreTone(result.score)}`}>
                          {formatPercent(result.score)}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="campus-card campus-room-exercises-card">
        <div className="campus-section-head" style={{ marginBottom: 14 }}>
          <div>
            <p className="campus-eyebrow">
              <CampusIcon name="book" size={13} />
              Programme de la salle
            </p>
            <h2>Exercices assignés</h2>
          </div>
          {summary.exerciseCount > 0 ? (
            <span className="campus-count-pill">
              {summary.exerciseCount} exercice{summary.exerciseCount > 1 ? "s" : ""} · {summary.maxPoints} points max
            </span>
          ) : null}
        </div>

        {loading ? (
          <div aria-hidden="true">
            {[0, 1, 2].map((item) => (
              <div key={item} className="campus-skeleton campus-skeleton-line" style={{ height: 58, marginBottom: 10 }} />
            ))}
          </div>
        ) : error ? (
          <p className="campus-hint" style={{ margin: 0 }}>
            Les exercices n&apos;ont pas pu être chargés.
          </p>
        ) : exercises.length === 0 ? (
          <div className="campus-empty">
            <span className="campus-empty-icon">
              <CampusIcon name="book" size={22} />
            </span>
            <h3>Aucun exercice dans cette salle</h3>
            <p>Crée une nouvelle salle pour assigner des exercices à tes élèves.</p>
          </div>
        ) : (
          <div className="campus-exercise-catalog">
            {exercises.map((exercise, index) => (
              <article key={exercise.exerciseId} className="campus-catalog-item">
                <span className="campus-exercise-num">{String(index + 1).padStart(2, "0")}</span>
                <div className="campus-catalog-text">
                  <h3>{exercise.title || `Exercice ${index + 1}`}</h3>
                  <p>{exercise.question}</p>
                </div>
                <span className="campus-points-badge">{exercise.points} pts</span>
              </article>
            ))}
          </div>
        )}
      </section>

      {toast ? (
        <div className="campus-toast" role="status">
          <CampusIcon name="check" size={15} />
          <span>{toast}</span>
        </div>
      ) : null}
    </section>
  );
}
