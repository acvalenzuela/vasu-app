"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Language = "fi" | "en" | "sv";
type Role = "worker" | "parent";

const texts: Record<
  Language,
  {
    title: string;
    subtitle: string;
    email: string;
    password: string;
    roleLabel: string;
    worker: string;
    parent: string;
    languageLabel: string;
    loginButton: string;
  }
> = {
  fi: {
    title: "Tervetuloa VASU-sovellukseen",
    subtitle:
      "Kirjaudu sisään nähdäksesi ja päivittääksesi lapsen varhaiskasvatussuunnitelman.",
    email: "Sähköposti",
    password: "Salasana",
    roleLabel: "Rooli",
    worker: "Varhaiskasvatuksen työntekijä",
    parent: "Huoltaja / vanhempi",
    languageLabel: "Kieli",
    loginButton: "Kirjaudu sisään",
  },
  en: {
    title: "Welcome to the VASU App",
    subtitle:
      "Log in to view and update the child’s early childhood education plan.",
    email: "Email",
    password: "Password",
    roleLabel: "Role",
    worker: "Daycare worker",
    parent: "Parent / guardian",
    languageLabel: "Language",
    loginButton: "Log in",
  },
  sv: {
    title: "Välkommen till VASU‑appen",
    subtitle:
      "Logga in för att se och uppdatera barnets småbarnspedagogiska plan.",
    email: "E‑post",
    password: "Lösenord",
    roleLabel: "Roll",
    worker: "Dagvårdspersonal",
    parent: "Förälder / vårdnadshavare",
    languageLabel: "Språk",
    loginButton: "Logga in",
  },
};

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("en");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("parent");
  const [error, setError] = useState("");
  const router = useRouter();

  const t = texts[language];

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (typeof window !== "undefined") {
      window.localStorage.setItem("vasuEmail", email);
      window.localStorage.setItem("vasuRole", role);
      window.localStorage.setItem("vasuLanguage", language);
    }

    if (role === "worker") {
      router.push("/worker/dashboard");
    } else {
      router.push("/parent/dashboard");
    }
  };

  return (
    <main className="auth-main">
      <div className="auth-card">
        <h1 className="auth-title">{t.title}</h1>
        <p className="auth-subtitle">{t.subtitle}</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="language">{t.languageLabel}</label>
            <select
              id="language"
              value={language}
              onChange={(event) =>
                setLanguage(event.target.value as Language)
              }
            >
              <option value="fi">Suomi</option>
              <option value="en">English</option>
              <option value="sv">Svenska</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="email">{t.email}</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">{t.password}</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <fieldset className="form-group">
            <legend>{t.roleLabel}</legend>
            <div className="role-options">
              <label>
                <input
                  type="radio"
                  name="role"
                  value="parent"
                  checked={role === "parent"}
                  onChange={() => setRole("parent")}
                />
                <span>{t.parent}</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="worker"
                  checked={role === "worker"}
                  onChange={() => setRole("worker")}
                />
                <span>{t.worker}</span>
              </label>
            </div>
          </fieldset>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-button">
            {t.loginButton}
          </button>
        </form>
      </div>
    </main>
  );
}
