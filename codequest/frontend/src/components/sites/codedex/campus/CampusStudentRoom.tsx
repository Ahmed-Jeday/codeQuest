import { useCallback, useEffect, useMemo, useState } from "react";
import CodeEditor from "../CodeEditor/CodeEditor";
import type { AuthUser } from "../auth/authApi";
import CampusIcon from "./CampusIcons";
import { fetchRoomExercises, fetchStudentResults, submitExercise } from "./campusApi";
import type { RoomExercise, StudentResults, StudentRoom, SubmissionResult } from "./campusApi";
import { clampPercent, formatPercent } from "./campusUtils";

/** Espace de travail d'un élève dans une salle : liste d'exercices + éditeur + soumission. */
export default function CampusStudentRoom({
  user,
  room,
  onBack,
  onProgress,
}: {
  user: AuthUser;
  room: StudentRoom;
  onBack: () => void;
  onProgress?: () => void;
}) {
  const [exercises, setExercises] = useState<RoomExercise[]>([]);
  const [results, setResults] = useState<StudentResults | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [revision, setRevision] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [feedback, setFeedback] = useState<SubmissionResult | null>(null);

  const load = useCallback(
    async (showSpinner = true) => {
      if (showSpinner) setLoading(true);
      setError("");
      try {
        const [roomExercises, studentResults] = await Promise.all([
          fetchRoomExercises(room.id),
          fetchStudentResults(room.id, user.id),
        ]);
        setExercises(roomExercises);
        setResults(studentResults);
        setSelectedId((current) => {
          if (current !== null && roomExercises.some((e) => e.exerciseId === current)) {
            return current;
          }
          const passedIds = new Set(
            studentResults.submissions.filter((s) => s.passed).map((s) => s.exerciseId),
          );
          const firstTodo = roomExercises.find((e) => !passedIds.has(e.exerciseId));
          return (firstTodo ?? roomExercises[0])?.exerciseId ?? null;
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Impossible de charger cette salle.");
      } finally {
        setLoading(false);
      }
    },
    [room.id, user.id],
  );

  useEffect(() => {
    void load(true);
  }, [load]);

  const selectedExercise = useMemo(
    () => exercises.find((e) => e.exerciseId === selectedId) ?? null,
    [exercises, selectedId],
  );
  const selectedIndex = exercises.findIndex((e) => e.exerciseId === selectedId);
  const selectedSubmission = results?.submissions.find((s) => s.exerciseId === selectedId);

  const completed = results?.completedExercises ?? room.completedExercises;
  const total = results?.totalExercises ?? room.totalExercises;
  const progressPercent = results?.progressPercent ?? room.progressPercent;
  const score = results?.score ?? room.score;

  const code =
    selectedExercise && selectedId !== null
      ? drafts[selectedId] !== undefined
        ? drafts[selectedId]
        : selectedExercise.starterCode
      : "";

  const updateCode = (value: string) => {
    if (selectedId === null) return;
    setDrafts((previous) => ({ ...previous, [selectedId]: value }));
  };

  const resetCode = () => {
    if (selectedId === null) return;
    setDrafts((previous) => {
      const next = { ...previous };
      delete next[selectedId];
      return next;
    });
    setRevision((value) => value + 1);
    setFeedback(null);
    setSubmitError("");
  };

  const selectExercise = (exerciseId: number) => {
    setSelectedId(exerciseId);
    setFeedback(null);
    setSubmitError("");
  };

  const handleSubmit = async () => {
    if (!selectedExercise || submitting) return;
    if (!code.trim()) {
      setSubmitError("Écris ton code avant de soumettre ta réponse.");
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      const result = await submitExercise(room.id, user.id, selectedExercise.exerciseId, code);
      setFeedback(result);
      const fresh = await fetchStudentResults(room.id, user.id);
      setResults(fresh);
      onProgress?.();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "La soumission a échoué. Réessaie.");
    } finally {
      setSubmitting(false);
    }
  };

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
          <span className="campus-room-code">Code {room.code}</span>
        </div>
      </div>

      {loading ? (
        <div className="campus-card">
          <div className="campus-skeleton campus-skeleton-line" style={{ width: "35%", height: 16 }} />
          <div className="campus-skeleton campus-skeleton-line" style={{ width: "100%", height: 14, marginTop: 18 }} />
          <div className="campus-skeleton" style={{ width: "100%", height: 280, marginTop: 22 }} />
        </div>
      ) : error ? (
        <div className="campus-card campus-error-card">
          <span className="campus-empty-icon"><CampusIcon name="warning" size={22} /></span>
          <h3>Impossible de charger la salle</h3>
          <p>{error}</p>
          <button type="button" className="campus-btn campus-btn-primary" onClick={() => void load(true)}>
            <CampusIcon name="refresh" size={14} />
            Réessayer
          </button>
        </div>
      ) : (
        <>
          <div className="campus-card campus-room-summary">
            <div className="campus-summary-block" style={{ flex: "2 1 300px" }}>
              <p className="campus-summary-label">Ta progression dans la salle</p>
              <div className="campus-progress-row">
                <div className="campus-progress is-blue">
                  <span style={{ width: `${clampPercent(progressPercent)}%` }} />
                </div>
                <span className="campus-progress-val">{formatPercent(progressPercent)}%</span>
              </div>
            </div>
            <div className="campus-summary-metrics">
              <div className="campus-summary-metric">
                <strong>{completed} / {total}</strong>
                <small>Exercices validés</small>
              </div>
              <div className="campus-summary-metric">
                <strong>{formatPercent(score)}%</strong>
                <small>Score</small>
              </div>
            </div>
          </div>

          {total > 0 && completed === total ? (
            <div className="campus-complete-banner">
              <CampusIcon name="trophy" size={18} />
              <span>Tous les exercices de cette salle sont validés. Beau travail !</span>
            </div>
          ) : null}

          {exercises.length === 0 ? (
            <div className="campus-card campus-empty">
              <span className="campus-empty-icon"><CampusIcon name="book" size={22} /></span>
              <h3>Aucun exercice dans cette salle</h3>
              <p>Ton professeur n'a pas encore ajouté d'exercice. Reviens un peu plus tard.</p>
            </div>
          ) : (
            <div className="campus-workspace">
              <aside className="campus-card campus-exercise-list" aria-label="Exercices de la salle">
                <div className="campus-list-head">
                  <h3>Exercices</h3>
                  <span>{completed}/{total}</span>
                </div>
                {exercises.map((exercise, index) => {
                  const submission = results?.submissions.find(
                    (s) => s.exerciseId === exercise.exerciseId,
                  );
                  const passed = Boolean(submission?.passed);
                  const selected = exercise.exerciseId === selectedId;
                  return (
                    <button
                      key={exercise.exerciseId}
                      type="button"
                      className={[
                        "campus-exercise-item",
                        selected ? "is-selected" : "",
                        passed ? "is-passed" : "",
                      ].join(" ")}
                      onClick={() => selectExercise(exercise.exerciseId)}
                    >
                      <span className="campus-exercise-num">{String(index + 1).padStart(2, "0")}</span>
                      <span className="campus-exercise-info">
                        <strong>{exercise.title || `Exercice ${index + 1}`}</strong>
                        <small>{exercise.points} pts {passed ? "· validé" : "· à faire"}</small>
                      </span>
                      <span className="campus-exercise-status">
                        <CampusIcon name={passed ? "check" : "chevronRight"} size={16} />
                      </span>
                    </button>
                  );
                })}
              </aside>

              <div className="campus-card campus-workspace-main">
                {selectedExercise ? (
                  <>
                    <div className="campus-card-head">
                      <div>
                        <p className="campus-eyebrow">
                          Exercice {String(selectedIndex + 1).padStart(2, "0")} · {selectedExercise.points} points
                        </p>
                        <h2>{selectedExercise.title || `Exercice ${selectedIndex + 1}`}</h2>
                      </div>
                      {selectedSubmission?.passed ? (
                        <span className="campus-badge campus-badge-success">
                          <CampusIcon name="check" size={13} />
                          Validé
                        </span>
                      ) : null}
                    </div>

                    <div className="campus-question">
                      <p>{selectedExercise.question}</p>
                    </div>

                    <div className="campus-editor-head">
                      <span className="campus-editor-tab">
                        <span className="campus-tab-dot" />
                        Main.java
                      </span>
                      <button
                        type="button"
                        className="campus-btn campus-btn-dark campus-btn-xs"
                        onClick={resetCode}
                        disabled={submitting}
                      >
                        <CampusIcon name="refresh" size={13} />
                        Réinitialiser
                      </button>
                    </div>
                    <div className="campus-editor-wrap">
                      <CodeEditor
                        key={`${selectedExercise.exerciseId}-${revision}`}
                        initialCode={code}
                        onCodeChange={updateCode}
                        readOnly={submitting}
                      />
                    </div>

                    {submitError ? (
                      <p className="campus-alert campus-alert-error" role="alert">
                        <CampusIcon name="warning" size={15} />
                        <span>{submitError}</span>
                      </p>
                    ) : null}

                    {feedback && feedback.exerciseId === selectedExercise.exerciseId ? (
                      <div
                        className={`campus-result-banner ${feedback.passed ? "is-success" : "is-fail"}`}
                        role="status"
                      >
                        <span className="campus-result-icon">
                          <CampusIcon name={feedback.passed ? "check" : "close"} size={18} />
                        </span>
                        <div>
                          <strong>{feedback.passed ? "Exercice validé !" : "Pas encore validé"}</strong>
                          <p>
                            {feedback.passed
                              ? `+${feedback.score} / ${feedback.maxScore} points — progression de la salle : ${formatPercent(feedback.progressPercent)}%.`
                              : `0 / ${feedback.maxScore} points. Vérifie ton code puis réessaie.`}
                          </p>
                        </div>
                      </div>
                    ) : null}

                    <div className="campus-editor-actions">
                      <p className="campus-hint">
                        Ton code est corrigé automatiquement par CodeQuest Assessment.
                      </p>
                      <button
                        type="button"
                        className="campus-btn campus-btn-primary"
                        onClick={() => void handleSubmit()}
                        disabled={submitting}
                      >
                        {submitting ? (
                          "Correction en cours…"
                        ) : (
                          <>
                            <CampusIcon name="play" size={14} />
                            Soumettre la réponse
                          </>
                        )}
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="campus-empty">
                    <span className="campus-empty-icon"><CampusIcon name="code" size={22} /></span>
                    <h3>Sélectionne un exercice</h3>
                    <p>Choisis un exercice dans la liste pour afficher son énoncé et commencer à coder.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
