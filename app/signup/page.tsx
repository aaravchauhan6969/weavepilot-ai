"use client";

import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import GoogleAuthButton from "@/components/GoogleAuthButton";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.error || "Unable to create account.");
        return;
      }

      setSuccess("Account created successfully!");

      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error(error);
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }
async function handleGoogleSignup(credential: string) {
  setError("");
  setSuccess("");
  setLoading(true);

  try {
    const response = await fetch("/api/auth/google", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        credential,
        action: "signup",
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      setError(data.error || "Google signup failed.");
      return;
    }

    window.location.href = "/dashboard";
  } catch (error) {
    console.error("Google signup request failed:", error);
    setError("Unable to connect with Google. Please try again.");
  } finally {
    setLoading(false);
  }
}
  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT BRAND PANEL */}

        <section className="relative hidden overflow-hidden bg-[#211d2b] lg:flex">
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#5143a5]/30 blur-3xl" />
          <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[#e7a84b]/10 blur-3xl" />

          <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">
            <Link href="/" className="flex items-center gap-2.5">
              <WeaveMark className="h-8 w-8 text-[#e7a84b]" />

              <span className="text-lg font-bold tracking-tight text-white">
                WeavePilot{" "}
                <span className="text-[#e7a84b]">AI</span>
              </span>
            </Link>

            <div className="max-w-lg">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-[#e7a84b]">
                <Sparkles className="h-3.5 w-3.5" />
                AI Business Copilot
              </div>

              <h1 className="mt-7 text-5xl font-bold leading-[1.05] tracking-[-0.04em] text-white xl:text-6xl">
                Build a smarter
                <br />
                business around
                <br />
                <span className="text-[#a79ce5]">your craft.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-7 text-white/50">
                One intelligent workspace for pricing, buyers, sales,
                inventory and business decisions.
              </p>

              <div className="mt-9 space-y-4">
                <SignupBenefit text="AI-powered business assistance" />
                <SignupBenefit text="Voice and photo-first workflows" />
                <SignupBenefit text="Built for India's artisan economy" />
              </div>
            </div>

            <p className="text-xs text-white/25">
              Empowering artisans to sell smarter, earn better and reach more
              buyers.
            </p>
          </div>
        </section>

        {/* SIGNUP PANEL */}

        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-md">
            {/* MOBILE BRAND */}

            <div className="mb-10 flex items-center justify-center lg:hidden">
              <Link href="/" className="flex items-center gap-2.5">
                <WeaveMark className="h-8 w-8 text-[#5143a5]" />

                <span className="text-lg font-bold tracking-tight text-[#211d2b]">
                  WeavePilot{" "}
                  <span className="text-[#d28b28]">AI</span>
                </span>
              </Link>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5143a5]/10 text-[#5143a5]">
                <Sparkles className="h-5 w-5" />
              </div>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#211d2b]">
                Create your account
              </h2>

              <p className="mt-2 text-sm text-stone-500">
                Start building a smarter artisan business.
              </p>
            </div>
            <div className="mt-8">
  <div className="flex justify-center">
    <GoogleAuthButton
      onSuccess={handleGoogleSignup}
      onError={setError}
    />
  </div>
</div>

<div className="my-6 flex items-center gap-4">
  <div className="h-px flex-1 bg-stone-200" />
  <span className="text-xs font-medium text-stone-400">OR</span>
  <div className="h-px flex-1 bg-stone-200" />
</div>
            <form onSubmit={handleSignup} className="mt-8 space-y-5">
              {/* NAME */}

              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-stone-700"
                >
                  Full name
                </label>

                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your name"
                  autoComplete="name"
                  className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-stone-400 focus:border-[#5143a5] focus:ring-4 focus:ring-[#5143a5]/10"
                  required
                />
              </div>

              {/* EMAIL */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-stone-700"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-stone-400 focus:border-[#5143a5] focus:ring-4 focus:ring-[#5143a5]/10"
                  required
                />
              </div>

              {/* PASSWORD */}

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-stone-700"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3.5 pr-12 text-sm outline-none transition placeholder:text-stone-400 focus:border-[#5143a5] focus:ring-4 focus:ring-[#5143a5]/10"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <p className="mt-2 text-xs text-stone-400">
                  Use at least 6 characters.
                </p>
              </div>

              {/* ERROR */}

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* SUCCESS */}

              {success && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {success}
                </div>
              )}

              {/* BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#211d2b] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-stone-900/10 transition hover:-translate-y-0.5 hover:bg-[#342e40] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-stone-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#5143a5] hover:underline"
              >
                Log in
              </Link>
            </p>

            <p className="mt-8 text-center text-[11px] leading-5 text-stone-400">
              By creating an account, you agree to use WeavePilot responsibly
              for your business.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

function SignupBenefit({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#e7a84b]" />
      <span className="text-sm text-white/60">{text}</span>
    </div>
  );
}

function WeaveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 3 L27 16 L16 29 L5 16 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M16 3 V29 M5 16 H27"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}