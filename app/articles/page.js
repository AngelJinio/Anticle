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

  // ✅ FIXED DELETE FUNCTION
  const handleDeleteArticle = async (articleId) => {
    setMessage("");

    if (userEmail !== "admin@email.com") {
      setMessage("Only admin can delete articles.");
      return;
    }

    // 🔥 delete comments first (prevents error)
    const { error: commentError } = await supabase
      .from("comments")
      .delete()
      .eq("article_id", articleId);

    if (commentError) {
      setMessage(commentError.message);
      return;
    }

    // 🔥 then delete article
    const { error } = await supabase
      .from("articles")
      .delete()
      .eq("id", articleId);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Article deleted successfully.");
      refreshArticles();
    }
  };

  return (
    <main className="min-h-screen bg-[#EEC9FF] px-6 py-10">
      <div className="max-w-4xl mx-auto">

        {/* HEADER */}
        <div className="rounded-2xl p-8 text-center bg-gradient-to-br from-pink-200 via-purple-200 to-purple-300 shadow mb-8">
          <h1 className="text-4xl font-bold text-[#5a3e5c] mb-3">
            ANTICLE Articles
          </h1>

          <p className="text-[#6b4e6d] mb-6">
            Read the latest posts from the admin.
          </p>

          {userEmail === "admin@email.com" && (
            <Link
              href="/admin"
              className="inline-block bg-white text-[#5a3e5c] px-6 py-2 rounded-full border hover:bg-gray-100"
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
          <div className="bg-white/80 p-6 rounded-xl text-center">
            <p className="text-[#5a3e5c]">No articles yet.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-white/80 p-6 rounded-xl"
              >
                <Link href={`/articles/${article.id}`}>
                  <h2 className="text-2xl font-bold text-[#5a3e5c] mb-2">
                    {article.title}
                  </h2>

                  <p className="text-[#6b4e6d] mb-2 line-clamp-2">
                    {article.content}
                  </p>

                  <p className="text-sm text-[#8e5a95]">
                    Posted by {article.author_email}
                  </p>
                </Link>

                {/* ✅ ADMIN DELETE BUTTON */}
                {userEmail === "admin@email.com" && (
                  <button
                    onClick={() => handleDeleteArticle(article.id)}
                    className="mt-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm hover:bg-red-600"
                  >
                    Delete Article
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* BACK */}
        <div className="text-center mt-8">
          <Link
            href="/dashboard"
            className="bg-[#b57bbd] text-white px-6 py-2 rounded-full"
          >
            Back to Dashboard
          </Link>
        </div>

      </div>
    </main>
  );
}