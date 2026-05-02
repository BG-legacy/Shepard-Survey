"use client";

import { useEffect, useState } from "react";
import { CandleIcon } from "../CandleIcon";

type Props = {
  onUnlock: (password: string) => void;
};

const STORAGE_KEY = "shepherd:dashboard:password";

export function PasswordGate({ onUnlock }: Props) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // If a password was saved in this browser before, try it silently.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      verify(saved, /* silent */ true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function verify(value: string, silent = false) {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/responses?password=${encodeURIComponent(value)}`, {
        method: "GET",
        cache: "no-store",
      });
      if (res.status === 401) {
        if (!silent) setError("That password didn't work.");
        window.sessionStorage.removeItem(STORAGE_KEY);
        return;
      }
      if (!res.ok) {
        if (!silent) setError("Could not reach the server.");
        return;
      }
      window.sessionStorage.setItem(STORAGE_KEY, value);
      onUnlock(value);
    } catch {
      if (!silent) setError("Could not reach the server.");
    } finally {
      setSubmitting(false);
    }
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    verify(password);
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <form onSubmit={onSubmit} className="shepherd-card w-full max-w-sm p-7 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <CandleIcon size={36} />
          <div>
            <h1 className="font-display text-xl text-gold-primary leading-tight">Shepherd Dashboard</h1>
            <p className="text-xs text-ink-secondary">Enter the password to view responses.</p>
          </div>
        </div>
        <label className="block">
          <span className="text-xs uppercase tracking-widest text-gold-primary">Password</span>
          <input
            type="password"
            autoFocus
            autoComplete="current-password"
            className="shepherd-input mt-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </label>
        {error && (
          <p className="mt-3 rounded-md border border-rose-700/40 bg-rose-900/20 px-3 py-2 text-sm text-rose-200">
            {error}
          </p>
        )}
        <button type="submit" disabled={submitting || !password} className="shepherd-button-primary mt-5">
          {submitting ? "Checking…" : "Unlock dashboard"}
        </button>
      </form>
    </main>
  );
}
