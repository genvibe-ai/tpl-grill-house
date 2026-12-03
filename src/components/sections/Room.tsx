import { room } from "../../content";
import { Drift } from "../ui/Drift";
import { RiseLines } from "../ui/RiseLines";

/** The room: one full-width band of the dining room by firelight, one line of large type over its dark part. */
export function Room() {
  return (
    <section id={room.id} className="relative isolate h-[clamp(560px,86svh,980px)] overflow-hidden">
      <Drift image={room.image} amount={9} position="68% 50%" fill className="-z-10" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--theme-canvas)_70%,transparent)_0%,transparent_45%,transparent_78%,color-mix(in_srgb,var(--theme-canvas)_75%,transparent)_100%)]"
      />
      <div className="px-gutter pt-[clamp(72px,11vh,128px)]">
        <RiseLines
          lines={[room.line]}
          className="max-w-[11ch] font-display text-[clamp(46px,12.6vw,72px)] leading-[0.92] tracking-[-0.012em] text-balance md:max-w-[16ch] lg:text-[min(7.4vw,124px)]"
        />
      </div>
      <p className="absolute right-[var(--gutter)] bottom-6 text-[13px] text-muted">{room.caption}</p>
    </section>
  );
}
