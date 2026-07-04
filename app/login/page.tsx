import Link from "next/link";
import React from "react";

const LoginPage = () => {
  return (
    <div className="p-4 min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] flex items-center justify-center bg-fuchsia-50">
      {/* BOX */}
      <div className="shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row w-full md:max-w-3xl lg:max-w-4xl min-h-[420px]">
        {/* LEFT PANEL - Brand Section */}
        <div className="relative flex-1 bg-gradient-to-br from-red-500 to-red-700 flex flex-col items-center justify-center gap-6 p-10 text-white min-h-[220px]">
          {/* Decorative circles */}
          <div className="absolute top-[-40px] left-[-40px] w-48 h-48 rounded-full bg-white/10" />
          <div className="absolute bottom-[-30px] right-[-30px] w-36 h-36 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col items-center gap-4 text-center">
            {/* Logo Icon */}
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <span className="text-4xl">🍕</span>
            </div>
            <h2 className="text-3xl font-bold tracking-wide">Massimo</h2>
            <p className="text-red-100 text-sm max-w-xs">
              Delicious food, delivered fast to your door. Sign in to track
              orders and enjoy exclusive deals.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL - Form */}
        <div className="flex-1 p-10 flex flex-col gap-6 bg-white justify-center">
          <div>
            <h1 className="font-bold text-2xl xl:text-3xl text-red-500 mb-1">
              Welcome Back!
            </h1>
            <p className="text-gray-400 text-sm">
              Log in using your social account
            </p>
          </div>

          {/* GOOGLE BUTTON */}
          <button className="flex items-center gap-4 p-4 ring-1 ring-gray-200 rounded-xl hover:ring-red-300 hover:bg-red-50 transition-all duration-200 group">
            {/* Google SVG Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="w-5 h-5 flex-shrink-0"
            >
              <path
                fill="#4285F4"
                d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 11.8 2 2 11.8 2 24s9.8 22 22 22c11 0 21-8 21-22 0-1.3-.2-2.7-.5-4z"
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
            <span className="font-medium text-gray-700 group-hover:text-red-500 transition-colors">
              Continue with Google
            </span>
          </button>

          {/* FACEBOOK BUTTON */}
          <button className="flex items-center gap-4 p-4 ring-1 ring-gray-200 rounded-xl hover:ring-blue-400 hover:bg-blue-50 transition-all duration-200 group">
            {/* Facebook SVG Icon */}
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
            <span className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
              Continue with Facebook
            </span>
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-400">or</span>
            </div>
          </div>

          {/* EMAIL FORM */}
          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Email address"
              className="p-3 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-red-400 transition-all text-gray-700 placeholder-gray-300"
            />
            <input
              type="password"
              placeholder="Password"
              className="p-3 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-red-400 transition-all text-gray-700 placeholder-gray-300"
            />
            <button className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-xl font-bold uppercase tracking-wider transition-colors duration-200">
              Sign In
            </button>
          </div>

          <p className="text-sm text-gray-400 text-center">
            Have a problem?{" "}
            <Link className="underline text-red-400 hover:text-red-600" href="/">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;