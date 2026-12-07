"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { CommandMenu } from "./command-menu"
import { DocsNav } from "./docs-nav"
import { ThemeToggle } from "./theme-toggle"

const links = [
  { title: "Docs", href: "/docs", match: (p: string) => p === "/docs" },
  {
    title: "Foundations",
    href: "/docs/colors",
    match: (p: string) => ["/docs/colors", "/docs/radius", "/docs/typography", "/docs/elevation"].includes(p),
  },
  {
    title: "Components",
    href: "/docs/components",
    match: (p: string) => p.startsWith("/docs/components"),
  },
]

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2 font-semibold", className)}>
      <span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <svg viewBox="0 0 24 24" fill="none" className="size-3.5" aria-hidden>
          <path
            d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Zm0 0 7-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      Shizen
    </span>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-2 px-4 md:px-6">
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button hierarchy="ghost" size="sm" variant="icon-only" className="lg:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 overflow-y-auto p-6">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <Link href="/docs" onClick={() => setMenuOpen(false)} className="mb-6">
              <Logo />
            </Link>
            <DocsNav onNavigate={() => setMenuOpen(false)} />
          </SheetContent>
        </Sheet>

        <Link href="/docs" className="mr-4 hidden lg:flex">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground",
                link.match(pathname) && "text-foreground"
              )}
            >
              {link.title}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <CommandMenu />
          <Separator orientation="vertical" className="mx-1 h-4!" />
          <Button hierarchy="ghost" size="sm" variant="icon-only" asChild>
            <a
              href="https://github.com/kkfernan/shizen-design-system"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
              </svg>
            </a>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
