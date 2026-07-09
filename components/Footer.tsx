import { InstagramLogo, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "./Reveal";
import { Logo } from "./Logo";
import { NAV, CONTACT, LEGAL } from "@/lib/content";

export function Footer() {
  return (
    <footer id="footer" className="bg-forest-900 pb-10 pt-24 text-bone-100 sm:pt-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid gap-14 md:grid-cols-12">
          {/* Inquiry callout */}
          <Reveal className="md:col-span-6">
            <h2 className="max-w-[14ch] font-serif text-[clamp(2.2rem,5vw,4.2rem)] font-light leading-[1] tracking-tightest text-bone-50">
              Come find the quiet.
            </h2>
            <p className="mt-6 max-w-[40ch] text-[16px] leading-relaxed text-bone-100/70">
              Tell us who&rsquo;s travelling and what you&rsquo;re hoping for.
              We&rsquo;ll shape a program around it.
            </p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-persimmon px-7 py-3.5 text-[15px] font-semibold text-bone-50 transition-all duration-300 ease-editorial hover:bg-bone-50 hover:text-forest active:scale-[0.98]"
            >
              Inquire
              <ArrowUpRight
                size={17}
                weight="bold"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Reveal>

          {/* Nav + contact */}
          <div className="grid gap-10 sm:grid-cols-2 md:col-span-6">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-bone-100/45">
                Explore
              </p>
              <ul className="mt-5 space-y-3 text-[15.5px]">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-bone-100/80 transition-colors hover:text-persimmon-400"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-bone-100/45">
                Reach us
              </p>
              <address className="mt-5 space-y-4 not-italic text-[15px] leading-relaxed text-bone-100/80">
                <p className="max-w-[30ch]">{CONTACT.address}</p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="block transition-colors hover:text-persimmon-400"
                >
                  {CONTACT.email}
                </a>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-persimmon-400"
                >
                  <InstagramLogo size={18} weight="regular" />
                  {CONTACT.instagramHandle}
                </a>
              </address>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col gap-6 border-t border-bone-100/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo light className="h-8" />
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-bone-100/55">
            {LEGAL.map((item) => (
              <li key={item}>
                <a href="#" className="transition-colors hover:text-bone-100">
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[13px] text-bone-100/45">
            © {new Date().getFullYear()} Kirameki
          </p>
        </div>
      </div>
    </footer>
  );
}
