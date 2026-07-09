import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";
import { PROGRAMS } from "@/lib/content";
import { wix } from "@/lib/images";

export function Programs() {
  const [featured, ...rest] = PROGRAMS;

  return (
    <section id="programs" className="bg-forest-800 py-28 text-bone-100 sm:py-36">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="max-w-[16ch] font-serif text-[clamp(2rem,4.5vw,3.6rem)] font-light leading-[1.05] tracking-tightest text-bone-50">
              Four ways to meet the countryside.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[34ch] text-[16px] leading-relaxed text-bone-100/70">
              Every visit is built around your pace, from a weekend on the farm
              to months living in the valley.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Featured program */}
          <Reveal className="lg:col-span-7">
            <a
              href="#footer"
              className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[6px] p-8 sm:p-10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={wix(featured.image, 1200, 1000, "custom.jpg")}
                alt="Guests taking part in a hands-on cultural activity"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-editorial group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/40 to-forest-900/10" />
              <div className="relative">
                <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-persimmon-400">
                  {featured.meta}
                </p>
                <h3 className="font-serif text-4xl font-light tracking-tightest text-bone-50 sm:text-5xl">
                  {featured.name}
                </h3>
                <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-bone-100/85">
                  {featured.body}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-bone-50">
                  Start planning
                  <ArrowUpRight
                    size={17}
                    weight="bold"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </a>
          </Reveal>

          {/* Three compact programs */}
          <div className="grid gap-4 lg:col-span-5">
            {rest.map((p, i) => (
              <Reveal key={p.name} delay={0.06 * (i + 1)}>
                <a
                  href="#footer"
                  className="group flex items-center gap-5 rounded-[6px] border border-bone-100/12 bg-forest-700/40 p-5 transition-colors duration-300 hover:border-persimmon/60 hover:bg-forest-700 sm:p-6"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={wix(p.image, 320, 320, "program.jpg")}
                    alt=""
                    loading="lazy"
                    className="hidden h-24 w-24 flex-none rounded-[4px] object-cover sm:block"
                  />
                  <div className="min-w-0">
                    <h3 className="font-serif text-2xl font-normal tracking-tight text-bone-50">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-persimmon-400">
                      {p.meta}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-bone-100/70">
                      {p.body}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    weight="bold"
                    className="ml-auto hidden flex-none self-start text-bone-100/50 transition-all duration-300 group-hover:text-persimmon-400 sm:block"
                  />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
