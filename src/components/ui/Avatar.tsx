import Image from "next/image";
import { cn } from "@/lib/format";

/** Creator avatar with an optional pulsing live ring. YouTube avatars are already sized, so they skip optimization. */
export function Avatar({
  src,
  name,
  size = 48,
  live = false,
  className,
  priority = false,
}: {
  src: string | null;
  name: string;
  size?: number;
  live?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <span
      className={cn(
        "relative inline-grid shrink-0 place-items-center rounded-full p-[2px]",
        live ? "bg-live animate-live" : "bg-gradient-to-br from-neon/70 via-white/10 to-soul/70",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {src ? (
        <Image
          src={src}
          alt={name}
          width={size}
          height={size}
          unoptimized
          priority={priority}
          className="size-full rounded-full bg-panel object-cover"
          referrerPolicy="no-referrer"
        />
      ) : (
        <span className="grid size-full place-items-center rounded-full bg-panel font-display text-lg font-bold text-neon">
          {name.slice(0, 1)}
        </span>
      )}
    </span>
  );
}
