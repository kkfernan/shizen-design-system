import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 label-sm whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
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
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/**
 * Figma: ❖ Badge. Properties map one to one:
 * Variant (Default, Secondary, Destructive, Outline, Ghost, Link) -> variant
 * State (Default, Hover, Focus, Invalid)  -> :hover (links and buttons only), :focus-visible, aria-invalid
 * Show leading icon + Leading icon        -> an icon child before the text (12px)
 * Show trailing icon + Trailing icon      -> an icon child after the text (12px)
 * Label                                    -> children
 * Not drawn in Figma: the Link variant underline on hover (Figma shares text formatting across variants).
 * Height is fixed at 20px; padding is 8px each side, with or without icons.
 */
function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
