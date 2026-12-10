import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-page grid min-h-screen place-items-center text-center">
      <div>
        <p className="text-sm text-sky">404</p>
        <h1 className="mt-2 text-4xl font-light">This page doesn&apos;t exist</h1>
        <Link href="/" className="mt-6 inline-block text-sky hover:text-white">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
