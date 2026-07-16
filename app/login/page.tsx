"use client";

import Link from "next/link";
import React, { useState, useEffect, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

const LoginForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  // Validation state
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const errorType = searchParams.get("error");
    const provider = searchParams.get("provider");

    if (errorType === "ProviderConflict") {
      const displayProvider =
        provider === "credentials"
          ? "Email & Password"
          : provider
          ? provider.charAt(0).toUpperCase() + provider.slice(1)
          : "another method";
      setError(
        `This email is already registered with ${displayProvider}. Please sign in with that method.`
      );
    } else if (errorType === "CredentialsSignin") {
      setError("Invalid email or password. Please try again.");
    } else if (errorType === "OAuthAccountNotLinked") {
      setError(
        "This email is already registered with another provider. To protect your security, accounts are not linked automatically."
      );
    } else if (errorType) {
      setError("Sign-in failed. Please check your credentials and try again.");
    }
  }, [searchParams]);

  // Client-side validation checks
  const validateForm = () => {
    if (isSignUp) {
      if (!name.trim()) {
        setError("Name field cannot be empty.");
        return false;
      }
      if (name.trim().length < 2) {
        setError("Name must be at least 2 characters.");
        return false;
      }
    }

    if (!email.trim()) {
      setError("Email address is required.");
      return false;
    }
    
    // Simple email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (!password) {
      setError("Password is required.");
      return false;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Apply security check validation
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    if (isSignUp) {
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Failed to register.");
          setLoading(false);
          return;
        }

        setSuccess("Account created successfully! Logging you in...");
        
        // Auto-login after registration
        const signInResult = await signIn("credentials", {
          redirect: false,
          email,
          password,
        });

        if (signInResult?.error) {
          setError("Account created, but automatic login failed. Please sign in manually.");
          setIsSignUp(false);
        } else {
          router.push("/");
          router.refresh();
        }
      } catch (err: any) {
        setError("A network error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    } else {
      try {
        const res = await signIn("credentials", {
          redirect: false,
          email,
          password,
        });

        if (res?.error) {
          if (res.error.includes("EmailRegisteredWithSocial")) {
            const provider = res.error.split(":")[1] || "social";
            const displayProvider = provider.charAt(0).toUpperCase() + provider.slice(1);
            setError(`This email is registered with ${displayProvider}. Please sign in using that method.`);
          } else {
            setError("Invalid email or password.");
          }
        } else {
          router.push("/");
          router.refresh();
        }
      } catch (err) {
        setError("An unexpected error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleOAuthSignIn = (provider: "google" | "facebook") => {
    setError(null);
    setSuccess(null);
    signIn(provider, { callbackUrl: "/" });
  };

  return (
    <div className="p-4 min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] flex items-center justify-center bg-fuchsia-50">
      <div className="shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row w-full md:max-w-3xl lg:max-w-4xl min-h-[420px]">
        {/* LEFT PANEL - Brand Section */}
        <div className="relative flex-1 bg-gradient-to-br from-red-500 to-red-700 flex flex-col items-center justify-center gap-6 p-10 text-white min-h-[220px]">
          <div className="absolute top-[-40px] left-[-40px] w-48 h-48 rounded-full bg-white/10" />
          <div className="absolute bottom-[-30px] right-[-30px] w-36 h-36 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col items-center gap-4 text-center">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <span className="text-4xl animate-bounce">🍕</span>
            </div>
            <h2 className="text-3xl font-bold tracking-wide">Massimo</h2>
            <p className="text-red-100 text-sm max-w-xs">
              Delicious food, delivered fast to your door. Sign in to track
              orders and enjoy exclusive deals.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL - Form */}
        <div className="flex-1 p-8 lg:p-10 flex flex-col gap-5 bg-white justify-center">
          <div>
            <h1 className="font-bold text-2xl xl:text-3xl text-red-500 mb-1">
              {isSignUp ? "Create an Account" : "Welcome Back!"}
            </h1>
            <p className="text-gray-400 text-sm">
              {isSignUp
                ? "Register your details to order food"
                : "Log in using your social account or email"}
            </p>
          </div>

          {/* Social Sign-In */}
          {!isSignUp && (
            <div className="flex flex-col gap-2.5">
              {/* GOOGLE BUTTON */}
              <button
                onClick={() => handleOAuthSignIn("google")}
                className="flex items-center justify-center gap-4 p-3 ring-1 ring-gray-200 rounded-xl hover:ring-red-300 hover:bg-red-50 transition-all duration-200 group cursor-pointer w-full text-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 48 48"
                  className="w-5 h-5 flex-shrink-0"
                >
                  <path
                    fill="#4285F4"
                    d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 11.8 2 24 11.8 2 24s9.8 22 22 22c11 0 21-8 21-22 0-1.3-.2-2.7-.5-4z"
                  />
                  <path
                    fill="#34A853"
                    d="M6.3 14.7l7 5.1C15.2 16.1 19.3 13 24 13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 16.3 2 9.7 7.4 6.3 14.7z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M24 46c5.8 0 10.9-1.9 14.9-5.2l-6.9-5.7C29.9 36.9 27.1 38 24 38c-6 0-10.6-3.1-11.8-7.4l-7 5.4C8.3 42.1 15.5 46 24 46z"
                  />
                  <path
                    fill="#EA4335"
                    d="M44.5 20H24v8.5h11.8c-1 3.1-3.1 5.6-5.8 7.2l6.9 5.7c4.1-3.8 6.6-9.4 6.6-16.4 0-1.3-.2-2.7-.5-4z"
                  />
                </svg>
                <span className="font-medium text-sm text-gray-700 group-hover:text-red-500 transition-colors">
                  Continue with Google
                </span>
              </button>

              {/* FACEBOOK BUTTON */}
              <button
                onClick={() => alert("Coming soon")}
                className="flex items-center justify-center gap-4 p-3 ring-1 ring-gray-200 rounded-xl hover:ring-blue-400 hover:bg-blue-50 transition-all duration-200 group cursor-pointer w-full text-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 48 48"
                  className="w-5 h-5 flex-shrink-0"
                >
                  <path
                    fill="#1877F2"
                    d="M48 24C48 10.7 37.3 0 24 0S0 10.7 0 24c0 12 8.8 21.9 20.3 23.7V31h-6v-7h6v-5.3c0-6 3.5-9.3 9-9.3 2.6 0 5.4.5 5.4.5v5.9h-3c-3 0-3.9 1.9-3.9 3.8V24h6.7l-1.1 7H27v16.7C39.2 45.9 48 36 48 24z"
                  />
                </svg>
                <span className="font-medium text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
                  Continue with Facebook
                </span>
              </button>

              <div className="relative my-1">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-2 bg-white text-gray-400">or</span>
                </div>
              </div>
            </div>
          )}

          {/* Error Alert */}
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-semibold flex items-center gap-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Success Alert */}
          {success && (
            <div className="p-3 rounded-xl bg-green-50 border border-green-200 text-green-600 text-xs font-semibold flex items-center gap-2">
              <span>✅</span>
              <span>{success}</span>
            </div>
          )}

          {/* EMAIL FORM */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            {isSignUp && (
              <div className="relative flex items-center">
                <span className="absolute left-3 text-gray-400">
                  {/* User Icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </span>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError(null);
                  }}
                  className="pl-10 pr-3 py-3 w-full ring-1 ring-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all text-gray-700 placeholder-gray-300 text-sm"
                  required
                />
              </div>
            )}

            <div className="relative flex items-center">
              <span className="absolute left-3 text-gray-400">
                {/* Mail Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </span>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                className="pl-10 pr-3 py-3 w-full ring-1 ring-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all text-gray-700 placeholder-gray-300 text-sm"
                required
              />
            </div>

            <div className="relative flex items-center">
              <span className="absolute left-3 text-gray-400">
                {/* Lock Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </span>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password (min 6 characters)"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                className="pl-10 pr-10 py-3 w-full ring-1 ring-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all text-gray-700 placeholder-gray-300 text-sm"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
              >
                {showPassword ? (
                  /* Eye Slash Icon */
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.815 7.815L21 21m-3.956-3.956l-3.09-3.09m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  /* Eye Icon */
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white p-3 rounded-xl font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer text-sm shadow-md"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  Processing...
                </span>
              ) : isSignUp ? (
                "Create Account"
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Form Switcher */}
          <p className="text-sm text-gray-400 text-center">
            {isSignUp ? "Already have an account? " : "New to Massimo? "}
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError(null);
                setSuccess(null);
                setName("");
                setEmail("");
                setPassword("");
              }}
              className="underline text-red-400 hover:text-red-600 font-semibold cursor-pointer"
            >
              {isSignUp ? "Sign in here" : "Create one here"}
            </button>
          </p>

          <p className="text-xs text-gray-400 text-center border-t border-gray-100 pt-3">
            Have a problem?{" "}
            <Link className="underline text-red-300 hover:text-red-500" href="/contact">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const LoginPage = () => {
  return (
    <Suspense fallback={<div className="p-8 text-center text-red-500 font-bold">Loading Auth Form...</div>}>
      <LoginForm />
    </Suspense>
  );
};

export default LoginPage;