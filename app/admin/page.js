"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const handlePost = async () => {
    setMessage("");

    if (!title || !content) {
      setMessage("Please fill in all fields.");
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setMessage("You must be logged in.");
      return;
    }

    if (user.email !== "admin@email.com") {
      setMessage("You are not authorized.");
      return;
    }

    const { error } = await supabase.from("articles").insert([
      {
        title: title,
        content: content,
        author_email: user.email,
      },
    ]);

    if (error) {
      setMessage(error.message);
    } else {
      await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          content: content,
        }),
      });

      setMessage("Article posted successfully!");
      setTitle("");
      setContent("");
    }
  };

  return (
    <main className="min-h-screen bg-[#EEC9FF] flex items-center justify-center px-6">
      <div className="w-full max-w-2xl rounded-2xl p-10 text-center bg-gradient-to-br from-pink-200 via-purple-200 to-purple-300 shadow-[0_10px_40px_rgba(181,123,189,0.3)]">
        <h1 className="text-3xl font-bold text-[#5a3e5c] mb-6">
          Admin - Create Article
        </h1>

        <div className="text-left mb-4">
          <label className="text-[#5a3e5c]">Title</label>
          <input
            type="text"
            className="w-full p-3 rounded-lg mt-2 bg-white/80 border border-white text-[#5a3e5c] focus:outline-none focus:ring-2 focus:ring-white"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="text-left mb-6">
          <label className="text-[#5a3e5c]">Content</label>
          <textarea
            className="w-full p-3 rounded-lg mt-2 h-40 bg-white/80 border border-white text-[#5a3e5c] focus:outline-none focus:ring-2 focus:ring-white"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <button
          onClick={handlePost}
          className="bg-[#b57bbd] text-white px-6 py-3 rounded-full hover:bg-[#9d5fa6] transition"
        >
          Post Article
        </button>

        <div className="mt-4">
          <Link
            href="/articles"
            className="inline-block bg-white text-[#5a3e5c] px-4 py-2 text-sm rounded-full font-medium border border-white hover:bg-gray-100 transition"
          >
            Go Back
          </Link>
        </div>

        {message && <p className="mt-4 text-[#5a3e5c]">{message}</p>}
      </div>
    </main>
  );
}