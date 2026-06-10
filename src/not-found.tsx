import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white">

      <h1 className="text-8xl font-bold">404</h1>

      <p className="text-2xl mt-6">
        College Not Found
      </p>

      <Link
        href="/"
        className="mt-8 bg-blue-600 px-8 py-4 rounded-xl"
      >
        Back Home
      </Link>

    </main>
  );
}
