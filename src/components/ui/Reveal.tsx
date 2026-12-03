import { motion, type HTMLMotionProps } from "motion/react";
import { EASE_RISE, IN_VIEW } from "../../lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Seconds to wait before rising (use for staggering siblings). */
  delay?: number;
};

/** Fades and lifts its children a little, once, the first time they scroll into view. */
export function Reveal({ delay = 0, transition, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={IN_VIEW}
      transition={{ duration: 1.1, delay, ease: EASE_RISE, ...transition }}
      {...props}
    />
  );
}
