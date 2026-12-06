import Link from "next/link";
import { Glitch } from "@/components/ui/Glitch";

export default function NotFound() {
  return (
    <section className="relative mx-auto grid min-h-[70vh] max-w-[1400px] place-items-center overflow-hidden px-4 text-center sm:px-6">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
      <div className="relative">
        <p className="label !text-live">Error 404 · Mission failed</p>
        <Glitch as="h1" text="404" className="mt-4 block font-display text-[clamp(7rem,26vw,18rem)] font-black leading-none" />
        <p className="mx-auto mt-2 max-w-md text-lg text-mute">This map doesn&apos;t exist, or it has been taken out of the rotation.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Respawn at HQ
          </Link>
          <Link href="/live" className="btn btn-ghost">
            See who&apos;s live
          </Link>
        </div>
      </div>
    </section>
  );
}
