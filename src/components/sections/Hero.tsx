import { hero, nav, site } from "../../content";
import { Embers, HERO_FIELD } from "../ui/Embers";
import { Pill } from "../ui/Pill";

/**
 * The first screen (styles: `.hero-fire` in src/index.css). The photograph pushes in
 * slowly; the headline's lines rise once; the bright parts of the same photograph
 * (`hero.front`) sit over the lower part of the letters, and embers drift up in front.
 */
export function Hero() {
  return (
    <header id="top" className="hero-fire">
      <img
        className="plate"
        src={hero.image.src}
        alt={hero.image.alt}
        width={hero.image.width}
        height={hero.image.height}
        fetchPriority="high"
        decoding="async"
      />
      <div className="shade" aria-hidden />

      <h1 aria-label={hero.headline.join(" ")}>
        {hero.headline.map((line, i) => (
          <span key={line} aria-hidden>
            <span style={{ animationDelay: `${i * 0.12}s` }}>{line}</span>
          </span>
        ))}
      </h1>

      <img
        className="front"
        src={hero.front.src}
        alt={hero.front.alt}
        width={hero.front.width}
        height={hero.front.height}
        aria-hidden
        decoding="async"
      />
      <Embers count={hero.embers} field={HERO_FIELD} />

      <nav aria-label="Main">
        <a className="brand" href="#top">
          {site.name}
        </a>
        <div className="links">
          {nav.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <Pill link={nav.book} />
      </nav>

      <div className="foot">
        <p>{hero.intro}</p>
        <p className="when">
          {hero.details.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
    </header>
  );
}
