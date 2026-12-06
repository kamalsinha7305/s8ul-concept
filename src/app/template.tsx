"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

// Set after the first client render. The server and the initial hydration never play the wipe
// (the boot screen covers the first load); every client-side navigation after that does.
let hydrated = false;

/** HUD wipe between pages: an angled neon panel sweeps across, then the page fades in. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [animateIn] = useState(() => typeof window !== "undefined" && hydrated);
  useEffect(() => {
    hydrated = true;
  }, []);

  return (
    <>
      {animateIn ? (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[60] origin-right bg-neon"
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
            style={{ clipPath: "polygon(6% 0, 100% 0, 94% 100%, 0 100%)" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[61] origin-right bg-ink"
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.7, 0, 0.2, 1] }}
            style={{ clipPath: "polygon(6% 0, 100% 0, 94% 100%, 0 100%)" }}
          />
        </>
      ) : null}
      <motion.div initial={animateIn ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.45, delay: 0.15 }}>
        {children}
      </motion.div>
    </>
  );
}
