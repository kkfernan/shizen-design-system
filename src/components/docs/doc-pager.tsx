import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { getNeighbours } from "@/lib/docs"

export function DocPagerArrows({ href }: { href: string }) {
  const { prev, next } = getNeighbours(href)
  return (
    <div className="flex items-center gap-2">
      <Button hierarchy="secondary" size="sm" variant="icon-only" asChild={!!prev} disabled={!prev}>
        {prev ? (
          <Link href={prev.href} aria-label={`Previous: ${prev.title}`}>
            <ArrowLeft />
          </Link>
        ) : (
          <ArrowLeft />
        )}
      </Button>
      <Button hierarchy="secondary" size="sm" variant="icon-only" asChild={!!next} disabled={!next}>
        {next ? (
          <Link href={next.href} aria-label={`Next: ${next.title}`}>
            <ArrowRight />
          </Link>
        ) : (
          <ArrowRight />
        )}
      </Button>
    </div>
  )
}

export function DocPager({ href }: { href: string }) {
  const { prev, next } = getNeighbours(href)
  return (
    <div className="flex items-center justify-between gap-4 pt-6">
      {prev ? (
        <Button hierarchy="secondary" size="sm" asChild>
          <Link href={prev.href}>
            <ArrowLeft /> {prev.title}
          </Link>
        </Button>
      ) : (
        <span />
      )}
      {next && (
        <Button hierarchy="secondary" size="sm" asChild>
          <Link href={next.href}>
            {next.title} <ArrowRight />
          </Link>
        </Button>
      )}
    </div>
  )
}
