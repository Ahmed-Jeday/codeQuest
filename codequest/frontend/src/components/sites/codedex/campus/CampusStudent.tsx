import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import type { AuthUser } from "../auth/authApi";
import CampusIcon from "./CampusIcons";
import CampusHeader, {
  CampusBackground,
  CampusErrorCard,
  CampusFooter,
  CampusToast,
  useCampusToast,
} from "./CampusChrome";
import CampusStudentRoom from "./CampusStudentRoom";
import { fetchStudentRooms, joinRoom } from "./campusApi";
import type { StudentRoom } from "./campusApi";
import { clampPercent, firstName, formatPercent } from "./campusUtils";

function RoomCardsSkeleton() {
  return (
    <div className="campus-room-grid" aria-hidden="true">
      {[0, 1, 2, 3].map((item) => (
        <div key={item} className="campus-skeleton campus-skeleton-card" />
      ))}
    </div>
  );
}

/** Tableau de bord de l'élève : salles rejointes, code d'inscription et progression. */
export default function CampusStudent({
  user,
  onLogout,
}: {
  user: AuthUser;
  onLogout: () => void;
}) {
  const [rooms, setRooms] = useState<StudentRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [activeRoom, setActiveRoom] = useState<StudentRoom | null>(null);
  const [joinCode, setJoinCode] = useState("");
  const [joinError, setJoinError] = useState("");
  const [joining, setJoining] = useState(false);
  const { toast, showToast } = useCampusToast();

  const loadRooms = useCallback(
    async (showSpinner = false): Promise<StudentRoom[]> => {
      if (showSpinner) setLoading(true);
      try {
        const data = await fetchStudentRooms(user.id);
        setRooms(data);
        setLoadError("");
        return data;
      } catch (err) {
        setLoadError(err instanceof Error ? err.message : "Impossible de charger tes salles.");
        return [];
      } finally {
        if (showSpinner) setLoading(false);
      }
    },
    [user.id],
  );

  useEffect(() => {
    void loadRooms(true);
  }, [loadRooms]);

  const stats = useMemo(() => {
    const completed = rooms.reduce((sum, room) => sum + (room.completedExercises || 0), 0);
    const total = rooms.reduce((sum, room) => sum + (room.totalExercises || 0), 0);
    const avgScore =
      rooms.length > 0
        ? rooms.reduce((sum, room) => sum + (room.score || 0), 0) / rooms.length
        : 0;
    return { completed, total, avgScore: Math.round(avgScore * 100) / 100 };
  }, [rooms]);

  const handleJoin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (joining) return;
    if (joinCode.length !== 6) {
      setJoinError("Le code doit contenir exactement 6 chiffres.");
      return;
    }
    setJoining(true);
    setJoinError("");
    const usedCode = joinCode;
    try {
      const joined = await joinRoom(user.id, usedCode);
      const updated = await loadRooms();
      setJoinCode("");
      showToast(`Salle rejointe : ${joined.roomName}`);
      const room =
        updated.find((item) => item.id === joined.roomId) ?? {
          id: joined.roomId,
          name: joined.roomName,
          code: usedCode,
          status: "ACTIVE",
          completedExercises: 0,
          totalExercises: 0,
          score: 0,
          progressPercent: 0,
        };
      setActiveRoom(room);
    } catch (err) {
      setJoinError(err instanceof Error ? err.message : "Impossible de rejoindre cette salle.");
    } finally {
      setJoining(false);
    }
  };

  if (activeRoom) {
    return (
      <div className="campus">
        <CampusBackground />
        <CampusHeader user={user} onHome={() => setActiveRoom(null)} onLogout={onLogout} />
        <main className="campus-shell">
          <CampusStudentRoom
            user={user}
            room={activeRoom}
            onBack={() => {
              setActiveRoom(null);
              void loadRooms();
            }}
            onProgress={() => {
              void loadRooms();
            }}
          />
          <CampusFooter />
        </main>
        <CampusToast message={toast} />
      </div>
    );
  }

  return (
    <div className="campus">
      <CampusBackground />
      <CampusHeader user={user} onHome={() => setActiveRoom(null)} onLogout={onLogout} />

      <main className="campus-shell">
        <section className="campus-hero">
          <div className="campus-hero-copy">
            <p className="campus-eyebrow">
              <CampusIcon name="student" size={14} />
              Espace élève
            </p>
            <h1>Prêt à coder, {firstName(user.name)} ?</h1>
            <p className="campus-hero-sub">
              Rejoins une salle avec le code à 6 chiffres de ton professeur, résous les exercices
              Java et suis ta progression en direct.
            </p>
          </div>
          <div className="campus-stats">
            <div className="campus-stat">
              <span className="campus-stat-icon is-blue">
                <CampusIcon name="book" size={18} />
              </span>
              <span className="campus-stat-value">{rooms.length}</span>
              <span className="campus-stat-label">Salles rejointes</span>
            </div>
            <div className="campus-stat">
              <span className="campus-stat-icon is-lime">
                <CampusIcon name="check" size={18} />
              </span>
              <span className="campus-stat-value">
                {stats.completed}/{stats.total}
              </span>
              <span className="campus-stat-label">Exercices validés</span>
            </div>
            <div className="campus-stat">
              <span className="campus-stat-icon is-yellow">
                <CampusIcon name="trophy" size={18} />
              </span>
              <span className="campus-stat-value">{formatPercent(stats.avgScore)}%</span>
              <span className="campus-stat-label">Score moyen</span>
            </div>
          </div>
        </section>

        <div className="campus-dashboard">
          <section className="campus-main-col">
            <div className="campus-section-head">
              <div>
                <p className="campus-eyebrow">
                  <CampusIcon name="book" size={13} />
                  Tableau de bord
                </p>
                <h2>Mes salles</h2>
              </div>
              <button
                type="button"
                className="campus-btn campus-btn-ghost campus-btn-sm"
                onClick={() => void loadRooms(true)}
                disabled={loading}
              >
                <CampusIcon name="refresh" size={13} />
                Actualiser
              </button>
            </div>

            {loading ? (
              <RoomCardsSkeleton />
            ) : loadError ? (
              <CampusErrorCard
                title="Impossible de charger tes salles"
                message={loadError}
                onRetry={() => void loadRooms(true)}
              />
            ) : rooms.length === 0 ? (
              <div className="campus-empty">
                <span className="campus-empty-icon">
                  <CampusIcon name="book" size={22} />
                </span>
                <h3>Aucune salle pour l&apos;instant</h3>
                <p>
                  Entre le code à 6 chiffres partagé par ton professeur pour rejoindre ta première
                  salle de classe.
                </p>
              </div>
            ) : (
              <div className="campus-room-grid">
                {rooms.map((room) => (
                  <article key={room.id} className="campus-card campus-room-card">
                    <div className="campus-room-top">
                      <span
                        className={`campus-status ${
                          room.status === "ACTIVE" ? "is-active" : "is-closed"
                        }`}
                      >
                        <i />
                        {room.status === "ACTIVE" ? "Active" : "Fermée"}
                      </span>
                      <span className="campus-room-code">Code {room.code}</span>
                    </div>
                    <h3>{room.name}</h3>
                    <div className="campus-progress-row">
                      <div className="campus-progress">
                        <span style={{ width: `${clampPercent(room.progressPercent)}%` }} />
                      </div>
                      <span className="campus-progress-val">
                        {formatPercent(room.progressPercent)}%
                      </span>
                    </div>
                    <div className="campus-room-meta">
                      <span>
                        <CampusIcon name="check" size={14} />
                        {room.completedExercises}/{room.totalExercises} exercices
                      </span>
                      <span>
                        <CampusIcon name="trophy" size={14} />
                        Score {formatPercent(room.score)}%
                      </span>
                    </div>
                    <button
                      type="button"
                      className="campus-btn campus-btn-blue campus-btn-block"
                      onClick={() => setActiveRoom(room)}
                    >
                      Ouvrir la salle
                      <CampusIcon name="arrowRight" size={15} />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className="campus-side">
            <form className="campus-card campus-join-card" onSubmit={handleJoin}>
              <div className="campus-card-head">
                <span className="campus-card-icon campus-icon-blue">
                  <CampusIcon name="plus" size={19} />
                </span>
                <div>
                  <h2>Rejoindre une salle</h2>
                  <p>Entre le code à 6 chiffres partagé par ton professeur.</p>
                </div>
              </div>
              <label className="campus-label" htmlFor="campus-join-code">
                Code de la salle
              </label>
              <input
                id="campus-join-code"
                className="campus-code-input"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                maxLength={6}
                placeholder="000000"
                value={joinCode}
                onChange={(event) => {
                  setJoinCode(event.target.value.replace(/\D/g, "").slice(0, 6));
                  if (joinError) setJoinError("");
                }}
              />
              {joinError ? (
                <p className="campus-alert campus-alert-error" role="alert">
                  <CampusIcon name="warning" size={15} />
                  <span>{joinError}</span>
                </p>
              ) : null}
              <button
                type="submit"
                className="campus-btn campus-btn-primary campus-btn-block campus-join-submit"
                disabled={joining || joinCode.length !== 6}
              >
                {joining ? (
                  "Connexion…"
                ) : (
                  <>
                    <CampusIcon name="arrowRight" size={15} />
                    Rejoindre la salle
                  </>
                )}
              </button>
              <p className="campus-hint">
                Le code comporte toujours 6 chiffres. Demande-le à ton professeur s&apos;il te
                manque.
              </p>
            </form>

            <div className="campus-card campus-steps-card">
              <h3>Comment ça marche ?</h3>
              <ol className="campus-steps">
                <li>
                  <span className="campus-step-num">1</span>
                  <div>
                    <strong>Reçois le code</strong>
                    <p>Ton professeur crée la salle et partage un code à 6 chiffres.</p>
                  </div>
                </li>
                <li>
                  <span className="campus-step-num">2</span>
                  <div>
                    <strong>Rejoins la salle</strong>
                    <p>Entre le code ci-dessus pour débloquer les exercices choisis.</p>
                  </div>
                </li>
                <li>
                  <span className="campus-step-num">3</span>
                  <div>
                    <strong>Code et progresse</strong>
                    <p>Soumets tes réponses et suis tes points et ta progression.</p>
                  </div>
                </li>
              </ol>
            </div>
          </aside>
        </div>

        <CampusFooter />
      </main>

      <CampusToast message={toast} />
    </div>
  );
}
