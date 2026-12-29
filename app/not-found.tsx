import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <h1 className="font-display text-4xl font-bold text-white">This page doesn&apos;t exist.</h1>
        <p className="mt-4 text-muted">It may have moved. The home page links to everything on this site.</p>
        <Link href="/" className="btn btn-main mt-8">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
