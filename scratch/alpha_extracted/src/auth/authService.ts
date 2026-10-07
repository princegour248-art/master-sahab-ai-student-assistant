/**
 * authService.ts — authentication logic (no UI).
 *
 * Connect your backend here. The UI (AuthModal) only calls `login`, `register`
 * and reads `AuthError`. Nothing else needs to change when the API is wired up.
 *
 * Expected backend contract (adjust `parseResponse` if yours differs):
 *   POST {API_BASE}/auth/login     { email, password }            -> { token, user }
 *   POST {API_BASE}/auth/register  { fullName, email, password }  -> { token?, user }
 */

export const AUTH_CONFIG = {
  /** Base URL of the existing backend. Set VITE_API_BASE in .env to override. */
  API_BASE: (import.meta.env.VITE_API_BASE as string | undefined) ?? "/api",
  LOGIN_PATH: "/auth/login",
  REGISTER_PATH: "/auth/register",
  /** Where to send the user after a successful login. */
  DASHBOARD_URL: "/dashboard",
  /** If the backend returns a token on register, go straight to the dashboard; otherwise show login. */
  REDIRECT_AFTER_REGISTER: "auto" as "auto" | "dashboard" | "login",
  TOKEN_KEY: "asa_token",
  USER_KEY: "asa_user",
};

export interface AuthUser {
  id?: string;
  fullName?: string;
  email: string;
}
export interface AuthResult {
  token?: string;
  user: AuthUser;
}

export class AuthError extends Error {
  field?: "email" | "password" | "fullName" | "confirmPassword";
  constructor(message: string, field?: AuthError["field"]) {
    super(message);
    this.name = "AuthError";
    this.field = field;
  }
}

/* ---------------- Validation (shared by UI) ---------------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const validators = {
  fullName(v: string) {
    if (!v.trim()) return "Please enter your full name.";
    if (v.trim().length < 2) return "Name must be at least 2 characters.";
    return "";
  },
  email(v: string) {
    if (!v.trim()) return "Please enter your email address.";
    if (!EMAIL_RE.test(v.trim())) return "Enter a valid email address.";
    return "";
  },
  password(v: string, strict = false) {
    if (!v) return "Please enter your password.";
    if (strict && v.length < 8) return "Password must be at least 8 characters.";
    if (strict && !/[A-Za-z]/.test(v)) return "Include at least one letter.";
    if (strict && !/\d/.test(v)) return "Include at least one number.";
    return "";
  },
  confirmPassword(v: string, pw: string) {
    if (!v) return "Please confirm your password.";
    if (v !== pw) return "Passwords do not match.";
    return "";
  },
};

export function passwordStrength(pw: string): number {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

/* ---------------- Session helpers ---------------- */
export const session = {
  save(result: AuthResult) {
    if (result.token) localStorage.setItem(AUTH_CONFIG.TOKEN_KEY, result.token);
    localStorage.setItem(AUTH_CONFIG.USER_KEY, JSON.stringify(result.user));
  },
  token() {
    return localStorage.getItem(AUTH_CONFIG.TOKEN_KEY);
  },
  clear() {
    localStorage.removeItem(AUTH_CONFIG.TOKEN_KEY);
    localStorage.removeItem(AUTH_CONFIG.USER_KEY);
  },
  isAuthenticated() {
    return Boolean(localStorage.getItem(AUTH_CONFIG.TOKEN_KEY));
  },
};

/* ---------------- HTTP ---------------- */
async function post<T>(path: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${AUTH_CONFIG.API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      credentials: "include",
      body: JSON.stringify(body),
    });
  } catch {
    throw new AuthError("Unable to reach the server. Please check your connection and try again.");
  }

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json().catch(() => ({})) : {};

  if (!res.ok) {
    const msg =
      (data && (data.message || data.error || data.detail)) ||
      (res.status === 401 ? "Incorrect email or password." : null) ||
      (res.status === 409 ? "An account with this email already exists." : null) ||
      (res.status === 404 ? "Authentication service is not available yet. Connect the backend API in authService.ts." : null) ||
      `Request failed (${res.status}).`;
    throw new AuthError(String(msg));
  }
  return data as T;
}

function parseResponse(data: Record<string, unknown>, fallbackEmail: string): AuthResult {
  const token = (data.token ?? data.access_token ?? (data.session as { access_token?: string } | undefined)?.access_token) as
    | string
    | undefined;
  const rawUser = (data.user ?? data.data ?? {}) as Record<string, unknown>;
  return {
    token,
    user: {
      id: rawUser.id as string | undefined,
      fullName: (rawUser.fullName ?? rawUser.full_name ?? rawUser.name) as string | undefined,
      email: (rawUser.email as string | undefined) ?? fallbackEmail,
    },
  };
}

/* ---------------- Public API ---------------- */
export async function login(input: { email: string; password: string; remember: boolean }): Promise<AuthResult> {
  const data = await post<Record<string, unknown>>(AUTH_CONFIG.LOGIN_PATH, {
    email: input.email.trim(),
    password: input.password,
    remember: input.remember,
  });
  const result = parseResponse(data, input.email);
  session.save(result);
  return result;
}

export async function register(input: { fullName: string; email: string; password: string }): Promise<AuthResult> {
  const data = await post<Record<string, unknown>>(AUTH_CONFIG.REGISTER_PATH, {
    fullName: input.fullName.trim(),
    full_name: input.fullName.trim(),
    email: input.email.trim(),
    password: input.password,
  });
  const result = parseResponse(data, input.email);
  if (result.token) session.save(result);
  return result;
}

export function redirectToDashboard() {
  window.location.assign(AUTH_CONFIG.DASHBOARD_URL);
}
