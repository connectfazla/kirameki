import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import { SUPPORT } from "@/lib/content";
import { wix, MEDIA } from "@/lib/images";

export function Support() {
  return (
    <section id="support" className="relative overflow-hidden bg-forest-900 py-28 text-bone-100 sm:py-36">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={wix(MEDIA.temple, 2000, 1100, "temple.jpg")}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-forest-900/70" />

      <div className="relative mx-auto max-w-content px-5 sm:px-8">
        <Reveal>
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-persimmon-400">
            Help keep the countryside shining
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-5 max-w-[20ch] font-serif text-[clamp(2rem,5vw,4rem)] font-light leading-[1.05] tracking-tightest text-bone-50">
            Kirameki means glimmer. Help us keep it lit.
          </h2>
        </Reveal>

        <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-[6px] border border-bone-100/12 sm:grid-cols-3">
          {SUPPORT.map((s) => (
            <RevealItem
              key={s.title}
              className="bg-forest-800/60 p-8 backdrop-blur-sm transition-colors duration-300 hover:bg-forest-700/70"
            >
              <h3 className="font-serif text-2xl font-normal tracking-tight text-bone-50">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-bone-100/75">
                {s.body}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <a
            href="#footer"
            className="mt-12 inline-flex items-center justify-center rounded-full bg-persimmon px-8 py-3.5 text-[15px] font-semibold text-bone-50 transition-all duration-300 ease-editorial hover:bg-bone-50 hover:text-forest active:scale-[0.98]"
          >
            Support the mission
          </a>
        </Reveal>
      </div>
    </section>
  );
}
