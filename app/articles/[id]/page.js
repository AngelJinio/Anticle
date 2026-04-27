"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [message, setMessage] = useState("");
  const [userEmail, setUserEmail] = useState("");

  // ✅ Load user + articles
  useEffect(() => {
    const loadPage = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setUserEmail(user.email || "");
      }

      // fetch articles here (no separate function needed)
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

  // ✅ Refresh articles after delete
  const refreshArticles = async () => {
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

  // ✅ Delete article (admin only)
  const handleDeleteArticle = async (articleId) => {
    setMessage("");

    if (userEmail !== "admin@email.com") {
      setMessage("Only admin can delete articles.");
      return;
    }

    const { error } = await supabase
      .from("articles")
      .delete()
      .eq("id", articleId);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Article deleted.");
      refreshArticles();
    }
  };

  return (
    <main className="min-h-screen bg-[#EEC9FF] px-6 py-10">
      <div className="max-w-4xl mx-auto">

        {/* HEADER */}
        <div className="rounded-2xl p-8 text-center bg-gradient-to-br from-pink-200 via-purple-200 to-purple-300 shadow-[0_10px_40px_rgba(181,123,189,0.3)] mb-8">
          <h1 className="text-4xl font-bold text-[#5a3e5c] mb-3">
            ANTICLE Articles
          </h1>

          <p className="text-[#6b4e6d] mb-6">
            Read the latest posts from the admin.
          </p>

          {/* Admin only */}
          {userEmail === "admin@email.com" && (
            <Link
              href="/admin"
              className="inline-block bg-white text-[#5a3e5c] px-8 py-3 rounded-full font-medium border border-white hover:bg-gray-100 transition"
            >
              Post New Article
            </Link>
          )}
        </div>

        {/* MESSAGE */}
        {message && (
          <p className="text-center text-[#5a3e5c] mb-4">{message}</p>
        )}

        {/* ARTICLES */}
        {articles.length === 0 ? (
          <div className="rounded-2xl p-8 text-center bg-white/80 shadow-lg">
            <p className="text-[#5a3e5c]">No articles posted yet.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {articles.map((article) => (
              <div
                key={article.id}
                className="rounded-2xl p-6 bg-white/80 shadow-lg"
              >
                <Link href={`/articles/${article.id}`}>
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

                {/* DELETE BUTTON (ADMIN ONLY) */}
                {userEmail === "admin@email.com" && (
                  <button
                    onClick={() => handleDeleteArticle(article.id)}
                    className="mt-4 bg-red-500 text-white px-4 py-2 text-sm rounded-full hover:bg-red-600 transition"
                  >
                    Delete Article
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* BACK BUTTON */}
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