"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { TiltCard } from "@/components/fx/TiltCard";
import { fireConfetti } from "@/components/fx/Confetti";
import { useGame } from "@/components/providers/GameProvider";
import { cn, formatINR } from "@/lib/format";
import type { Product } from "@/lib/types";

/**
 * A product "loadout" screen: 3D flip between front and back images, size picker with live stock,
 * and a Buy button that opens the product on s8ul.club with the chosen size preselected.
 */
export function ProductShowcase({ product, reverse = false }: { product: Product; reverse?: boolean }) {
  const firstAvailable = product.variants.find((v) => v.available) ?? product.variants[0];
  const [variantId, setVariantId] = useState<number | null>(null);
  const [side, setSide] = useState(0);
  const [buying, setBuying] = useState(false);
  const { unlock } = useGame();

  const variant = product.variants.find((v) => v.id === variantId) ?? null;
  const price = variant?.price ?? firstAvailable?.price ?? product.minPrice;
  const buyUrl = variant ? `${product.url}?variant=${variant.id}` : product.url;
  const front = product.images[0];
  const back = product.images[1];
  const stockLeft = product.variants.filter((v) => v.available).length;

  const buy = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (buying) return;
    setBuying(true);
    fireConfetti({ x: e.clientX, y: e.clientY, count: 60, spread: 50 });
    // Short "loading" beat, then hand off to the official store.
    window.setTimeout(() => {
      window.open(buyUrl, "_blank", "noopener,noreferrer");
      setBuying(false);
    }, 650);
  };

  return (
    <article className={cn("grid items-center gap-10 lg:grid-cols-2 lg:gap-16", reverse && "lg:[&>*:first-child]:order-2")}>
      {/* Gallery */}
      <div className="relative">
        <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgb(47_123_255/0.35),transparent_65%)] blur-3xl" aria-hidden />
        <TiltCard className="hud hud-lg [--hud-fill:radial-gradient(circle_at_50%_35%,#16202d,#0a0e14_70%)]">
          <div className="relative aspect-square [perspective:1400px]">
            <motion.div
              className="relative size-full [transform-style:preserve-3d]"
              animate={{ rotateY: side * 180 }}
              transition={{ type: "spring", stiffness: 90, damping: 16 }}
            >
              {[front, back].map((img, i) =>
                img ? (
                  <div key={img.src} className="absolute inset-0 grid place-items-center p-8 [backface-visibility:hidden]" style={{ transform: i ? "rotateY(180deg)" : undefined }}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 45vw, 90vw"
                      className="object-contain p-6 drop-shadow-[0_30px_40px_rgb(0_0_0/0.6)]"
                    />
                  </div>
                ) : null,
              )}
            </motion.div>
            <div className="label absolute left-4 top-4">{side ? "Rear view" : "Front view"}</div>
            {product.limited ? (
              <div className="absolute right-4 top-4 bg-flame px-2 py-1 font-hud text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink">Limited</div>
            ) : null}
          </div>
        </TiltCard>
        {back ? (
          <div className="mt-4 flex justify-center gap-2">
            {["Front", "Back"].map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setSide(i)}
                aria-pressed={side === i}
                className={cn("btn !px-4 !py-2 !text-[0.7rem]", side === i ? "btn-primary" : "btn-ghost")}
              >
                {label}
              </button>
            ))}
            <button type="button" onClick={() => setSide((s) => (s ? 0 : 1))} className="btn btn-ghost !px-4 !py-2 !text-[0.7rem]">
              ⟲ Flip
            </button>
          </div>
        ) : null}
      </div>

      {/* Loadout panel */}
      <div>
        <p className="label">
          <span className="text-neon">{product.limited ? "Limited drop" : "Official kit"}</span> · s8ul.club
        </p>
        <h3 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.9] md:text-6xl">{product.title}</h3>
        {product.subtitle ? <p className="mt-2 font-hud text-lg uppercase tracking-[0.12em] text-soul">{product.subtitle}</p> : null}

        <div className="mt-6 flex items-end gap-4">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={price}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              className="font-display text-5xl font-bold text-neon"
            >
              {formatINR(price)}
            </motion.span>
          </AnimatePresence>
          <span className="pb-2 text-sm text-mute">Tax included · Free shipping</span>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <p className="label">Select size</p>
            <p className="font-hud text-xs text-mute">
              {stockLeft}/{product.variants.length} sizes in stock
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
            {product.variants.map((v) => {
              const selected = v.id === variantId;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={!v.available}
                  onClick={() => {
                    setVariantId(v.id);
                    unlock("fitting-room");
                  }}
                  className={cn(
                    "relative min-w-14 px-3 py-2.5 font-hud text-sm font-bold transition-all [clip-path:polygon(8px_0,100%_0,100%_calc(100%-8px),calc(100%-8px)_100%,0_100%,0_8px)]",
                    selected
                      ? "bg-neon text-ink shadow-[0_0_20px_rgb(185_246_60/0.4)]"
                      : v.available
                        ? "bg-white/5 text-text hover:bg-white/10"
                        : "cursor-not-allowed bg-white/[0.02] text-mute/50 line-through",
                  )}
                  title={v.available ? `${v.size} · ${formatINR(v.price)}` : `${v.size} · sold out`}
                >
                  {v.size}
                </button>
              );
            })}
          </div>
          <p className="mt-2 min-h-5 text-xs text-mute">
            {variant ? (
              <>
                Size <b className="text-text">{variant.size}</b> selected. It will be ready to buy on s8ul.club.
              </>
            ) : (
              "Pick a size, or choose it on the store."
            )}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={buyUrl} onClick={buy} className="btn btn-primary min-w-56 justify-center" aria-busy={buying}>
            {buying ? (
              <span className="flex items-center gap-2">
                <span className="h-1 w-16 overflow-hidden bg-ink/30">
                  <span className="boot-bar block h-full bg-ink" style={{ animationDuration: "0.6s" }} />
                </span>
                Equipping…
              </span>
            ) : (
              <>Buy on s8ul.club ↗</>
            )}
          </a>
        </div>

        <div className="mt-8 space-y-3 border-t border-edge pt-6 text-mute">
          {product.description.slice(0, 2).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {product.stars.length ? (
          <div className="mt-6">
            <p className="label mb-3">Five stars above the crest</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {product.stars.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-2 font-hud text-sm uppercase tracking-wide"
                >
                  <span className="text-gold drop-shadow-[0_0_8px_rgb(255_196_77/0.7)]">★</span>
                  {s}
                </motion.li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}
