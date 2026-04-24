import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#EEC9FF] flex items-center justify-center px-6">
      <div className="w-full max-w-2xl rounded-2xl p-10 text-center bg-gradient-to-br from-pink-200 via-purple-200 to-purple-300 shadow-[0_10px_40px_rgba(181,123,189,0.3)]">
        <h1 className="text-4xl font-bold text-[#5a3e5c] mb-4">
          ANTICLE
        </h1>

        <p className="text-[#6b4e6d] text-lg mb-8">
          A simple platform where users can explore Anticle concepts, tools,
          and resources.
        </p>

        <Link
          href="/auth"
          className="inline-block bg-[#b57bbd] text-white px-8 py-3 rounded-full font-medium hover:bg-[#9d5fa6] transition"
        >
          Get Started
        </Link>
      </div>
    </main>
  );
}