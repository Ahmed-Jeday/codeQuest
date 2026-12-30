import { useCallback, useEffect, useRef, useState } from "react";
import type { AuthUser } from "../auth/authApi";
import CampusIcon from "./CampusIcons";
import { initials } from "./campusUtils";

/** Décor de fond (grille pixel + halos) commun à tous les écrans CodeCampus. */
export function CampusBackground() {
  return (
    <div className="campus-bg" aria-hidden="true">
      <div className="campus-bg-grid" />
    </div>
  );
}

/** Carte d'erreur avec bouton « Réessayer ». */
export function CampusErrorCard({
  title,
  message,
  onRetry,
}: {
  title: string;
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="campus-card campus-error-card">
      <span className="campus-empty-icon campus-empty-icon-error">
        <CampusIcon name="warning" size={22} />
      </span>
      <h3>{title}</h3>
      <p>{message}</p>
      <button type="button" className="campus-btn campus-btn-primary" onClick={onRetry}>
        <CampusIcon name="refresh" size={14} />
        Réessayer
      </button>
    </div>
  );
}

/** Barre supérieure commune aux espaces élève et professeur. */
export default function CampusHeader({
  user,
  onHome,
  onLogout,
}: {
  user: AuthUser;
  onHome: () => void;
  onLogout: () => void;
}) {
  const isProfessor = (user.role ?? "").toUpperCase() === "PROFESSOR";

  return (
    <header className="campus-header">
      <div className="campus-header-inner">
        <button type="button" className="campus-brand" onClick={onHome} title="Retour au tableau de bord">
          <img
            src="/sites/codedex/images/coin-cropped.png"
            width={25}
            height={28}
            alt=""
            className="campus-brand-coin"
          />
          <span className="campus-brand-name">CodeCampus</span>
          <span className="campus-brand-tag">Espace {isProfessor ? "professeur" : "élève"}</span>
        </button>

        <div className="campus-header-right">
          <span className={`campus-role-pill ${isProfessor ? "is-prof" : "is-student"}`}>
            <CampusIcon name={isProfessor ? "teacher" : "student"} size={13} />
            {isProfessor ? "Professeur" : "Élève"}
          </span>
          <div className="campus-user-chip" title={user.email}>
            <span className="campus-avatar">{initials(user.name)}</span>
            <span className="campus-user-name">{user.name}</span>
          </div>
          <button type="button" className="campus-btn campus-btn-dark campus-btn-sm" onClick={onLogout}>
            <CampusIcon name="logout" size={14} />
            <span className="campus-btn-label">Déconnexion</span>
          </button>
        </div>
      </div>
    </header>
  );
}

/** Pied de page discret commun à tous les écrans CodeCampus. */
export function CampusFooter() {
  return (
    <footer className="campus-footer">
      <span>CodeCampus — salles de classe virtuelles Java</span>
      <span>Propulsé par CodeQuest Academic</span>
    </footer>
  );
}

/** Toast de confirmation affiché en bas de l'écran. */
export function CampusToast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="campus-toast" role="status">
      <CampusIcon name="check" size={15} />
      <span>{message}</span>
    </div>
  );
}

/** Petit hook pour afficher un toast pendant quelques secondes. */
export function useCampusToast() {
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  return { toast, showToast };
}
