import { footer, site } from "../../content";

/** A small footer: the name, three links, one copyright line. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-gutter">
      <div className="mx-auto flex max-w-[1480px] flex-col gap-6 border-t border-line py-10 md:flex-row md:items-center md:justify-between">
        <a href="#top" className="font-display text-[22px] leading-none">
          {site.name}
        </a>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[13px] tracking-[0.02em]">
            {footer.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="opacity-85 transition-opacity hover:opacity-100">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-[13px] text-muted">
          © {year} {site.name}. {site.legalLine}
        </p>
      </div>
    </footer>
  );
}
