import { PlayCircle, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";
import { PRESS } from "@/lib/content";

export function AsSeenOn() {
  return (
    <section id="press" className="bg-bone-200/50 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <Reveal>
          <p className="mb-4 font-serif text-[15px] italic text-persimmon">
            As seen on
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-[18ch] font-serif text-[clamp(1.8rem,4vw,3.2rem)] font-light leading-[1.06] tracking-tightest text-forest">
            The storytellers who came to the valley.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:gap-10">
          {PRESS.map((v, i) => (
            <Reveal key={v.url} delay={0.08 * i}>
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                aria-label={`Watch on YouTube: ${v.title} by ${v.channel}`}
              >
                <figure className="relative overflow-hidden rounded-[5px] bg-forest-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={v.thumb}
                    alt={`${v.channel}: ${v.title}`}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-[1.2s] ease-editorial group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-forest-900/10 transition-colors duration-300 group-hover:bg-forest-900/25" />
                  <PlayCircle
                    weight="fill"
                    className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-bone-50/90 drop-shadow-lg transition-all duration-300 ease-editorial group-hover:scale-110 group-hover:text-persimmon"
                  />
                </figure>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[14px] font-semibold text-persimmon">
                      {v.channel}
                    </p>
                    <h3 className="mt-1 max-w-[30ch] font-serif text-xl font-normal leading-snug tracking-tight text-forest">
                      {v.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    size={22}
                    weight="bold"
                    className="mt-1 flex-none text-forest-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-persimmon"
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
