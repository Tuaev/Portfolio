import Link from "next/link";
export default function NotFound() {
  return (
    <div className="flex min-h-[65svh] flex-col items-center justify-center gap-8 text-center">
      <h1>Page not found.</h1>
      <Link className="primary" href="/">Back to the homepage</Link>
    </div>
  );
}
