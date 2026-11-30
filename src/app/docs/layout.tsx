import type { Metadata } from "next"

import { DocsNav } from "@/components/docs/docs-nav"
import { SiteHeader } from "@/components/docs/site-header"

export const metadata: Metadata = {
  title: {
    default: "Shizen Design System",
    template: "%s – Shizen Design System",
  },
  description: "A calm, sage-green design system built on shadcn/ui and Tailwind CSS.",
}

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-1 flex-col bg-background text-foreground">
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-screen-2xl flex-1">
        <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r px-4 py-8 lg:block">
          <DocsNav />
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  )
}
