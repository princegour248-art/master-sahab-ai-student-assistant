import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon, LogoMark } from "./ui";
import {
  AUTH_CONFIG,
  AuthError,
  login,
  passwordStrength,
  redirectToDashboard,
  register,
  validators,
} from "../auth/authService";

export type AuthMode = "login" | "signup";

interface Props {
  mode: AuthMode;
  onModeChange: (m: AuthMode) => void;
  onClose: () => void;
}

type Errors = Partial<Record<"fullName" | "email" | "password" | "confirmPassword", string>>;

export default function AuthModal({ mode, onModeChange, onClose }: Props) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [alert, setAlert] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const isLogin = mode === "login";

  // Focus management, ESC to close, lock scroll, focus trap
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    firstFieldRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && modalRef.current) {
        const f = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [onClose]);

  // Reset state on mode switch
  useEffect(() => {
    setErrors({});
    setAlert(null);
    setPassword("");
    setConfirm("");
    setTimeout(() => firstFieldRef.current?.focus(), 30);
  }, [mode]);

  const validate = (): boolean => {
    const next: Errors = {};
    if (!isLogin) next.fullName = validators.fullName(fullName) || undefined;
    next.email = validators.email(email) || undefined;
    next.password = validators.password(password, !isLogin) || undefined;
    if (!isLogin) next.confirmPassword = validators.confirmPassword(confirm, password) || undefined;
    Object.keys(next).forEach((k) => next[k as keyof Errors] === undefined && delete next[k as keyof Errors]);
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAlert(null);
    if (!validate()) return;
    setLoading(true);
    try {
      if (isLogin) {
        await login({ email, password, remember });
        setAlert({ type: "success", text: "Welcome back! Redirecting to your dashboard…" });
        setTimeout(redirectToDashboard, 500);
      } else {
        const result = await register({ fullName, email, password });
        const goDashboard =
          AUTH_CONFIG.REDIRECT_AFTER_REGISTER === "dashboard" ||
          (AUTH_CONFIG.REDIRECT_AFTER_REGISTER === "auto" && Boolean(result.token));
        if (goDashboard) {
          setAlert({ type: "success", text: "Account created! Taking you to your dashboard…" });
          setTimeout(redirectToDashboard, 500);
        } else {
          onModeChange("login");
          setAlert({ type: "success", text: "Account created successfully. Please log in to continue." });
        }
      }
    } catch (err) {
      const msg = err instanceof AuthError ? err.message : "Something went wrong. Please try again.";
      if (err instanceof AuthError && err.field) setErrors((p) => ({ ...p, [err.field as string]: msg }));
      else setAlert({ type: "error", text: msg });
    } finally {
      setLoading(false);
    }
  };

  const strength = passwordStrength(password);

  return (
    <div className="auth-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={modalRef}
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
      >
        <button type="button" className="auth-close" onClick={onClose} aria-label="Close dialog">
          <Icon.Close />
        </button>

        <div className="auth-head">
          <LogoMark />
          <h2 id="auth-title">{isLogin ? "Welcome back" : "Create your account"}</h2>
          <p>{isLogin ? "Log in to continue your study journey." : "Start learning smarter with your AI assistant."}</p>
        </div>

        <div className="auth-tabs" role="tablist" aria-label="Authentication">
          <button type="button" role="tab" aria-selected={isLogin} onClick={() => onModeChange("login")}>
            Login
          </button>
          <button type="button" role="tab" aria-selected={!isLogin} onClick={() => onModeChange("signup")}>
            Sign Up
          </button>
        </div>

        {alert && (
          <div className={`form-alert ${alert.type}`} role={alert.type === "error" ? "alert" : "status"}>
            {alert.type === "error" ? <Icon.Alert /> : <Icon.Check />}
            <span>{alert.text}</span>
          </div>
        )}

        <form onSubmit={onSubmit} noValidate>
          {!isLogin && (
            <Field id="fullName" label="Full Name" error={errors.fullName}>
              <input
                ref={firstFieldRef}
                id="fullName"
                className="input"
                type="text"
                autoComplete="name"
                placeholder="Alex Johnson"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
              />
            </Field>
          )}

          <Field id="email" label="Email" error={errors.email}>
            <input
              ref={isLogin ? firstFieldRef : undefined}
              id="email"
              className="input"
              type="email"
              autoComplete="email"
              placeholder="you@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </Field>

          <Field id="password" label="Password" error={errors.password}>
            <div className="input-wrap">
              <input
                id="password"
                className="input has-toggle"
                type={showPw ? "text" : "password"}
                autoComplete={isLogin ? "current-password" : "new-password"}
                placeholder={isLogin ? "Your password" : "At least 8 characters"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? "password-error" : undefined}
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? "Hide password" : "Show password"}
                aria-pressed={showPw}
              >
                {showPw ? <Icon.EyeOff /> : <Icon.Eye />}
              </button>
            </div>
            {!isLogin && password && (
              <div className="strength" aria-label={`Password strength ${strength} of 4`}>
                {[1, 2, 3, 4].map((n) => (
                  <i key={n} className={n <= strength ? "on" : ""} />
                ))}
              </div>
            )}
          </Field>

          {!isLogin && (
            <Field id="confirmPassword" label="Confirm Password" error={errors.confirmPassword}>
              <div className="input-wrap">
                <input
                  id="confirmPassword"
                  className="input has-toggle"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={errors.confirmPassword ? "confirmPassword-error" : undefined}
                />
                <button
                  type="button"
                  className="pw-toggle"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                  aria-pressed={showConfirm}
                >
                  {showConfirm ? <Icon.EyeOff /> : <Icon.Eye />}
                </button>
              </div>
            </Field>
          )}

          {isLogin && (
            <div className="field-row">
              <label className="check">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                Remember me
              </label>
              <button
                type="button"
                className="link"
                onClick={() =>
                  setAlert({
                    type: "success",
                    text: "Password reset will be available once the backend reset endpoint is connected.",
                  })
                }
              >
                Forgot password?
              </button>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>
            {loading ? <span className="spinner" aria-hidden="true" /> : null}
            {loading ? "Please wait…" : isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button type="button" className="link" onClick={() => onModeChange(isLogin ? "signup" : "login")}>
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
        {!isLogin && (
          <p className="auth-terms">
            By creating an account you agree to our <a className="link" href="#terms">Terms</a> and{" "}
            <a className="link" href="#privacy">Privacy Policy</a>.
          </p>
        )}
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p className="field-error" id={`${id}-error`} role="alert">
          <Icon.Alert /> {error}
        </p>
      )}
    </div>
  );
}
