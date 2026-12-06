import { Glitch } from "./Glitch";
import { cn } from "@/lib/format";

export function SectionHeading({
  code,
  kicker,
  title,
  subtitle,
  action,
  className,
  as = "h2",
}: {
  code?: string;
  kicker: string;
  title: string;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-3xl">
        <p className="label flex items-center gap-3">
          {code ? <span className="text-neon">[{code}]</span> : null}
          <span className="h-px w-8 bg-neon/60" aria-hidden />
          {kicker}
        </p>
        <Glitch
          as={as}
          text={title}
          hover
          className={cn(
            "mt-3 font-display font-extrabold uppercase leading-[0.9] tracking-tight",
            as === "h1" ? "text-5xl sm:text-6xl md:text-7xl lg:text-8xl" : "text-4xl sm:text-5xl md:text-6xl",
          )}
        />
        {subtitle ? <div className="mt-4 max-w-2xl text-base text-mute md:text-lg">{subtitle}</div> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
