"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setEmail(user.email || "");
        setUsername(user.user_metadata?.username || "User");
      } else {
        window.location.href = "/auth";
      }
    };

    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <main className="min-h-screen bg-[#EEC9FF] flex items-center justify-center px-6">
      <div className="w-full max-w-2xl rounded-2xl p-10 text-center bg-gradient-to-br from-pink-200 via-purple-200 to-purple-300 shadow-[0_10px_40px_rgba(181,123,189,0.3)]">
        <h1 className="text-4xl font-bold text-[#5a3e5c] mb-4">
          ANTICLE
        </h1>

        <p className="text-[#6b4e6d] text-lg mb-6">
          Welcome to your homepage! Here, you can explore Anticle
          concepts, tools, and resources.
        </p>

        <p className="text-[#5a3e5c] mb-8">
          Welcome, <span className="font-semibold">{username}</span> 💜
        </p>

        <p className="text-[#5a3e5c] mb-8">
            Logged in as: <span className="font-semibold">{email}</span>
        </p>

        <div className="flex flex-col gap-3 items-center">

          <a
            href="/articles"
            className="bg-[#b57bbd] text-white px-8 py-3 rounded-full font-medium hover:bg-[#9d5fa6] transition"
          >
            Read Articles
          </a>

          <button
            onClick={handleLogout}
            className="bg-white text-[#5a3e5c] px-8 py-3 rounded-full font-medium border border-white hover:bg-gray-100 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </main>
  );
}