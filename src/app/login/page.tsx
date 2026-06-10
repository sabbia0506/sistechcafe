"use client";

import { useState } from "react";
import Toast from "@/components/Toast";
import Link from "next/link";
import { FaEye, FaEyeSlash, FaCoffee } from "react-icons/fa";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const [showToast, setShowToast] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setIsLoading(true);
    // simulate login
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    setShowToast(true);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-bg flex items-center justify-center px-6">
      <Toast
        message="Login successful! Welcome back."
        show={showToast}
        onClose={() => setShowToast(false)}
      />

      <div className="w-full max-w-md page-enter">
        {/* card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          {/* logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pink-main/10 mb-4">
              <FaCoffee className="text-pink-main text-2xl" />
            </div>
            <h1 className="text-2xl font-black text-pink-main uppercase tracking-tight">
              Welcome Back
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Sign in to your Sistech Cafe account
            </p>
          </div>

          {/* form */}
          <div className="space-y-5">
            {/* email */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "border-red-300 focus:ring-red-200"
                    : "border-gray-200 focus:border-pink-main focus:ring-pink-main/20"
                }`}
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>
              )}
            </div>

            {/* password */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password)
                      setErrors({ ...errors, password: undefined });
                  }}
                  placeholder="Enter your password"
                  className={`w-full px-4 py-3 pr-12 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                    errors.password
                      ? "border-red-300 focus:ring-red-200"
                      : "border-gray-200 focus:border-pink-main focus:ring-pink-main/20"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-main transition-colors"
                >
                  {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-xs mt-1.5">{errors.password}</p>
              )}
            </div>

            {/* forgot password link */}
            <div className="text-right">
              <button className="text-xs text-pink-main hover:text-pink-dark font-medium transition-colors">
                Forgot password?
              </button>
            </div>

            {/* submit */}
            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full bg-pink-main text-white font-semibold py-3 rounded-full hover:bg-pink-dark transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </div>

          {/* divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-xs text-gray-400">
                or
              </span>
            </div>
          </div>

          {/* sign up prompt */}
          <p className="text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <button className="text-pink-main font-semibold hover:text-pink-dark transition-colors">
              Sign Up
            </button>
          </p>
        </div>

        {/* back to home */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-gray-400 hover:text-pink-main transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
