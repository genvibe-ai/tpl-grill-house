import { motion, type Variants } from "motion/react";
import { EASE_RISE, IN_VIEW } from "../../lib/motion";

type RiseLinesProps = {
  /** One entry per line. */
  lines: string[];
  /** A heading (default) or a plain paragraph set large. */
  as?: "h2" | "p";
  className?: string;
};

const line: Variants = {
  // 140%: far enough below its clip that no ascender peeks out before the rise.
  hidden: { y: "140%" },
  shown: (i: number) => ({ y: 0, transition: { duration: 1.3, delay: i * 0.12, ease: EASE_RISE } }),
};

/**
 * Large display type whose lines rise once into place, the way the first
 * screen's headline does, when it first scrolls into view. Each line is
 * clipped by its own box, so the letters come up from below a line.
 */
export function RiseLines({ lines, as = "h2", className }: RiseLinesProps) {
  const Tag = as === "p" ? motion.p : motion.h2;
  return (
    <Tag className={className} initial="hidden" whileInView="shown" viewport={IN_VIEW} aria-label={lines.join(" ")}>
      {lines.map((text, i) => (
        // The clip reaches 0.3em below the line so descenders (g, p, y) are never cut;
        // the negative margin gives that room back, so lines sit at the heading's line-height.
        <span key={text} aria-hidden className="-mb-[0.34em] block overflow-hidden pt-[0.04em] pr-[0.04em] pb-[0.3em]">
          <motion.span className="block" variants={line} custom={i}>
            {text}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
