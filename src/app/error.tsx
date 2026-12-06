"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto grid min-h-[60vh] max-w-[1400px] place-items-center px-4 text-center sm:px-6">
      <div>
        <p className="label !text-live">Connection lost</p>
        <h1 className="mt-3 font-display text-6xl font-black uppercase md:text-8xl">Lag spike</h1>
        <p className="mx-auto mt-3 max-w-md text-mute">Something went wrong loading this page. Try again; your progress is saved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">
            Reconnect
          </button>
          <Link href="/" className="btn btn-ghost">
            Back to HQ
          </Link>
        </div>
      </div>
    </section>
  );
}
