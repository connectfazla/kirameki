import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";
import { wix, MEDIA } from "@/lib/images";

export function Consultation() {
  return (
    <section id="consultation" className="bg-bone-200/60 py-24 sm:py-32">
      <div className="mx-auto grid max-w-content items-center gap-12 px-5 sm:px-8 md:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 md:order-1">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.2em] text-persimmon">
            One to one with Kira
          </p>
          <h2 className="mt-4 font-serif text-[clamp(1.9rem,4vw,3.2rem)] font-light leading-[1.08] tracking-tightest text-forest">
            Planning a trip, a move, or a life in the countryside?
          </h2>
          <p className="mt-6 max-w-[46ch] text-[16.5px] leading-relaxed text-forest-600">
            Book a private session for trip planning, relocation guidance, rural
            living advice, and cultural immersion. Real answers from someone who
            lives here.
          </p>
          <a
            href="#footer"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-[15px] font-semibold text-bone-50 transition-all duration-300 ease-editorial hover:bg-persimmon active:scale-[0.98]"
          >
            Book a consultation
            <ArrowRight
              size={17}
              weight="bold"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </Reveal>

        <Reveal delay={0.1} className="order-1 md:order-2">
          <figure className="overflow-hidden rounded-[4px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={wix(MEDIA.countryside, 1200, 1400, "consultation.jpg")}
              alt="A quiet path through the rural landscape of Kitahiroshima"
              loading="lazy"
              className="aspect-[6/7] w-full object-cover"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
