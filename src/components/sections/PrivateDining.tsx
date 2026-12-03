import { privateDining } from "../../content";
import { Drift } from "../ui/Drift";
import { Pill } from "../ui/Pill";
import { Reveal } from "../ui/Reveal";
import { RiseLines } from "../ui/RiseLines";

/** Private dining: the long table. A picture on one side; a description, three facts and one pill on the other. */
export function PrivateDining() {
  return (
    <section id={privateDining.id} className="px-gutter py-[clamp(88px,10vw,168px)]">
      <div className="mx-auto grid max-w-[1480px] gap-14 lg:grid-cols-12 lg:items-center lg:gap-x-6">
        <Drift image={privateDining.image} amount={6} className="aspect-[4/3] w-full lg:col-span-7" />

        <div className="lg:col-span-4 lg:col-start-9">
          <RiseLines
            lines={[privateDining.title]}
            className="font-display text-[clamp(52px,15vw,84px)] leading-[0.9] tracking-[-0.012em] lg:text-[min(6.6vw,108px)]"
          />
          <Reveal>
            <p className="mt-8 max-w-[40ch] text-[16.5px] leading-[1.65] text-muted">{privateDining.description}</p>
            <dl className="mt-10 border-b border-line">
              {privateDining.facts.map((fact) => (
                <div key={fact.term} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-line py-4">
                  <dt className="pt-px text-[13px] text-muted">{fact.term}</dt>
                  <dd className="text-[15.5px] leading-snug">{fact.detail}</dd>
                </div>
              ))}
            </dl>
            <Pill link={privateDining.cta} className="mt-10" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
