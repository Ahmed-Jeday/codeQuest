import { useCallback, useState, type ChangeEvent, type CSSProperties, type FormEvent } from "react";
import Footer from "../Footer";
import Header from "../Header";
import "../codedex.css";
import "../custom.css";
import { Link } from "react-router-dom";
import SaleBanner from "../SaleBanner";
import { AUTH_STYLES } from "./authStyles";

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
  const [bannerOpen, setBannerOpen] = useState(true);
  const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const closeBanner = useCallback(() => setBannerOpen(false), []);

  const change = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Enter a valid email address.");
    if (!form.password) return setError("Enter your password.");
    setError("");
    onSubmit?.(form);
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
            <button type="submit" className="su-pixel su-submit">Sign in</button>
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
