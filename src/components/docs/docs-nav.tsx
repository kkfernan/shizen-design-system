"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { componentGroups, docHref, foundations, gettingStarted } from "@/lib/docs"
import { cn } from "@/lib/utils"

const groups = [
  { label: "Getting Started", items: gettingStarted },
  {
    label: "Foundations",
    items: foundations.map((p) => ({ title: p.title, href: docHref(p) })),
  },
  ...componentGroups.map((group) => ({
    label: group.title,
    items: group.pages.map((p) => ({ title: p.title, href: docHref(p) })),
  })),
]

export function DocsNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-0.5">
          <h4 className="px-2 pb-1 font-sans text-xs font-medium text-muted-foreground">
            {group.label}
          </h4>
          {group.items.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-2 py-1 text-sm text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground",
                  active && "bg-accent font-medium text-accent-foreground"
                )}
              >
                {item.title}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
