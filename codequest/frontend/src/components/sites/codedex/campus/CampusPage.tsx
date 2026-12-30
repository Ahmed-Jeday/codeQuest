import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearAuthUser, getAuthUser } from "../auth/authApi";
import type { AuthUser } from "../auth/authApi";
import CampusProfessor from "./CampusProfessor";
import CampusStudent from "./CampusStudent";
import CampusIcon from "./CampusIcons";
import { CampusBackground, CampusFooter } from "./CampusChrome";
import "./campus.css";

/** Écran d'accueil CodeCampus lorsque l'utilisateur n'est pas connecté. */
function CampusGate() {
  return (
    <div className="campus">
      <CampusBackground />

      <header className="campus-header">
        <div className="campus-header-inner">
          <Link className="campus-brand" to="/" style={{ textDecoration: "none" }}>
            <img
              src="/sites/codedex/images/coin-cropped.png"
              width={25}
              height={28}
              alt=""
              className="campus-brand-coin"
            />
            <span className="campus-brand-name">CodeCampus</span>
            <span className="campus-brand-tag">by CodeQuest</span>
          </Link>
          <div className="campus-header-right">
            <Link
              to="/"
              className="campus-btn campus-btn-ghost campus-btn-sm"
              style={{ textDecoration: "none" }}
            >
              <CampusIcon name="arrowLeft" size={14} />
              Retour à CodeQuest
            </Link>
          </div>
        </div>
      </header>

      <main className="campus-gate-wrap">
        <div className="campus-gate-copy">
          <p className="campus-eyebrow">
            <CampusIcon name="spark" size={15} />
            CodeCampus · Salles de classe virtuelles
          </p>
          <h1>
            La salle de classe,
            <br />
            <span>version code.</span>
          </h1>
          <p>
            Créée par votre professeur, rejointe avec un code à 6 chiffres : CodeCampus réunit
            élèves et professeurs autour des exercices Java, avec correction automatique et suivi
            de progression en temps réel.
          </p>

          <div className="campus-gate-actions">
            <Link to="/login" className="campus-btn campus-btn-primary" style={{ textDecoration: "none" }}>
              <CampusIcon name="student" size={15} />
              Se connecter
            </Link>
            <Link to="/signup" className="campus-btn campus-btn-dark" style={{ textDecoration: "none" }}>
              <CampusIcon name="plus" size={15} />
              Créer un compte
            </Link>
          </div>

          <div className="campus-gate-roles">
            <div className="campus-gate-role">
              <span className="campus-gate-role-icon campus-icon-blue">
                <CampusIcon name="student" size={18} />
              </span>
              <div>
                <h3>Élèves</h3>
                <p>Rejoignez une salle avec son code, codez dans l&apos;éditeur et suivez vos points.</p>
              </div>
            </div>
            <div className="campus-gate-role">
              <span className="campus-gate-role-icon campus-icon-yellow">
                <CampusIcon name="teacher" size={18} />
              </span>
              <div>
                <h3>Professeurs</h3>
                <p>Créez des salles, choisissez les exercices et suivez les résultats de la classe.</p>
              </div>
            </div>
          </div>

          <p className="campus-gate-note">
            Lors de l&apos;inscription, choisissez le rôle <strong>Student</strong> ou{" "}
            <strong>Professor</strong>.
          </p>
        </div>

        <div className="campus-gate-preview" aria-hidden="true">
          <div className="campus-preview-top">
            <span className="campus-preview-dots">
              <i />
              <i />
              <i />
            </span>
            <span>CodeCampus · Salle de classe</span>
          </div>
          <div className="campus-preview-body">
            <div className="campus-preview-row">
              <span className="campus-status is-active">
                <i />
                Active
              </span>
              <span className="campus-room-code">Java · 4 exercices</span>
            </div>
            <h3>Java débutant — Groupe A</h3>
            <p className="campus-preview-label">Progression de la classe</p>
            <div className="campus-progress-row">
              <div className="campus-progress is-blue">
                <span style={{ width: "66%" }} />
              </div>
              <span className="campus-progress-val">66%</span>
            </div>
            <div className="campus-preview-users">
              <div className="campus-preview-user">
                <span className="campus-avatar">AB</span>
                <span>
                  <strong>Amine B.</strong>
                  <small>3 / 4 exercices validés</small>
                </span>
                <span className="campus-score-badge is-high">75%</span>
              </div>
              <div className="campus-preview-user">
                <span className="campus-avatar">SF</span>
                <span>
                  <strong>Sarra F.</strong>
                  <small>2 / 4 exercices validés</small>
                </span>
                <span className="campus-score-badge is-mid">50%</span>
              </div>
            </div>
            <div className="campus-preview-code">
              <span className="campus-code-label">Code de la salle</span>
              <span className="campus-preview-code-value">428 913</span>
            </div>
          </div>
        </div>
      </main>

      <div className="campus-shell" style={{ paddingTop: 0 }}>
        <CampusFooter />
      </div>
    </div>
  );
}

/** Point d'entrée `/campus` : aiguille vers l'espace élève ou professeur selon le rôle. */
export default function CampusPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<AuthUser | null>(() => getAuthUser());

  const handleLogout = () => {
    clearAuthUser();
    setUser(null);
    navigate("/login");
  };

  if (!user) {
    return <CampusGate />;
  }

  const isProfessor = (user.role ?? "").toUpperCase() === "PROFESSOR";
  return isProfessor ? (
    <CampusProfessor user={user} onLogout={handleLogout} />
  ) : (
    <CampusStudent user={user} onLogout={handleLogout} />
  );
}
