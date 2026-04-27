"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [message, setMessage] = useState("");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const loadPage = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setUserEmail(user.email || "");
      }

      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setMessage(error.message);
      } else {
        setArticles(data || []);
      }
    };

    loadPage();
  }, []);

  return (
    <main className="min-h-screen bg-[#EEC9FF] px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-2xl p-8 text-center bg-gradient-to-br from-pink-200 via-purple-200 to-purple-300 shadow-[0_10px_40px_rgba(181,123,189,0.3)] mb-8">
          <h1 className="text-4xl font-bold text-[#5a3e5c] mb-3">
            ANTICLE Articles
          </h1>

          <p className="text-[#6b4e6d] mb-6">
            Read the latest posts from the admin.
          </p>

          {userEmail === "admin@email.com" && (
            <Link
              href="/admin"
              className="inline-block bg-white text-[#5a3e5c] px-8 py-3 rounded-full font-medium border border-white hover:bg-gray-100 transition"
            >
              Post New Article
            </Link>
          )}
        </div>

        {message && (
          <p className="text-center text-[#5a3e5c] mb-4">{message}</p>
        )}

        {articles.length === 0 ? (
          <div className="rounded-2xl p-8 text-center bg-white/80 shadow-lg">
            <p className="text-[#5a3e5c]">No articles posted yet.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/articles/${article.id}`}
                className="block rounded-2xl p-6 bg-white/80 shadow-lg hover:shadow-xl transition"
              >
                <h2 className="text-2xl font-bold text-[#5a3e5c] mb-2">
                  {article.title}
                </h2>

                <p className="text-[#6b4e6d] mb-3 line-clamp-2">
                  {article.content}
                </p>

                <p className="text-sm text-[#8e5a95]">
                  Posted by {article.author_email}
                </p>
              </Link>
            ))}
          </div>
        )}

        <div className="text-center mt-8">
          <Link
            href="/dashboard"
            className="inline-block bg-[#b57bbd] text-white px-8 py-3 rounded-full font-medium hover:bg-[#9d5fa6] transition"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}