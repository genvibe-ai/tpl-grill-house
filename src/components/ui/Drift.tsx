import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { ImageAsset } from "../../types";
import { cx } from "../../lib/cx";

type DriftProps = {
  image: ImageAsset;
  /** How far the picture drifts as the page scrolls past, in percent of the frame's height (each way). */
  amount?: number;
  /** CSS object-position, e.g. "70% 50%". */
  position?: string;
  /** Classes for the frame (size, aspect ratio). */
  className?: string;
  /** Fill the nearest positioned parent (a full-bleed band) instead of sitting in the flow. */
  fill?: boolean;
  /** Pictures on the first screen load at once; every other one loads lazily. */
  eager?: boolean;
};

/**
 * A picture in a clipped frame that drifts slowly against the scroll, as if
 * it sat a little further back than the page. Still for people who ask for less motion.
 */
export function Drift({ image, amount = 6, position = "50% 50%", className, fill = false, eager = false }: DriftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The picture is taller than its frame by `amount` percent at each end; a translate in
  // percent is measured on the picture itself, so scale it down to stay inside that margin.
  const travel = (amount / (100 + amount * 2)) * 100;
  const y = useTransform(scrollYProgress, [0, 1], [`${-travel}%`, `${travel}%`]);

  return (
    <div ref={ref} className={cx(fill ? "absolute inset-0" : "relative", "overflow-hidden", className)}>
      <motion.img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={{
          y: still ? 0 : y,
          objectPosition: position,
          top: `${-amount}%`,
          height: `${100 + amount * 2}%`,
        }}
        className="absolute left-0 w-full max-w-none object-cover"
      />
    </div>
  );
}
