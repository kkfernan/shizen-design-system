import type { Metadata } from "next"
import Link from "next/link"

import { DocShell } from "@/components/docs/doc-shell"
import { components, docHref } from "@/lib/docs"

export const metadata: Metadata = { title: "Components" }

export default function ComponentsIndexPage() {
  return (
    <DocShell
      href="/docs/components"
      title="Components"
      description="Every component in the Shizen design system. Pick one to see a live preview, examples and source."
    >
      <div className="grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2 md:grid-cols-3">
        {components.map((page) => (
          <Link
            key={page.slug}
            href={docHref(page)}
            className="rounded-md py-1.5 text-base font-medium underline-offset-4 hover:underline"
          >
            {page.title}
          </Link>
        ))}
      </div>
    </DocShell>
  )
}
