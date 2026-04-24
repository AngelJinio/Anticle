"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function SignUpPage() {
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignUp = async () => {
    setMessage("");

    if (!username || !firstName || !lastName || !email || !password || !confirmPassword) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username: username,
          first_name: firstName,
          last_name: lastName,
        },
      },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Account created successfully! You can now log in.");
    }
  };

  return (
    <main className="min-h-screen bg-[#EEC9FF] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md rounded-2xl p-8 text-center bg-gradient-to-br from-pink-200 via-purple-200 to-purple-300 shadow-[0_10px_40px_rgba(181,123,189,0.3)]">
        <h1 className="text-3xl font-bold text-[#5a3e5c] mb-3">
          Create Account
        </h1>

        <p className="text-[#6b4e6d] mb-6">
          Sign up for ANTICLE
        </p>

        <div className="text-left mb-4">
          <label className="block text-sm text-[#5a3e5c] mb-2">
            Username
          </label>
          <input
            type="text"
            placeholder="Enter your username"
            className="w-full border border-white/50 bg-white/80 rounded-lg px-4 py-3 text-[#5a3e5c] focus:outline-none focus:ring-2 focus:ring-purple-300"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="text-left mb-4">
          <label className="block text-sm text-[#5a3e5c] mb-2">
            First Name
          </label>
          <input
            type="text"
            placeholder="Enter your first name"
            className="w-full border border-white/50 bg-white/80 rounded-lg px-4 py-3 text-[#5a3e5c] focus:outline-none focus:ring-2 focus:ring-purple-300"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div className="text-left mb-4">
          <label className="block text-sm text-[#5a3e5c] mb-2">
            Last Name
          </label>
          <input
            type="text"
            placeholder="Enter your last name"
            className="w-full border border-white/50 bg-white/80 rounded-lg px-4 py-3 text-[#5a3e5c] focus:outline-none focus:ring-2 focus:ring-purple-300"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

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

        <div className="text-left mb-4">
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

        <div className="text-left mb-6">
          <label className="block text-sm text-[#5a3e5c] mb-2">
            Confirm Password
          </label>
          <input
            type="password"
            placeholder="Confirm your password"
            className="w-full border border-white/50 bg-white/80 rounded-lg px-4 py-3 text-[#5a3e5c] focus:outline-none focus:ring-2 focus:ring-purple-300"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleSignUp}
          className="w-full bg-[#b57bbd] text-white py-3 rounded-full font-medium hover:bg-[#9d5fa6] transition mb-4"
        >
          Create Account
        </button>

        {message && (
          <p className="text-sm text-[#5a3e5c] mb-4">{message}</p>
        )}

        <Link href="/auth" className="text-[#8e5a95] hover:underline text-sm">
          Already have an account? Login
        </Link>
      </div>
    </main>
  );
}