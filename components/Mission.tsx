import { Reveal } from "./Reveal";
import { wix, MEDIA } from "@/lib/images";

export function Mission() {
  return (
    <section id="mission" className="relative bg-bone-100 py-28 sm:py-40">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <Reveal>
          <p className="mb-6 font-serif text-[15px] italic text-persimmon">
            A journey of connection, community, and culture.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="max-w-[20ch] font-serif text-[clamp(2rem,5vw,4rem)] font-light leading-[1.05] tracking-tightest text-forest">
            We help revitalize rural Japan through sustainable tourism and
            cultural preservation.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-12 md:items-end">
          <Reveal delay={0.1} className="md:col-span-5">
            <p className="max-w-[42ch] text-[17px] leading-relaxed text-forest-600">
              Kirameki connects visitors with the people, traditions, and
              landscapes of Kitahiroshima. Not as spectators, but as guests who
              stay in historic homes, cook over a kamado, and work alongside the
              families who have tended these mountains for generations.
            </p>
            <a
              href="#locations"
              className="mt-8 inline-flex items-center gap-2 border-b border-forest/30 pb-1 text-[15px] font-semibold text-forest transition-colors hover:border-persimmon hover:text-persimmon"
            >
              See where you&rsquo;ll stay
            </a>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-7">
            <figure className="overflow-hidden rounded-[4px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={wix(MEDIA.kagura, 1400, 900, "kagura.jpg")}
                alt="A kagura performer in traditional costume during a village festival"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-[1.2s] ease-editorial hover:scale-[1.03]"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
