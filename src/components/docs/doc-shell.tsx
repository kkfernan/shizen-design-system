import { DocPager, DocPagerArrows } from "./doc-pager"
import { Toc, type TocItem } from "./toc"

/** Page frame shared by every docs page: title block, content, pager and TOC. */
export function DocShell({
  href,
  title,
  description,
  toc = [],
  children,
}: {
  href: string
  title: string
  description: string
  toc?: TocItem[]
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-12 px-4 py-8 md:px-8 lg:py-10">
      <article className="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-10">
        <header className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
            <DocPagerArrows href={href} />
          </div>
          <p className="text-base text-pretty text-muted-foreground">{description}</p>
        </header>
        {children}
        <DocPager href={href} />
      </article>
      <aside className="hidden w-52 shrink-0 xl:block">
        <div className="sticky top-24">
          <Toc items={toc} />
        </div>
      </aside>
    </div>
  )
}

export function DocSection({
  id,
  title,
  level = 2,
  description,
  children,
}: {
  id: string
  title: string
  level?: 2 | 3
  description?: string
  children: React.ReactNode
}) {
  const Heading = level === 2 ? "h2" : "h3"
  return (
    <section className="flex flex-col gap-4">
      <Heading
        id={id}
        className={
          level === 2
            ? "scroll-mt-24 text-xl font-semibold tracking-tight"
            : "scroll-mt-24 text-lg font-semibold tracking-tight"
        }
      >
        <a href={`#${id}`}>{title}</a>
      </Heading>
      {description && <p className="-mt-2 text-sm text-muted-foreground">{description}</p>}
      {children}
    </section>
  )
}
