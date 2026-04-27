"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function SingleArticlePage() {
  const params = useParams();
  const articleId = params?.id;

  const [article, setArticle] = useState(null);
  const [comments, setComments] = useState([]);
  const [userEmail, setUserEmail] = useState("");
  const [commentText, setCommentText] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [message, setMessage] = useState("");

  // ✅ Load article + comments
  useEffect(() => {
    if (!articleId) return;

    const loadPage = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setUserEmail(user.email || "");
      }

      // Get article
      const { data: articleData, error: articleError } = await supabase
        .from("articles")
        .select("*")
        .eq("id", articleId)
        .single();

      if (articleError) {
        setMessage(articleError.message);
      } else {
        setArticle(articleData);
      }

      // Get comments
      const { data: commentsData, error: commentsError } = await supabase
        .from("comments")
        .select("*")
        .eq("article_id", articleId)
        .order("created_at", { ascending: true });

      if (commentsError) {
        setMessage(commentsError.message);
      } else {
        setComments(commentsData || []);
      }
    };

    loadPage();
  }, [articleId]);

  // Refresh comments
  const refreshComments = async () => {
    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("article_id", articleId)
      .order("created_at", { ascending: true });

    if (error) {
      setMessage(error.message);
    } else {
      setComments(data || []);
    }
  };

  // Add comment
  const handleComment = async () => {
    setMessage("");

    if (!userEmail) {
      setMessage("You must be logged in.");
      return;
    }

    if (!commentText) {
      setMessage("Write a comment first.");
      return;
    }

    const { error } = await supabase.from("comments").insert([
      {
        article_id: articleId,
        user_email: userEmail,
        content: commentText,
        parent_id: null,
      },
    ]);

    if (error) {
      setMessage(error.message);
    } else {
      setCommentText("");
      refreshComments();
    }
  };

  // Add reply
  const handleReply = async (parentId) => {
    setMessage("");

    if (!userEmail) {
      setMessage("You must be logged in.");
      return;
    }

    if (!replyText) {
      setMessage("Write a reply first.");
      return;
    }

    const { error } = await supabase.from("comments").insert([
      {
        article_id: articleId,
        user_email: userEmail,
        content: replyText,
        parent_id: parentId,
      },
    ]);

    if (error) {
      setMessage(error.message);
    } else {
      setReplyText("");
      setReplyingTo(null);
      refreshComments();
    }
  };

  // Delete comment (admin only)
  const handleDeleteComment = async (commentId) => {
    if (userEmail !== "admin@email.com") return;

    const { error } = await supabase
      .from("comments")
      .delete()
      .eq("id", commentId);

    if (!error) refreshComments();
  };

  const mainComments = comments.filter((c) => c.parent_id === null);
  const getReplies = (id) =>
    comments.filter((c) => c.parent_id === id);

  if (!article) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#EEC9FF]">
        <p className="text-[#5a3e5c]">Loading article...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#EEC9FF] px-6 py-10">
      <div className="max-w-4xl mx-auto">

        {/* ARTICLE */}
        <div className="rounded-2xl p-8 bg-gradient-to-br from-pink-200 via-purple-200 to-purple-300 mb-8">
          <h1 className="text-4xl font-bold text-[#5a3e5c] mb-4">
            {article.title}
          </h1>

          <p className="text-[#6b4e6d] mb-4 whitespace-pre-wrap">
            {article.content}
          </p>

          <p className="text-sm text-[#8e5a95]">
            Posted by {article.author_email}
          </p>
        </div>

        {/* COMMENT BOX */}
        <div className="bg-white/80 p-6 rounded-2xl mb-6">
          <textarea
            className="w-full p-3 rounded-lg border mb-3"
            placeholder="Write a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />

          <button
            onClick={handleComment}
            className="bg-[#b57bbd] text-white px-6 py-2 rounded-full"
          >
            Post Comment
          </button>

          {message && (
            <p className="text-[#5a3e5c] mt-3">{message}</p>
          )}
        </div>

        {/* COMMENTS */}
        <div className="space-y-4">
          {mainComments.map((comment) => (
            <div key={comment.id} className="bg-white/80 p-5 rounded-xl">

              <p className="text-sm text-[#8e5a95]">
                {comment.user_email}
              </p>

              <p className="text-[#5a3e5c] mb-2">
                {comment.content}
              </p>

              <button
                onClick={() => setReplyingTo(comment.id)}
                className="text-sm text-[#8e5a95]"
              >
                Reply
              </button>

              {userEmail === "admin@email.com" && (
                <button
                  onClick={() => handleDeleteComment(comment.id)}
                  className="ml-3 text-sm text-red-500"
                >
                  Delete
                </button>
              )}

              {replyingTo === comment.id && (
                <div className="mt-2">
                  <textarea
                    className="w-full p-2 border rounded-lg mb-2"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                  />

                  <button
                    onClick={() => handleReply(comment.id)}
                    className="bg-[#b57bbd] text-white px-4 py-1 rounded-full text-sm"
                  >
                    Reply
                  </button>
                </div>
              )}

              {/* REPLIES */}
              <div className="ml-5 mt-3 space-y-2">
                {getReplies(comment.id).map((reply) => (
                  <div key={reply.id} className="bg-purple-100 p-3 rounded-lg">
                    <p className="text-sm text-[#8e5a95]">
                      {reply.user_email}
                    </p>
                    <p>{reply.content}</p>

                    {userEmail === "admin@email.com" && (
                      <button
                        onClick={() => handleDeleteComment(reply.id)}
                        className="text-sm text-red-500"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        <div className="text-center mt-6">
          <Link href="/articles" className="underline text-[#5a3e5c]">
            Back to Articles
          </Link>
        </div>

      </div>
    </main>
  );
}