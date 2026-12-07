import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[100svh] flex-col items-start justify-center px-5 md:px-10">
      <p className="tc text-sm text-signal">Media offline</p>
      <h1 className="display mt-6 text-[clamp(3rem,12vw,12rem)] text-paper">
        Clip
        <br />
        not found.
      </h1>
      <p className="mt-8 max-w-md text-mute">This page doesn’t exist or has moved. The full portfolio is on the home page.</p>
      <Link href="/" className="mt-10 bg-signal px-6 py-4 text-ink hover:bg-paper">
        Go to the home page
      </Link>
    </main>
  );
}
