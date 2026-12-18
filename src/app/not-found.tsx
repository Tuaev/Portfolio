import Link from "next/link";
export default function NotFound() {
  return (
    <main className="site flex min-h-svh flex-col items-center justify-center gap-8 text-center">
      <h1>Page not found.</h1>
      <Link className="primary" href="/">Back to the homepage</Link>
    </main>
  );
}
