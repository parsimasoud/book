import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <Link
          href="/levelone"
          className="bg-gray-200 rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition"
        >
          <h2 className="text-2xl text-black font-bold mb-2">Level One</h2>
          <img src="/lone.jpg" alt="" />
        </Link>

        <Link
          href="/leveltwo"
          className="bg-gray-200 rounded-2xl shadow-md p-8 text-center  hover:shadow-xl transition"
        >
          <h2 className="text-2xl text-black font-bold mb-2">Level Two</h2>
          <img src="/ltwo.jpg" alt="" />

        </Link>

        <Link
          href="/levelthree"
          className="bg-gray-200 rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition"
        >
          <h2 className="text-2xl text-black font-bold mb-2">Level Three</h2>
          <img src="/lthree.jpg" alt="" />

        </Link>
      </div>
    </main>
  );
}
