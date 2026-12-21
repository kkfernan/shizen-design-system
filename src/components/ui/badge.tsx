import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 label-sm whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      color: {
        default: "bg-primary ink-primary-foreground [a]:hover:bg-[color-mix(in_oklch,var(--primary),var(--foreground)_12%)]",
        secondary:
          "bg-secondary ink-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 ink-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border ink-foreground [a]:hover:bg-muted [a]:hover:ink-muted-foreground",
        ghost:
          "hover:bg-muted hover:ink-muted-foreground dark:hover:bg-muted/50",
        link: "ink-brand underline-offset-4 hover:underline",
        // Primitive color tints: 100 fill with 800 text in light mode, 900 fill with 300 text in dark mode (AA in both).
        amber: "bg-amber-100 ink-amber-800 dark:bg-amber-900 dark:ink-amber-300 [a]:hover:bg-amber-200 dark:[a]:hover:bg-amber-800",
        blue: "bg-blue-100 ink-blue-800 dark:bg-blue-900 dark:ink-blue-300 [a]:hover:bg-blue-200 dark:[a]:hover:bg-blue-800",
        neutral: "bg-neutral-100 ink-neutral-800 dark:bg-neutral-900 dark:ink-neutral-300 [a]:hover:bg-neutral-200 dark:[a]:hover:bg-neutral-800",
        orange: "bg-orange-100 ink-orange-800 dark:bg-orange-900 dark:ink-orange-300 [a]:hover:bg-orange-200 dark:[a]:hover:bg-orange-800",
        purple: "bg-purple-100 ink-purple-800 dark:bg-purple-900 dark:ink-purple-300 [a]:hover:bg-purple-200 dark:[a]:hover:bg-purple-800",
        red: "bg-red-100 ink-red-800 dark:bg-red-900 dark:ink-red-300 [a]:hover:bg-red-200 dark:[a]:hover:bg-red-800",
        sage: "bg-sage-100 ink-sage-800 dark:bg-sage-900 dark:ink-sage-300 [a]:hover:bg-sage-200 dark:[a]:hover:bg-sage-800",
        sakura: "bg-sakura-100 ink-sakura-800 dark:bg-sakura-900 dark:ink-sakura-300 [a]:hover:bg-sakura-200 dark:[a]:hover:bg-sakura-800",
        salem: "bg-salem-100 ink-salem-800 dark:bg-salem-900 dark:ink-salem-300 [a]:hover:bg-salem-200 dark:[a]:hover:bg-salem-800",
        sand: "bg-sand-100 ink-sand-800 dark:bg-sand-900 dark:ink-sand-300 [a]:hover:bg-sand-200 dark:[a]:hover:bg-sand-800",
        teal: "bg-teal-100 ink-teal-800 dark:bg-teal-900 dark:ink-teal-300 [a]:hover:bg-teal-200 dark:[a]:hover:bg-teal-800",
        yellow: "bg-yellow-100 ink-yellow-800 dark:bg-yellow-900 dark:ink-yellow-300 [a]:hover:bg-yellow-200 dark:[a]:hover:bg-yellow-800",
      },
    },
    defaultVariants: {
      color: "default",
    },
  }
)

/**
 * Figma: ❖ Badge. Properties map one to one:
 * Color (Default, Secondary, Destructive, Outline, Ghost, Link, then the primitives Amber, Blue, Neutral,
 *   Orange, Purple, Red, Sage, Sakura, Salem, Sand, Teal, Yellow) -> color
 * State (Default, Hover, Focus, Invalid)  -> :hover (links and buttons only), :focus-visible, aria-invalid
 * Show leading icon + Leading icon        -> an icon child before the text (12px)
 * Show trailing icon + Trailing icon      -> an icon child after the text (12px)
 * Label                                    -> children
 * Not drawn in Figma: the Link style underline on hover (Figma shares text formatting across variants).
 * Height is fixed at 20px; padding is 8px each side, with or without icons.
 */
function Badge({
  className,
  color = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-color={color}
      className={cn(badgeVariants({ color }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
