import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import type { AuthUser } from "../auth/authApi";
import { fetchExercises } from "../courseApi";
import type { ExerciseDto } from "../courseApi";
import CampusIcon from "./CampusIcons";
import CampusHeader, {
  CampusBackground,
  CampusErrorCard,
  CampusFooter,
  CampusToast,
  useCampusToast,
} from "./CampusChrome";
import CampusProfessorRoom from "./CampusProfessorRoom";
import {
  createRoom,
  fetchProfessorRooms,
  isSelectableExercise,
} from "./campusApi";
import type { ProfessorRoom, RoomCreated } from "./campusApi";
import { copyToClipboard, firstName } from "./campusUtils";

function RoomCardsSkeleton() {
  return (
    <div className="campus-room-grid" aria-hidden="true">
      {[0, 1, 2, 3].map((item) => (
        <div key={item} className="campus-skeleton campus-skeleton-card" />
      ))}
    </div>
  );
}

/** Tableau de bord du professeur : création de salles, codes et suivi des classes. */
export default function CampusProfessor({
  user,
  onLogout,
}: {
  user: AuthUser;
  onLogout: () => void;
}) {
  const [rooms, setRooms] = useState<ProfessorRoom[]>([]);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [roomsError, setRoomsError] = useState("");

  const [catalog, setCatalog] = useState<ExerciseDto[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [catalogError, setCatalogError] = useState("");

  const [name, setName] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [createError, setCreateError] = useState("");
  const [creating, setCreating] = useState(false);
  const [createdRoom, setCreatedRoom] = useState<RoomCreated | null>(null);

  const [activeRoom, setActiveRoom] = useState<ProfessorRoom | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const copyTimer = useRef<number | null>(null);
  const { toast, showToast } = useCampusToast();

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const loadRooms = useCallback(
    async (showSpinner = false): Promise<ProfessorRoom[]> => {
      if (showSpinner) setLoadingRooms(true);
      try {
        const data = await fetchProfessorRooms(user.id);
        setRooms(data);
        setRoomsError("");
        return data;
      } catch (err) {
        setRoomsError(err instanceof Error ? err.message : "Impossible de charger vos salles.");
        return [];
      } finally {
        if (showSpinner) setLoadingRooms(false);
      }
    },
    [user.id],
  );

  const loadCatalog = useCallback(async () => {
    setLoadingCatalog(true);
    setCatalogError("");
    try {
      const all = await fetchExercises();
      const available = all
        .filter(isSelectableExercise)
        .sort((a, b) => a.id - b.id);
      setCatalog(available);
    } catch (err) {
      setCatalogError(
        err instanceof Error
          ? err.message
          : "Impossible de charger les exercices depuis course-service.",
      );
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    void loadRooms(true);
    void loadCatalog();
  }, [loadRooms, loadCatalog]);

  const filteredCatalog = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return catalog;
    return catalog.filter((exercise) => {
      const haystack = `${exercise.title ?? ""} ${exercise.label ?? ""} ${exercise.slug ?? ""}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [catalog, search]);

  const stats = useMemo(() => {
    const students = rooms.reduce((sum, room) => sum + (room.studentsCount || 0), 0);
    const exercises = rooms.reduce((sum, room) => sum + (room.exerciseCount || 0), 0);
    return { students, exercises };
  }, [rooms]);

  const toggleExercise = (exerciseId: number) => {
    setSelectedIds((previous) =>
      previous.includes(exerciseId)
        ? previous.filter((id) => id !== exerciseId)
        : [...previous, exerciseId],
    );
    if (createError) setCreateError("");
  };

  const copyCode = async (code: string) => {
    const ok = await copyToClipboard(code);
    if (!ok) {
      showToast("Copie impossible — sélectionne le code manuellement.");
      return;
    }
    setCopiedCode(code);
    showToast(`Code ${code} copié !`);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopiedCode(null), 1800);
  };

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (creating) return;
    const trimmedName = name.trim();
    if (!trimmedName) {
      setCreateError("Donne un nom à la salle.");
      return;
    }
    if (selectedIds.length === 0) {
      setCreateError("Choisis au moins un exercice pour la salle.");
      return;
    }
    setCreating(true);
    setCreateError("");
    try {
      const created = await createRoom(user.id, trimmedName, selectedIds);
      setCreatedRoom(created);
      setName("");
      setSelectedIds([]);
      setSearch("");
      showToast(`Salle « ${created.name} » créée !`);
      await loadRooms();
    } catch (err) {
      setCreateError(err instanceof Error ? err.message : "Impossible de créer la salle.");
    } finally {
      setCreating(false);
    }
  };

  const openCreatedRoom = () => {
    if (!createdRoom) return;
    const existing = rooms.find((room) => room.id === createdRoom.id);
    setActiveRoom(
      existing ?? {
        id: createdRoom.id,
        name: createdRoom.name,
        code: createdRoom.code,
        status: createdRoom.status,
        studentsCount: 0,
        exerciseCount: createdRoom.exerciseCount,
      },
    );
    setCreatedRoom(null);
  };

  if (activeRoom) {
    return (
      <div className="campus">
        <CampusBackground />
        <CampusHeader
          user={user}
          onHome={() => {
            setActiveRoom(null);
            void loadRooms();
          }}
          onLogout={onLogout}
        />
        <main className="campus-shell">
          <CampusProfessorRoom
            room={activeRoom}
            onBack={() => {
              setActiveRoom(null);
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
              <CampusIcon name="teacher" size={14} />
              Espace professeur
            </p>
            <h1>Bonjour, {firstName(user.name)} !</h1>
            <p className="campus-hero-sub">
              Créez une salle en quelques clics, sélectionnez les exercices Java et partagez le
              code à 6 chiffres avec vos élèves.
            </p>
          </div>
          <div className="campus-stats">
            <div className="campus-stat">
              <span className="campus-stat-icon is-yellow">
                <CampusIcon name="book" size={18} />
              </span>
              <span className="campus-stat-value">{rooms.length}</span>
              <span className="campus-stat-label">Mes salles</span>
            </div>
            <div className="campus-stat">
              <span className="campus-stat-icon is-blue">
                <CampusIcon name="users" size={18} />
              </span>
              <span className="campus-stat-value">{stats.students}</span>
              <span className="campus-stat-label">Élèves inscrits</span>
            </div>
            <div className="campus-stat">
              <span className="campus-stat-icon is-lime">
                <CampusIcon name="code" size={18} />
              </span>
              <span className="campus-stat-value">{stats.exercises}</span>
              <span className="campus-stat-label">Exercices assignés</span>
            </div>
          </div>
        </section>

        <div className="campus-dashboard is-prof">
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
                disabled={loadingRooms}
              >
                <CampusIcon name="refresh" size={13} />
                Actualiser
              </button>
            </div>

            {loadingRooms ? (
              <RoomCardsSkeleton />
            ) : roomsError ? (
              <CampusErrorCard
                title="Impossible de charger vos salles"
                message={roomsError}
                onRetry={() => void loadRooms(true)}
              />
            ) : rooms.length === 0 ? (
              <div className="campus-empty">
                <span className="campus-empty-icon">
                  <CampusIcon name="teacher" size={22} />
                </span>
                <h3>Vous n&apos;avez pas encore créé de salle</h3>
                <p>
                  Utilisez le formulaire « Créer une salle » pour choisir un nom, sélectionner des
                  exercices Java et obtenir un code à 6 chiffres à partager avec vos élèves.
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
                    <div className="campus-room-meta-grid">
                      <div className="campus-room-metric">
                        <span className="campus-metric-icon is-blue">
                          <CampusIcon name="users" size={16} />
                        </span>
                        <div>
                          <strong>{room.studentsCount}</strong>
                          <small>élève{room.studentsCount > 1 ? "s" : ""}</small>
                        </div>
                      </div>
                      <div className="campus-room-metric">
                        <span className="campus-metric-icon is-yellow">
                          <CampusIcon name="book" size={16} />
                        </span>
                        <div>
                          <strong>{room.exerciseCount}</strong>
                          <small>exercice{room.exerciseCount > 1 ? "s" : ""}</small>
                        </div>
                      </div>
                    </div>
                    <div className="campus-room-code-row">
                      <span className="campus-code-label">Code à partager</span>
                      <button
                        type="button"
                        className="campus-copy-chip"
                        onClick={() => void copyCode(room.code)}
                        title="Copier le code"
                      >
                        <span>{room.code}</span>
                        <CampusIcon name={copiedCode === room.code ? "check" : "copy"} size={14} />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="campus-btn campus-btn-blue campus-btn-block"
                      onClick={() => setActiveRoom(room)}
                    >
                      Voir les résultats
                      <CampusIcon name="arrowRight" size={15} />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className="campus-side">
            {createdRoom ? (
              <div className="campus-card campus-created-card">
                <button
                  type="button"
                  className="campus-close-btn"
                  onClick={() => setCreatedRoom(null)}
                  aria-label="Fermer"
                >
                  <CampusIcon name="close" size={15} />
                </button>
                <span className="campus-created-icon">
                  <CampusIcon name="spark" size={24} />
                </span>
                <p className="campus-eyebrow">Salle créée !</p>
                <h2>{createdRoom.name}</h2>
                <p>Partagez ce code à 6 chiffres avec vos élèves :</p>
                <button
                  type="button"
                  className="campus-big-code"
                  onClick={() => void copyCode(createdRoom.code)}
                  title="Copier le code"
                >
                  <span>{createdRoom.code}</span>
                  <CampusIcon name={copiedCode === createdRoom.code ? "check" : "copy"} size={18} />
                </button>
                <p className="campus-hint" style={{ marginTop: 10 }}>
                  Cliquez sur le code pour le copier.
                </p>
                <div className="campus-created-actions">
                  <button type="button" className="campus-btn campus-btn-primary" onClick={openCreatedRoom}>
                    Voir la salle
                  </button>
                  <button
                    type="button"
                    className="campus-btn campus-btn-dark"
                    onClick={() => setCreatedRoom(null)}
                  >
                    Nouvelle salle
                  </button>
                </div>
              </div>
            ) : (
              <form className="campus-card campus-create-card" onSubmit={handleCreate}>
                <div className="campus-card-head">
                  <span className="campus-card-icon campus-icon-yellow">
                    <CampusIcon name="plus" size={19} />
                  </span>
                  <div>
                    <h2>Créer une salle</h2>
                    <p>Choisissez un nom et les exercices à proposer à vos élèves.</p>
                  </div>
                </div>

                <label className="campus-label" htmlFor="campus-room-name">
                  Nom de la salle
                </label>
                <input
                  id="campus-room-name"
                  className="campus-input"
                  type="text"
                  maxLength={80}
                  placeholder="Ex. Java débutant — Groupe A"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (createError) setCreateError("");
                  }}
                />

                <div className="campus-picker-head">
                  <label className="campus-label" htmlFor="campus-exercise-search">
                    Exercices
                    <span className="campus-count-pill">
                      {selectedIds.length} sélectionné{selectedIds.length > 1 ? "s" : ""}
                    </span>
                  </label>
                  <div className="campus-search">
                    <CampusIcon name="search" size={15} />
                    <input
                      id="campus-exercise-search"
                      type="search"
                      placeholder="Rechercher un exercice…"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                    />
                  </div>
                </div>

                <div className="campus-picker">
                  {loadingCatalog ? (
                    <div aria-hidden="true" style={{ padding: 6 }}>
                      {[0, 1, 2, 3, 4].map((item) => (
                        <div
                          key={item}
                          className="campus-skeleton campus-skeleton-line"
                          style={{ height: 34, marginBottom: 4 }}
                        />
                      ))}
                    </div>
                  ) : catalogError ? (
                    <div className="campus-picker-message">
                      <span>{catalogError}</span>
                      <button
                        type="button"
                        className="campus-btn campus-btn-dark campus-btn-xs"
                        onClick={() => void loadCatalog()}
                      >
                        <CampusIcon name="refresh" size={12} />
                        Réessayer
                      </button>
                    </div>
                  ) : filteredCatalog.length === 0 ? (
                    <div className="campus-picker-message">
                      <span>Aucun exercice ne correspond à ta recherche.</span>
                    </div>
                  ) : (
                    filteredCatalog.map((exercise) => {
                      const checked = selectedIds.includes(exercise.id);
                      return (
                        <label
                          key={exercise.id}
                          className={`campus-pick-row ${checked ? "is-checked" : ""}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleExercise(exercise.id)}
                          />
                          <span className="campus-pick-check">
                            <CampusIcon name="check" size={12} strokeWidth={3} />
                          </span>
                          <span className="campus-pick-text">
                            <strong>{exercise.title ?? exercise.label ?? `Exercice ${exercise.id}`}</strong>
                            <small>
                              {exercise.label ?? `Exercice ${exercise.id}`} · {exercise.xpReward || 10} XP
                            </small>
                          </span>
                        </label>
                      );
                    })
                  )}
                </div>

                {selectedIds.length > 0 ? (
                  <div className="campus-selected-chips" aria-label="Exercices sélectionnés">
                    {selectedIds.map((id) => {
                      const exercise = catalog.find((item) => item.id === id);
                      if (!exercise) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          className="campus-chip"
                          onClick={() => toggleExercise(id)}
                          title="Retirer cet exercice"
                        >
                          <span>{exercise.title ?? `Exercice ${id}`}</span>
                          <CampusIcon name="close" size={11} />
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                {createError ? (
                  <p className="campus-alert campus-alert-error" role="alert">
                    <CampusIcon name="warning" size={15} />
                    <span>{createError}</span>
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="campus-btn campus-btn-primary campus-btn-block campus-create-submit"
                  disabled={creating || !name.trim() || selectedIds.length === 0}
                >
                  {creating ? (
                    "Création en cours…"
                  ) : (
                    <>
                      <CampusIcon name="plus" size={15} />
                      Créer la salle
                    </>
                  )}
                </button>
                <p className="campus-hint">
                  Un code unique à 6 chiffres sera généré automatiquement.
                </p>
              </form>
            )}

            <div className="campus-card campus-steps-card">
              <h3>Comment ça marche ?</h3>
              <ol className="campus-steps">
                <li>
                  <span className="campus-step-num">1</span>
                  <div>
                    <strong>Créez la salle</strong>
                    <p>Choisissez un nom et les exercices parmi le catalogue Java.</p>
                  </div>
                </li>
                <li>
                  <span className="campus-step-num">2</span>
                  <div>
                    <strong>Partagez le code</strong>
                    <p>Vos élèves rejoignent la salle avec le code à 6 chiffres.</p>
                  </div>
                </li>
                <li>
                  <span className="campus-step-num">3</span>
                  <div>
                    <strong>Suivez les résultats</strong>
                    <p>Consultez la progression et les scores de toute la classe.</p>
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
