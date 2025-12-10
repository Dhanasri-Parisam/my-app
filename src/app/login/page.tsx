// src/app/login/page.tsx
"use client";

import React, { useState, JSX } from "react";
import { useRouter } from "next/navigation";

type LoginForm = {
  email: string;
  password: string;
  remember?: boolean;
};

export default function LoginPage(): JSX.Element {
  const router = useRouter();

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
    remember: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function update<K extends keyof LoginForm>(key: K, value: LoginForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    // Basic front-end validation
    if (!form.email.trim() || !form.password) {
      setError("Please provide both email and password.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.message || "Login failed. Please try again.");
        setLoading(false);
        return;
      }

      // success: store token (example) and redirect
      if (data.token) {
        // store token in localStorage (or cookie via server)
        if (form.remember) {
          localStorage.setItem("token", data.token);
        } else {
          sessionStorage.setItem("token", data.token);
        }
      }

      // redirect to main page (change to /dashboard if you want)
      router.push("/");
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Welcome back</h1>
        <p style={styles.subtitle}>Sign in to continue to your account</p>

        <form onSubmit={submit} style={styles.form} noValidate>
          {error && <div style={styles.error}>{error}</div>}

          <label style={styles.label}>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@example.com"
              style={styles.input}
              autoComplete="email"
              required
            />
          </label>

          <label style={styles.label}>
            Password
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                placeholder="Enter your password"
                style={{ ...styles.input, paddingRight: 90 }}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                style={styles.showBtn}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          <div style={styles.row}>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(e) => update("remember", e.target.checked)}
              />{" "}
              Remember me
            </label>

            <a style={styles.link} href="/forgot-password">
              Forgot?
            </a>
          </div>

          <button
            type="submit"
            style={{
              ...styles.primaryBtn,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
            disabled={loading}
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div style={styles.divider}>or continue with</div>

        <div style={styles.socialRow}>
          <button
            type="button"
            style={styles.socialBtn}
            onClick={() => alert("Google flow (not implemented)")}
          >
            Continue with Google
          </button>
          <button
            type="button"
            style={styles.socialBtn}
            onClick={() => alert("GitHub flow (not implemented)")}
          >
            Continue with GitHub
          </button>
        </div>

        <p style={styles.footer}>
          Don’t have an account?{" "}
          <a href="/register" style={styles.link}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

/* Inline styles so it works even without Tailwind. Replace with your own classes if you prefer. */
const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    background:
      "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(236,72,153,0.04))",
    padding: 24,
  },
  card: {
    width: 420,
    maxWidth: "95%",
    background: "#fff",
    padding: 28,
    borderRadius: 12,
    boxShadow: "0 8px 30px rgba(2,6,23,0.08)",
    border: "1px solid rgba(15,23,42,0.04)",
  },
  title: { margin: 0, fontSize: 22, fontWeight: 700, color: "#0f172a" },
  subtitle: { marginTop: 6, marginBottom: 16, color: "#64748b", fontSize: 13 },
  form: { display: "grid", gap: 12, marginTop: 6 },
  label: { display: "block", fontSize: 13, color: "#0f172a" },
  input: {
    display: "block",
    width: "100%",
    marginTop: 6,
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #e6e9ef",
    fontSize: 14,
    outline: "none",
  },
  showBtn: {
    position: "absolute",
    right: 8,
    top: 8,
    height: 32,
    padding: "0 10px",
    borderRadius: 6,
    border: "none",
    background: "#eef2ff",
    cursor: "pointer",
    fontSize: 13,
  },
  row: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  checkboxLabel: { fontSize: 13, color: "#334155" },
  link: { color: "#4f46e5", textDecoration: "none", fontSize: 13 },
  primaryBtn: {
    marginTop: 6,
    padding: "10px 14px",
    borderRadius: 8,
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    fontWeight: 600,
    fontSize: 15,
  },
  divider: { textAlign: "center", marginTop: 12, marginBottom: 12, color: "#94a3b8", fontSize: 13 },
  socialRow: { display: "flex", gap: 8 },
  socialBtn: {
    flex: 1,
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid #e6e9ef",
    background: "#fff",
    cursor: "pointer",
    fontSize: 13,
  },
  footer: { marginTop: 12, textAlign: "center", color: "#64748b", fontSize: 13 },
  error: { color: "#b91c1c", background: "#fff5f5", padding: 8, borderRadius: 6 },
};
