import { Reveal } from "./Reveal";
import { LOCATIONS } from "@/lib/content";
import { wix } from "@/lib/images";

export function Locations() {
  const [lead, ...others] = LOCATIONS;

  return (
    <section id="locations" className="bg-bone-100 py-28 sm:py-40">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-[18ch] font-serif text-[clamp(2rem,5vw,4rem)] font-light leading-[1.04] tracking-tightest text-forest">
            Stay in a home with a history.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-forest-600">
            Three restored houses across the valley, each with its own character
            and its own reason to slow down.
          </p>
        </Reveal>

        {/* Lead location — large split */}
        <div className="mt-16 grid gap-8 md:grid-cols-12 md:items-center lg:gap-14">
          <Reveal className="md:col-span-7">
            <figure className="overflow-hidden rounded-[4px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={wix(lead.image, 1400, 1000, "ootaya.jpg")}
                alt={`${lead.name}, a restored 1930s farmhouse`}
                loading="lazy"
                className="aspect-[7/5] w-full object-cover transition-transform duration-[1.4s] ease-editorial hover:scale-[1.03]"
              />
            </figure>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.2em] text-persimmon">
              {lead.tag}
            </p>
            <h3 className="mt-3 flex items-baseline gap-3 font-serif text-4xl font-light tracking-tightest text-forest sm:text-5xl">
              {lead.name}
              <span className="text-2xl font-normal text-forest-400">
                {lead.kanji}
              </span>
            </h3>
            <p className="mt-5 max-w-[42ch] text-[16.5px] leading-relaxed text-forest-600">
              {lead.body}
            </p>
            <p className="mt-6 border-t hairline pt-4 text-[14px] font-medium text-forest-500">
              Sleeps {lead.capacity}
            </p>
          </Reveal>
        </div>

        {/* Two supporting locations — grid */}
        <div className="mt-8 grid gap-8 md:mt-14 md:grid-cols-2 lg:gap-10">
          {others.map((loc, i) => (
            <Reveal key={loc.name} delay={0.08 * i}>
              <article className="group">
                <figure className="overflow-hidden rounded-[4px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={wix(loc.image, 1100, 1300, "stay.jpg")}
                    alt={`${loc.name} guesthouse`}
                    loading="lazy"
                    className="aspect-[11/12] w-full object-cover transition-transform duration-[1.4s] ease-editorial group-hover:scale-[1.03]"
                  />
                </figure>
                <p className="mt-6 text-[12.5px] font-semibold uppercase tracking-[0.2em] text-persimmon">
                  {loc.tag}
                </p>
                <h3 className="mt-2 flex items-baseline gap-3 font-serif text-3xl font-light tracking-tightest text-forest">
                  {loc.name}
                  <span className="text-xl font-normal text-forest-400">
                    {loc.kanji}
                  </span>
                </h3>
                <p className="mt-3 max-w-[46ch] text-[15.5px] leading-relaxed text-forest-600">
                  {loc.body}
                </p>
                <p className="mt-4 text-[13.5px] font-medium text-forest-500">
                  Sleeps {loc.capacity}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
