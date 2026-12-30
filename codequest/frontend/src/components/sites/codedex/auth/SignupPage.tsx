import { useCallback, useState, type ChangeEvent, type CSSProperties, type FormEvent } from "react";
import Footer from "../Footer";
import Header from "../Header";
import "../codedex.css";
import "../custom.css";
import { Link, useNavigate } from "react-router-dom";
import SaleBanner from "../SaleBanner";
import { AUTH_STYLES } from "./authStyles";
import { registerUser, saveAuthUser } from "./authApi";

export interface SignupForm {
  Nickname: string;
  email: string;
  password: string;
}

interface SignupPageProps {
  onSubmit?: (form: SignupForm) => void;
  onSocial?: (provider: string) => void;
}

const CLOSED_BANNER_STYLE = { "--butter-bar-height": "0px" } as CSSProperties;

export default function SignupPage({ onSubmit, onSocial }: SignupPageProps) {
  const navigate = useNavigate();
  const [bannerOpen, setBannerOpen] = useState(true);
  const [form, setForm] = useState<SignupForm>({ Nickname: "", email: "", password: "" });
  const [show, setShow] = useState(false);
  const [role, setRole] = useState<"STUDENT" | "PROFESSOR">("STUDENT");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const closeBanner = useCallback(() => setBannerOpen(false), []);

  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    if (!form.Nickname.trim()) return setError("Enter a nickname.");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Enter a valid email address.");
    if (form.password.length < 8) return setError("Password must be at least 8 characters long.");
    setError("");
    setSubmitting(true);
    try {
      // `user-service` attend `name` (et non `Nickname`) et un `role`.
      const user = await registerUser({
        name: form.Nickname.trim(),
        email: form.email.trim(),
        password: form.password,
        role,
      });
      saveAuthUser(user);
      onSubmit?.(form);
      navigate(role === "PROFESSOR" ? "/campus" : "/home");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign up failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="su codedex" style={bannerOpen ? undefined : CLOSED_BANNER_STYLE}>
      <SaleBanner open={bannerOpen} onClose={closeBanner} />

      <style>{AUTH_STYLES}</style>

      <header className="su-header">
        <Header onOpenSearch={() => {}} onOpenMenu={() => {}} />
      </header>

      <main className="su-main">
        <h1 className="su-hello">Create an account to save your progress</h1>

        <div className="su-card">
          <div className="su-social">
            {["Google", "GitHub"].map((p) => (
              <button key={p} type="button" className="su-pixel" onClick={() => onSocial?.(p)}>
                {p}
              </button>
            ))}
          </div>

          <div className="su-or">or</div>

          <form onSubmit={submit} noValidate>
            <div className="su-field">
              <input
                name="Nickname"
                type="text"
                placeholder="Nickname"
                aria-label="Nickname"
                autoComplete="nickname"
                value={form.Nickname}
                onChange={change}
              />
            </div>
            <div className="su-field">
              <input
                name="email"
                type="email"
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                value={form.email}
                onChange={change}
              />
            </div>

            <div
              role="group"
              aria-label="Role"
              style={{ display: "flex", gap: "0.5rem", marginBottom: "0.875rem", width: "100%" }}
            >
              {(
                [
                  { value: "STUDENT", label: "Élève" },
                  { value: "PROFESSOR", label: "Professeur" },
                ] as const
              ).map((option) => {
                const active = role === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    className="su-pixel"
                    aria-pressed={active}
                    onClick={() => setRole(option.value)}
                    style={
                      active
                        ? {
                            background: "#facc15",
                            borderColor: "#facc15",
                            color: "#0f172a",
                          }
                        : undefined
                    }
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="su-field">
              <input
                name="password"
                type={show ? "text" : "password"}
                placeholder="Password"
                aria-label="Password"
                autoComplete="new-password"
                value={form.password}
                onChange={change}
              />
              <button type="button" className="su-eye" onClick={() => setShow(!show)}>
                {show ? "Hide" : "Show"}
              </button>
            </div>
            {error && <p className="su-error" role="alert">{error}</p>}
            <button type="submit" className="su-pixel su-submit" disabled={submitting}>
              {submitting ? "Signing up…" : "Sign up for free"}
            </button>
          </form>

          <p className="su-small">
            By signing up, you agree to the <a href="#terms">terms</a>.
          </p>
          <p className="su-small">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </main>
      <footer className="su-footer">
        <Footer />
      </footer>
    </div>
  );
}
