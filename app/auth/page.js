"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      window.location.href = "/dashboard";
    }
  };

  return (
    <main className="min-h-screen bg-[#C885FF] flex items-center justify-center px-6">
      
      <div className="w-full max-w-md rounded-2xl shadow-xl p-8 text-center 
      bg-gradient-to-br from-pink-200 via-purple-200 to-purple-300">
        
        <h1 className="text-3xl font-bold text-[#5a3e5c] mb-3">
          Welcome Back
        </h1>

        <p className="text-[#6b4e6d] mb-6">
          Sign in to your account
        </p>

        <div className="text-left mb-4">
          <label className="block text-sm text-[#5a3e5c] mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border border-white/50 bg-white/80 rounded-lg px-4 py-3 text-[#5a3e5c] focus:outline-none focus:ring-2 focus:ring-purple-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="text-left mb-6">
          <label className="block text-sm text-[#5a3e5c] mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full border border-white/50 bg-white/80 rounded-lg px-4 py-3 text-[#5a3e5c] focus:outline-none focus:ring-2 focus:ring-purple-300"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-[#b57bbd] text-white py-3 rounded-full font-medium hover:bg-[#9d5fa6] transition mb-4"
        >
          Login
        </button>

        <p className="text-sm text-[#6b4e6d] mb-4">
          Don’t have an account?{" "}
          <Link
            href="/auth/signup"
            className="text-[#8e5a95] font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>

        {message && (
          <p className="text-sm text-[#5a3e5c] mb-4">{message}</p>
        )}

        <Link href="/" className="text-[#8e5a95] hover:underline text-sm">
          Back to Home
        </Link>
      </div>
    </main>
  );
}