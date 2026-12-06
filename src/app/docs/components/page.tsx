import type { Metadata } from "next"
import Link from "next/link"

import { DocSection, DocShell } from "@/components/docs/doc-shell"
import { componentGroups, docHref, slugify } from "@/lib/docs"

export const metadata: Metadata = { title: "Components" }

export default function ComponentsIndexPage() {
  return (
    <DocShell
      href="/docs/components"
      title="Components"
      description="Every component in the Shizen design system, organized by atomic design level. Pick one to see a live preview, examples and source."
      toc={componentGroups.map((g) => ({ id: slugify(g.title), title: g.title, depth: 2 }))}
    >
      {componentGroups.map((group) => (
        <DocSection
          key={group.level}
          id={slugify(group.title)}
          title={group.title}
          description={group.description}
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2 md:grid-cols-3">
            {group.pages.map((page) => (
              <Link
                key={page.slug}
                href={docHref(page)}
                className="rounded-md py-1.5 text-base font-medium underline-offset-4 hover:underline"
              >
                {page.title}
              </Link>
            ))}
          </div>
        </DocSection>
      ))}
    </DocShell>
  )
}
