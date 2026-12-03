import { useMemo } from "react";
import { menu } from "../../content";
import { Reveal } from "../ui/Reveal";
import { RiseLines } from "../ui/RiseLines";

/** Tonight's menu, set like a printed card: groups, dotted leaders, one inset picture. */
export function Menu() {
  const today = useMemo(
    () => new Intl.DateTimeFormat(menu.dateLocale, { weekday: "long", day: "numeric", month: "long" }).format(new Date()),
    [],
  );

  return (
    <section id={menu.id} className="px-gutter py-[clamp(88px,10vw,168px)]">
      <div className="mx-auto max-w-[1480px]">
        <div className="flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pb-12">
          <RiseLines
            lines={[menu.title]}
            className="font-display text-[clamp(48px,13.6vw,148px)] leading-[0.92] tracking-[-0.012em] lg:text-[min(9.6vw,150px)]"
          />
          <Reveal className="text-[14.5px] leading-relaxed lg:max-w-[30ch] lg:pb-3 lg:text-right">
            <p className="text-fg">
              {menu.datePrefix} {today}.
            </p>
            <p className="text-muted">{menu.note}</p>
            <a
              href={menu.book.href}
              className="mt-3 inline-block text-fg underline decoration-accent decoration-1 underline-offset-[6px] transition-colors hover:text-accent"
            >
              {menu.book.label}
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-x-6">
          <figure className="lg:sticky lg:top-10 lg:col-span-4 lg:self-start">
            <Reveal>
              <img
                src={menu.image.src}
                alt={menu.image.alt}
                width={menu.image.width}
                height={menu.image.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </Reveal>
            <figcaption className="mt-4 max-w-[34ch] text-[13px] leading-relaxed text-muted">{menu.caption}</figcaption>
          </figure>

          <div className="grid gap-16 lg:col-span-7 lg:col-start-6 lg:gap-20">
            {menu.groups.map((group) => (
              <Reveal key={group.title}>
                <h3 className="font-display text-[clamp(30px,3vw,44px)] leading-none">{group.title}</h3>
                <ul className="mt-7 grid gap-5">
                  {group.dishes.map((dish) => (
                    <li key={dish.name}>
                      <p className="flex items-baseline text-[clamp(17px,1.4vw,20px)] leading-snug">
                        <span className="font-medium">{dish.name}</span>
                        <span className="leader" aria-hidden />
                        <span className="shrink-0 tabular-nums">{dish.price}</span>
                      </p>
                      <p className="mt-1 pr-16 text-[14.5px] leading-snug text-muted">{dish.note}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <p className="text-[13px] text-muted">{menu.footnote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
