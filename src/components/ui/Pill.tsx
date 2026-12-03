import type { Link } from "../../types";
import { cx } from "../../lib/cx";

type PillProps = {
  link: Link;
  /** "large" for the closing line; the style is the same. */
  size?: "default" | "large";
  className?: string;
};

/** The page's one button style: a cream pill ("Book a table"). Use it for every call to action. */
export function Pill({ link, size = "default", className }: PillProps) {
  return (
    <a href={link.href} className={cx("pill", size === "large" && "pill-large", className)}>
      {link.label}
    </a>
  );
}
