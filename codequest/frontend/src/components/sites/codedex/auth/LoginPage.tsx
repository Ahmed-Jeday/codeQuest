import { useCallback, useState, type ChangeEvent, type CSSProperties, type FormEvent } from "react";
import Footer from "../Footer";
import Header from "../Header";
import "../codedex.css";
import "../custom.css";
import { Link, useNavigate } from "react-router-dom";
import SaleBanner from "../SaleBanner";
import { AUTH_STYLES } from "./authStyles";
import { loginUser, saveAuthUser } from "./authApi";

export interface LoginForm {
  email: string;
  password: string;
}

interface LoginPageProps {
  onSubmit?: (form: LoginForm) => void;
  onSocial?: (provider: string) => void;
}

const CLOSED_BANNER_STYLE = { "--butter-bar-height": "0px" } as CSSProperties;

export default function LoginPage({ onSubmit, onSocial }: LoginPageProps) {
  const navigate = useNavigate();
  const [bannerOpen, setBannerOpen] = useState(true);
  const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const closeBanner = useCallback(() => setBannerOpen(false), []);

  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Enter a valid email address.");
    if (!form.password) return setError("Enter your password.");
    setError("");
    setSubmitting(true);
    try {
      const user = await loginUser({ email: form.email.trim(), password: form.password });
      saveAuthUser(user);
      onSubmit?.(form);
      navigate((user.role ?? "").toUpperCase() === "PROFESSOR" ? "/campus" : "/home");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed. Please try again.");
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
        <h1 className="su-hello">Sign in to continue your coding adventure</h1>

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
                name="email"
                type="email"
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                value={form.email}
                onChange={change}
              />
            </div>

            <div className="su-field">
              <input
                name="password"
                type={show ? "text" : "password"}
                placeholder="Password"
                aria-label="Password"
                autoComplete="current-password"
                value={form.password}
                onChange={change}
              />
              <button type="button" className="su-eye" onClick={() => setShow(!show)}>
                {show ? "Hide" : "Show"}
              </button>
            </div>
            {error && <p className="su-error" role="alert">{error}</p>}
            <button type="submit" className="su-pixel su-submit" disabled={submitting}>
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="su-small">
            Don&apos;t have an account? <Link to="/signup">Sign up for free</Link>
          </p>
        </div>
      </main>
      <footer className="su-footer">
        <Footer />
      </footer>
    </div>
  );
}
