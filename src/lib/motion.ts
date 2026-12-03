/** House easing, the same curve the headline rises on: a quick start and a long, soft landing. */
export const EASE_RISE = [0.16, 0.84, 0.2, 1] as const;

/** Shared settings for scroll reveals (whileInView): once, a little before fully in view. */
export const IN_VIEW = { once: true, margin: "0px 0px -12% 0px" } as const;
