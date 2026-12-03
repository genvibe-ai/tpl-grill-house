import { visit } from "../../content";
import { Embers, LOW_FIELD } from "../ui/Embers";
import { Pill } from "../ui/Pill";
import { Reveal } from "../ui/Reveal";
import { RiseLines } from "../ui/RiseLines";

const label = "text-[13px] text-muted";

/** Visit: hours as a plain two-column list, the address, the phone, then a very large closing line and the pill. */
export function Visit() {
  return (
    <section id={visit.id} className="px-gutter pt-[clamp(40px,5vw,80px)]">
      <div className="mx-auto max-w-[1480px]">
        <RiseLines
          lines={[visit.title]}
          className="font-display text-[clamp(52px,15vw,84px)] leading-[0.9] tracking-[-0.012em] lg:text-[min(6.6vw,108px)]"
        />

        <Reveal className="mt-12 grid gap-12 border-t border-line pt-10 md:grid-cols-12 md:gap-x-6 lg:mt-16">
          <div className="md:col-span-12 lg:col-span-5">
            <h3 className={label}>{visit.hoursTitle}</h3>
            <dl className="mt-5 text-[16px] sm:text-[17px]">
              {visit.hours.map((row) => (
                <div key={row.days} className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                  <dt>{row.days}</dt>
                  <dd className="text-right tabular-nums">{row.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[13px] text-muted">{visit.hoursNote}</p>
          </div>

          <div className="md:col-span-6 lg:col-span-3 lg:col-start-7">
            <h3 className={label}>{visit.addressTitle}</h3>
            <address className="mt-5 text-[17px] leading-relaxed not-italic">
              {visit.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-3 max-w-[28ch] text-[13px] leading-relaxed text-muted">{visit.addressNote}</p>
          </div>

          <div className="md:col-span-6 lg:col-span-3 lg:col-start-10">
            <h3 className={label}>{visit.contactTitle}</h3>
            <p className="mt-5 text-[17px] leading-relaxed">
              <a href={visit.phone.href} className="block transition-opacity hover:opacity-75">
                {visit.phone.label}
              </a>
              <a href={visit.email.href} className="block transition-opacity hover:opacity-75">
                {visit.email.label}
              </a>
            </p>
          </div>
        </Reveal>

        <div className="relative mt-[clamp(120px,15vw,220px)] pb-[clamp(72px,9vw,128px)]">
          <Embers
            count={visit.embers}
            field={LOW_FIELD}
            className="pointer-events-none absolute -top-[30%] -left-[var(--gutter)] z-10 h-[130%] w-[calc(100%+var(--gutter)*2)]"
          />
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <RiseLines
              as="p"
              lines={visit.closing}
              className="font-display text-[clamp(44px,13.6vw,104px)] leading-[0.88] tracking-[-0.012em] lg:text-[min(10.4vw,176px)]"
            />
            <Reveal delay={0.3} className="shrink-0 lg:pb-[1.4vw]">
              <Pill link={visit.cta} size="large" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
