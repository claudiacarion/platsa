"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("Fel e-postadress eller lösenord. Försök igen.");
      setLoading(false);
      return;
    }

    router.push("/");
    router.refresh();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md rounded-xl border border-gray bg-white p-8 shadow-sm sm:p-10">
        <div className="mb-8">
          <img src="/platsa_logo.png" height={50} width={50} className='mb-4'/>
          <h1 className="mb-2 text-3xl font-semibold text-brand">Välkommen till platsa<span className="text-primary-light">.</span></h1>
          <p className="text-base text-text-secondary">Logga in för att hantera föreningens parkeringsplatser.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-black">
              E-postadress
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="username"
              placeholder="namn@exempel.se"
              className="w-full rounded-lg border border-gray bg-white px-4 py-3 text-base text-black transition focus:border-primary"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-black">
              Lösenord
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="Ange ditt lösenord"
              className="w-full rounded-lg border border-gray bg-white px-4 py-3 text-base text-black transition focus:border-primary"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-danger-light px-4 py-3 text-sm text-danger-text">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-50">
            {loading ? "Loggar in..." : "Logga in"}
          </button>
        </form>

        <p className="mt-8 border-t border-gray pt-5 text-center text-sm text-text-secondary">
          Platsa – Digital parkeringshantering för BRF.
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
