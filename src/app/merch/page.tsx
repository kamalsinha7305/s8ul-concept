import type { Metadata } from "next";
import { getShop } from "@/lib/shop";
import { formatDate, formatINR } from "@/lib/format";
import { STORE_URL } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductShowcase } from "@/components/merch/ProductShowcase";
import { Reveal } from "@/components/fx/Reveal";

export const metadata: Metadata = {
  title: "Merch",
  description: "The iQOO SouL 2026 jersey and limited drops, with live prices and stock from the official S8UL store (s8ul.club).",
};

const PERKS = [
  { icon: "⛟", title: "Free shipping", body: "Delivered to your doorstep" },
  { icon: "⛨", title: "Secured payments", body: "Checkout on the official store" },
  { icon: "☏", title: "Customer support", body: "Handled by the S8UL store team" },
];

export default async function MerchPage() {
  const shop = await getShop();
  const cheapest = Math.min(...shop.products.map((p) => p.minPrice));

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-4 pt-10 sm:px-6">
        <SectionHeading
          as="h1"
          code="06"
          kicker="The armory"
          title="Wear the colours"
          subtitle={
            <>
              Official kit from <b className="text-text">s8ul.club</b>, starting at {formatINR(cheapest)}. Prices and stock come straight from the
              store, and checkout happens there.
            </>
          }
          action={
            <a href={STORE_URL} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Visit s8ul.club ↗
            </a>
          }
        />
        <div className="grid gap-px border border-edge bg-edge sm:grid-cols-3">
          {PERKS.map((p) => (
            <div key={p.title} className="flex items-center gap-4 bg-ink p-5">
              <span className="grid size-11 place-items-center bg-neon/10 text-xl text-neon">{p.icon}</span>
              <span>
                <span className="block font-hud text-sm font-bold uppercase tracking-wider">{p.title}</span>
                <span className="text-sm text-mute">{p.body}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto mt-20 max-w-[1400px] space-y-32 px-4 sm:px-6">
        {shop.products.map((p, i) => (
          <Reveal key={p.id}>
            <ProductShowcase product={p} reverse={i % 2 === 1} />
          </Reveal>
        ))}
      </div>

      <section className="mx-auto mt-24 max-w-[1400px] px-4 sm:px-6">
        <p className="border-t border-edge pt-6 font-hud text-xs uppercase tracking-[0.16em] text-mute">
          {shop.source === "live"
            ? "Live data from s8ul.club · refreshed every 15 minutes."
            : `Showing saved store data from ${formatDate(shop.fetchedAt)}. Check s8ul.club for current stock.`}{" "}
          Size charts are on each product page.
        </p>
      </section>
    </>
  );
}
