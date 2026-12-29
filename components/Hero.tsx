
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">

      {/* Background image */}
      <div className="absolute inset-0">
      <Image
  src="/images/hero/temple-hero.png"
  alt="Traditional Indian temple stone architecture"
  fill
  priority
  sizes="100vw"
  className="object-cover object-center"
/>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#171819]/55" />

      {/* Left gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#171819]/95 via-[#171819]/65 to-transparent" />

      {/* Bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#171819]/80 via-transparent to-[#171819]/30" />

      {/* Content */}
      <div className="site-container relative z-10 w-full pt-24">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-3xl"
        >

          <span className="mb-7 block text-[11px] font-medium tracking-[0.35em] text-silver">
            TRADITION · CRAFTSMANSHIP · ARCHITECTURE
          </span>

          <h1 className="font-heading text-5xl leading-[1.08] text-stone-ivory sm:text-6xl md:text-7xl lg:text-[82px]">
            Carved in Stone.
            <br />
            <span className="text-silver">
              Built for Eternity.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-sm leading-8 text-stone-ivory/75 md:text-base">
            Creating timeless sacred spaces through the art
            of traditional Indian temple architecture,
            intricate stone craftsmanship and enduring design.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">

            <Link
              href="#projects"
              className="border border-silver bg-silver px-7 py-4 text-xs font-medium tracking-[0.12em] text-stone-bg transition-all duration-300 hover:bg-transparent hover:text-stone-ivory"
            >
              EXPLORE OUR WORK
            </Link>

            <Link
              href="#about"
              className="text-xs tracking-[0.12em] text-stone-ivory transition-colors hover:text-silver"
            >
              DISCOVER OUR STORY →
            </Link>

          </div>
        </motion.div>

      </div>

      {/* Bottom architectural label */}
      <div className="absolute bottom-8 left-0 z-10 w-full">
        <div className="site-container flex items-center justify-between">
          <span className="text-[10px] tracking-[0.25em] text-stone-ivory/60">
            THE ART OF SACRED ARCHITECTURE
          </span>

          <span className="text-[10px] tracking-[0.2em] text-stone-ivory/60">
            SCROLL TO EXPLORE ↓
          </span>
        </div>
      </div>

    </section>
  );
}
