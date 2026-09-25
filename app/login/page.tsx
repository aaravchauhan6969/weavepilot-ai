"use client";

import { FormEvent, useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Sparkles,
} from "lucide-react";

import GoogleAuthButton from "@/components/GoogleAuthButton";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.error || "Invalid email or password.");
        return;
      }

      window.location.href = "/dashboard";
    } catch (error) {
      console.error("Login request failed:", error);
      setError("Unable to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  }
async function handleGoogleLogin(credential: string) {
  console.log("🔥 1. GOOGLE CALLBACK RECEIVED");

  try {
    setGoogleLoading(true);
    setError("");

    console.log("🔥 2. SENDING GOOGLE TOKEN");

    const response = await fetch("/api/auth/google", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        credential,
        action: "login",
      }),
    });

    console.log("🔥 3. API STATUS:", response.status);

    const data = await response.json();

    console.log("🔥 4. GOOGLE API RESPONSE:", data);

    if (!response.ok || !data.success) {
      setError(data.error || "Google login failed.");
      return;
    }

    console.log("🔥 5. REDIRECTING");

    window.location.href = "/dashboard";
  } catch (error) {
    console.error("🔥 GOOGLE LOGIN ERROR:", error);
    setError("Something went wrong while signing in with Google.");
  } finally {
    setGoogleLoading(false);
  }
}
  
  return (
    <main className="min-h-screen bg-[#f7f5f0]">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">

        {/* LEFT BRAND PANEL */}
        <section className="relative hidden overflow-hidden bg-[#211d2b] lg:flex">

          {/* Background glow */}
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#5b4bb7]/30 blur-3xl" />

          <div className="absolute -bottom-40 -right-20 h-[500px] w-[500px] rounded-full bg-[#5b4bb7]/20 blur-3xl" />

          {/* Weave pattern */}
          <div className="absolute inset-0 opacity-[0.06]">
            <WeavePattern />
          </div>

          <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5b4bb7] shadow-lg shadow-black/20">
                <WeaveMark />
              </div>

              <div>
                <div className="text-lg font-semibold tracking-tight text-white">
                  WeavePilot
                </div>

                <div className="text-xs font-medium text-white/45">
                  AI Business Copilot
                </div>
              </div>
            </Link>

            {/* Main message */}
            <div className="max-w-xl">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white/70">
                <Sparkles className="h-3.5 w-3.5 text-[#b7aaff]" />
                Welcome back to your AI workspace
              </div>

              <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-white xl:text-6xl">
                Your craft deserves a smarter business.
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-white/55">
                Manage products, discover buyers, create quotations, understand
                demand, and make better business decisions with your AI copilot.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <LoginBenefit text="AI-powered business insights" />
                <LoginBenefit text="Smart buyer discovery" />
                <LoginBenefit text="Voice-first assistance" />
                <LoginBenefit text="Photo-powered product tools" />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-white/35">
              <span>Built for artisans & craft businesses</span>
              <span>Powered by AI</span>
            </div>

          </div>
        </section>

        {/* RIGHT LOGIN PANEL */}
        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">

          <div className="w-full max-w-md">

            {/* Mobile logo */}
            <div className="mb-10 flex items-center justify-between lg:hidden">

              <Link href="/" className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5b4bb7]">
                  <WeaveMark />
                </div>

                <div>
                  <div className="font-semibold tracking-tight text-[#211d2b]">
                    WeavePilot
                  </div>

                  <div className="text-[11px] font-medium text-[#211d2b]/40">
                    AI Business Copilot
                  </div>
                </div>

              </Link>

              <Link
                href="/signup"
                className="text-sm font-semibold text-[#5b4bb7]"
              >
                Sign up
              </Link>

            </div>

            {/* Heading */}
            <div className="mb-8">

              <p className="mb-3 text-sm font-semibold text-[#5b4bb7]">
                Welcome back
              </p>

              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#211d2b] sm:text-4xl">
                Sign in to WeavePilot
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#211d2b]/50">
                Continue managing your craft business with your AI copilot.
              </p>

            </div>

            {/* GOOGLE LOGIN */}
            <div className="mb-6">

              <div
                className={
                  googleLoading
                    ? "pointer-events-none opacity-60"
                    : ""
                }
              >
                <GoogleAuthButton
                  onSuccess={handleGoogleLogin}
                  onError={setError}
                />
              </div>

              {googleLoading && (
                <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium text-[#211d2b]/50">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#5b4bb7]" />
                  Signing in with Google...
                </div>
              )}

            </div>

            {/* Divider */}
            <div className="my-7 flex items-center gap-4">

              <div className="h-px flex-1 bg-[#e3dfd6]" />

              <span className="text-xs font-medium text-[#211d2b]/30">
                OR
              </span>

              <div className="h-px flex-1 bg-[#e3dfd6]" />

            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#211d2b]"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-13 w-full rounded-xl border border-[#e3dfd6] bg-white px-4 text-sm text-[#211d2b] outline-none transition placeholder:text-[#211d2b]/30 focus:border-[#5b4bb7] focus:ring-4 focus:ring-[#5b4bb7]/10"
                />

              </div>

              {/* Password */}
              <div>

                <div className="mb-2 flex items-center justify-between">

                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-[#211d2b]"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-xs font-semibold text-[#5b4bb7] hover:underline"
                    onClick={() =>
                      setError("Password reset will be available soon.")
                    }
                  >
                    Forgot password?
                  </button>

                </div>

                <div className="relative">

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="h-13 w-full rounded-xl border border-[#e3dfd6] bg-white px-4 pr-12 text-sm text-[#211d2b] outline-none transition placeholder:text-[#211d2b]/30 focus:border-[#5b4bb7] focus:ring-4 focus:ring-[#5b4bb7]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#211d2b]/35 transition hover:bg-[#f7f5f0] hover:text-[#211d2b]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4.5 w-4.5" />
                    ) : (
                      <Eye className="h-4.5 w-4.5" />
                    )}
                  </button>

                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {error}
                </div>
              )}

              {/* Login button */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="group flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#5b4bb7] px-5 text-sm font-semibold text-white shadow-lg shadow-[#5b4bb7]/20 transition hover:bg-[#4f40a8] hover:shadow-xl hover:shadow-[#5b4bb7]/25 disabled:cursor-not-allowed disabled:opacity-70"
              >

                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}

              </button>

            </form>

            {/* Divider */}
            <div className="my-7 flex items-center gap-4">

              <div className="h-px flex-1 bg-[#e3dfd6]" />

              <span className="text-xs font-medium text-[#211d2b]/30">
                New to WeavePilot?
              </span>

              <div className="h-px flex-1 bg-[#e3dfd6]" />

            </div>

            {/* Signup */}
            <Link
              href="/signup"
              className="flex h-13 w-full items-center justify-center rounded-xl border border-[#dcd7cc] bg-white text-sm font-semibold text-[#211d2b] transition hover:border-[#5b4bb7]/40 hover:bg-[#faf9fc]"
            >
              Create a new account
            </Link>

            {/* Security note */}
            <div className="mt-8 flex items-start gap-3 rounded-xl bg-[#eeecf8] px-4 py-3.5">

              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5b4bb7]" />

              <p className="text-xs leading-5 text-[#211d2b]/55">
                Your password is securely hashed and your login session is
                protected with an authentication token.
              </p>

            </div>

            <p className="mt-8 text-center text-xs text-[#211d2b]/30">
              © 2026 WeavePilot AI. Built for better craft businesses.
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}

function LoginBenefit({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5">
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#a99cff]" />
      <span className="text-sm text-white/65">{text}</span>
    </div>
  );
}

/* ORIGINAL LOGO — UNCHANGED */
function WeaveMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 34 32"
      fill="none"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 3 L27 16 L16 29 L5 16 Z"
        stroke="white"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <path
        d="M16 3 V29 M5 16 H27"
        stroke="white"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function WeavePattern() {
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 600 600"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="weave"
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 15 C15 0 45 0 60 15 C45 30 15 30 0 15Z"
            fill="none"
            stroke="white"
            strokeWidth="1"
          />

          <path
            d="M0 45 C15 30 45 30 60 45 C45 60 15 60 0 45Z"
            fill="none"
            stroke="white"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#weave)" />
    </svg>
  );
}

