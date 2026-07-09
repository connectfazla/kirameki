"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { wix, MEDIA } from "@/lib/images";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-[100dvh] w-full overflow-hidden bg-forest-900"
    >
      {/* Full-bleed valley / tea photograph with subtle parallax */}
      <motion.div style={{ y }} className="absolute inset-0 h-[116%] w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={wix(MEDIA.heroLandscape)}
          alt="Two people walking a path through terraced rice fields toward a traditional farmhouse in the misty mountains of Kitahiroshima"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </motion.div>

      {/* Scrims for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/80 via-forest-900/45 to-forest-900/92" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-forest-900/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-forest-900/90 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-content flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
        <p className="hero-rise hero-d1 mb-6 text-[13px] font-medium uppercase tracking-[0.22em] text-bone-100/80">
          Kitahiroshima · Hiroshima, Japan
        </p>

        <h1 className="hero-rise hero-d2 max-w-[15ch] font-serif text-[clamp(2.9rem,8vw,6.6rem)] font-light leading-[0.98] tracking-tightest text-bone-50">
          The Japanese countryside,{" "}
          <span className="italic text-persimmon-400">still shining</span>.
        </h1>

        <p className="hero-rise hero-d3 mt-7 max-w-[46ch] text-[17px] leading-relaxed text-bone-100/85 sm:text-[18px]">
          Immersive cultural travel in Kitahiroshima. Centuries-old traditions,
          historic farmhouse stays, and the communities keeping rural Japan
          alive.
        </p>

        <div className="hero-rise hero-d4 mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <a
            href="#footer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-persimmon px-7 py-3.5 text-[15px] font-semibold text-bone-50 transition-all duration-300 ease-editorial hover:bg-bone-50 hover:text-forest active:scale-[0.98]"
          >
            Inquire
            <ArrowRight
              size={17}
              weight="bold"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a
            href="#programs"
            className="inline-flex items-center justify-center rounded-full border border-bone-100/40 px-7 py-3.5 text-[15px] font-semibold text-bone-50 transition-colors duration-300 hover:border-bone-50 hover:bg-bone-50/10"
          >
            View programs
          </a>
        </div>
      </div>
    </section>
  );
}
