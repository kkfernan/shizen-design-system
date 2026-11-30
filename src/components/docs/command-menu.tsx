"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { ArrowRight, Moon, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { allPages } from "@/lib/docs"

const groups = [...new Set(allPages.map((p) => p.group))]

export function CommandMenu() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !isTyping(e))) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  function run(fn: () => void) {
    setOpen(false)
    fn()
  }

  return (
    <>
      <Button
        variant="secondary"
        onClick={() => setOpen(true)}
        className="h-8 justify-start gap-2 rounded-lg bg-muted/60 px-2.5 font-normal text-muted-foreground shadow-none md:w-56 lg:w-64"
      >
        <Search className="size-4" />
        <span className="hidden sm:inline">Search documentation...</span>
        <span className="sm:hidden">Search...</span>
        <Kbd className="ml-auto hidden sm:inline-flex">⌘K</Kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search documentation">
        <Command>
          <CommandInput placeholder="Search documentation..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            {groups.map((group) => (
              <CommandGroup key={group} heading={group}>
                {allPages
                  .filter((p) => p.group === group)
                  .map((page) => (
                    <CommandItem
                      key={page.href}
                      value={`${group} ${page.title}`}
                      onSelect={() => run(() => router.push(page.href))}
                    >
                      <ArrowRight />
                      {page.title}
                    </CommandItem>
                  ))}
              </CommandGroup>
            ))}
            <CommandGroup heading="Theme">
              <CommandItem
                value="Toggle theme dark light mode"
                onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
              >
                <Moon />
                Toggle theme
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

function isTyping(e: KeyboardEvent) {
  const el = e.target as HTMLElement | null
  return !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName))
}
