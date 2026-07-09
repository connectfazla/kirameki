"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { List, X } from "@phosphor-icons/react";
import { NAV } from "@/lib/content";
import { Logo } from "./Logo";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-editorial ${
        solid
          ? "bg-bone-100/90 backdrop-blur-md border-b hairline"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-content items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Kirameki, home"
          className="flex items-center"
        >
          <Logo light={!solid} className="h-8 sm:h-9" />
        </a>

        <ul
          className={`hidden items-center gap-8 text-[14px] font-medium lg:flex transition-colors duration-500 ${
            solid ? "text-forest-600" : "text-bone-100/85"
          }`}
        >
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative py-1 transition-colors duration-300 hover:text-persimmon"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#footer"
            className={`hidden rounded-full px-5 py-2.5 text-[14px] font-semibold transition-all duration-300 ease-editorial active:scale-[0.97] sm:inline-flex ${
              solid
                ? "bg-forest text-bone-50 hover:bg-persimmon"
                : "bg-bone-50 text-forest hover:bg-persimmon hover:text-bone-50"
            }`}
          >
            Inquire
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden transition-colors ${
              solid ? "text-forest" : "text-bone-50"
            }`}
          >
            {open ? <X size={22} weight="regular" /> : <List size={22} weight="regular" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="border-t hairline bg-bone-100 lg:hidden"
          >
            <ul className="mx-auto flex max-w-content flex-col px-5 py-4 sm:px-8">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block border-b hairline py-4 font-serif text-2xl text-forest transition-colors hover:text-persimmon"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#footer"
                  onClick={() => setOpen(false)}
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-forest px-5 py-3.5 text-[15px] font-semibold text-bone-50"
                >
                  Inquire
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
