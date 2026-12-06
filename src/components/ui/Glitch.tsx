import { cn } from "@/lib/format";

type Tag = "h1" | "h2" | "h3" | "span" | "p";

/** Text with an RGB-split glitch. `hover` limits the effect to pointer hover. */
export function Glitch({ text, as = "span", className, hover = false }: { text: string; as?: Tag; className?: string; hover?: boolean }) {
  const Tag = as;
  return (
    <Tag className={cn("glitch", hover && "glitch-hover", className)} data-text={text}>
      {text}
    </Tag>
  );
}
