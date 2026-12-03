import { fire } from "../../content";
import { Drift } from "../ui/Drift";
import { Reveal } from "../ui/Reveal";
import { RiseLines } from "../ui/RiseLines";

/** "One fire. No gas. Nothing hidden.": a statement in very large type beside one tall picture of the coals. */
export function Fire() {
  return (
    <section id={fire.id} className="px-gutter py-[clamp(88px,10vw,168px)]">
      <div className="mx-auto grid max-w-[1480px] gap-y-14 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-20">
        <RiseLines
          lines={fire.statement}
          className="font-display text-[clamp(58px,19.5vw,112px)] leading-[0.9] tracking-[-0.012em] lg:col-span-7 lg:row-start-1 lg:text-[min(11.6vw,190px)]"
        />

        <figure className="md:ml-auto md:w-[min(100%,540px)] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:w-auto lg:pt-[clamp(40px,9vw,150px)]">
          <Drift image={fire.image} amount={7} className="aspect-[3/4] w-full" />
          <figcaption className="mt-4 text-[13px] leading-relaxed text-muted">
            <span className="text-accent">{fire.caption.lead}</span> {fire.caption.text}
          </figcaption>
        </figure>

        <div className="grid max-w-[36ch] gap-6 text-[16.5px] leading-[1.65] text-muted lg:col-span-4 lg:col-start-3 lg:row-start-2 lg:self-end">
          {fire.paragraphs.map((text, i) => (
            <Reveal key={text.slice(0, 24)} delay={i * 0.08}>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
