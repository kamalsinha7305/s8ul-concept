import { cn, formatCompact } from "@/lib/format";

export function LiveBadge({ viewers, className, size = "md" }: { viewers?: number | null; className?: string; size?: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 bg-live font-hud font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_18px_rgb(255_46_77/0.55)]",
        size === "sm" ? "px-1.5 py-0.5 text-[0.6rem]" : "px-2 py-1 text-[0.68rem]",
        className,
      )}
    >
      <span className="size-1.5 animate-pulse rounded-full bg-white" aria-hidden />
      Live
      {viewers ? <span className="font-medium tracking-normal opacity-90">· {formatCompact(viewers)}</span> : null}
    </span>
  );
}
