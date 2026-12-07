"use client"

import { useState } from "react"
import { FileCode } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CopyButton } from "./copy-button"

export function CodePanel({
  html,
  raw,
  title,
  collapsible = false,
  className,
}: {
  html: string
  raw: string
  title?: string
  collapsible?: boolean
  className?: string
}) {
  const [expanded, setExpanded] = useState(!collapsible)

  return (
    <div className={cn("group/code relative bg-code text-sm", className)}>
      {title ? (
        <div className="flex h-10 items-center gap-2 border-b px-4 text-xs text-muted-foreground">
          <FileCode className="size-3.5" />
          <span className="font-mono">{title}</span>
          <CopyButton value={raw} className="ml-auto" />
        </div>
      ) : (
        <CopyButton value={raw} className="absolute top-2.5 right-2.5 z-10" />
      )}
      <div
        className={cn(
          "docs-code overflow-auto",
          expanded ? "max-h-[32rem]" : "max-h-32 overflow-hidden"
        )}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {collapsible && !expanded && (
        <div className="absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-gradient-to-b from-transparent to-code pb-4">
          <Button hierarchy="secondary" size="sm" onClick={() => setExpanded(true)}>
            View Code
          </Button>
        </div>
      )}
      {collapsible && expanded && (
        <div className="flex justify-center border-t py-2">
          <Button hierarchy="ghost" size="xs" onClick={() => setExpanded(false)}>
            Collapse
          </Button>
        </div>
      )}
    </div>
  )
}
