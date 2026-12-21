import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { XIcon } from "lucide-react"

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
        // Primitive colors: classes come from compoundVariants below, per appearance.
        amber: "",
        blue: "",
        neutral: "",
        orange: "",
        purple: "",
        red: "",
        sage: "",
        sakura: "",
        salem: "",
        sand: "",
        teal: "",
        yellow: "",
      },
      // Only applies to the primitive colors; the six styles ignore it.
      appearance: {
        tinted: "",
        outline: "",
      },
    },
    // Tinted: 100 fill with 800 text in light mode, 900 fill with 300 text in dark mode (AA in both).
    // Outline: same text on a transparent fill with a 400 (light) or 600 (dark) border.
    // Class names are written out in full so Tailwind can find them.
    compoundVariants: [
      { color: "amber", appearance: "tinted", class: "bg-amber-100 ink-amber-800 dark:bg-amber-900 dark:ink-amber-300 [a]:hover:bg-amber-200 dark:[a]:hover:bg-amber-800" },
      { color: "amber", appearance: "outline", class: "border-amber-400 ink-amber-800 dark:border-amber-600 dark:ink-amber-300 [a]:hover:bg-amber-100 dark:[a]:hover:bg-amber-900" },
      { color: "blue", appearance: "tinted", class: "bg-blue-100 ink-blue-800 dark:bg-blue-900 dark:ink-blue-300 [a]:hover:bg-blue-200 dark:[a]:hover:bg-blue-800" },
      { color: "blue", appearance: "outline", class: "border-blue-400 ink-blue-800 dark:border-blue-600 dark:ink-blue-300 [a]:hover:bg-blue-100 dark:[a]:hover:bg-blue-900" },
      { color: "neutral", appearance: "tinted", class: "bg-neutral-100 ink-neutral-800 dark:bg-neutral-900 dark:ink-neutral-300 [a]:hover:bg-neutral-200 dark:[a]:hover:bg-neutral-800" },
      { color: "neutral", appearance: "outline", class: "border-neutral-400 ink-neutral-800 dark:border-neutral-600 dark:ink-neutral-300 [a]:hover:bg-neutral-100 dark:[a]:hover:bg-neutral-900" },
      { color: "orange", appearance: "tinted", class: "bg-orange-100 ink-orange-800 dark:bg-orange-900 dark:ink-orange-300 [a]:hover:bg-orange-200 dark:[a]:hover:bg-orange-800" },
      { color: "orange", appearance: "outline", class: "border-orange-400 ink-orange-800 dark:border-orange-600 dark:ink-orange-300 [a]:hover:bg-orange-100 dark:[a]:hover:bg-orange-900" },
      { color: "purple", appearance: "tinted", class: "bg-purple-100 ink-purple-800 dark:bg-purple-900 dark:ink-purple-300 [a]:hover:bg-purple-200 dark:[a]:hover:bg-purple-800" },
      { color: "purple", appearance: "outline", class: "border-purple-400 ink-purple-800 dark:border-purple-600 dark:ink-purple-300 [a]:hover:bg-purple-100 dark:[a]:hover:bg-purple-900" },
      { color: "red", appearance: "tinted", class: "bg-red-100 ink-red-800 dark:bg-red-900 dark:ink-red-300 [a]:hover:bg-red-200 dark:[a]:hover:bg-red-800" },
      { color: "red", appearance: "outline", class: "border-red-400 ink-red-800 dark:border-red-600 dark:ink-red-300 [a]:hover:bg-red-100 dark:[a]:hover:bg-red-900" },
      { color: "sage", appearance: "tinted", class: "bg-sage-100 ink-sage-800 dark:bg-sage-900 dark:ink-sage-300 [a]:hover:bg-sage-200 dark:[a]:hover:bg-sage-800" },
      { color: "sage", appearance: "outline", class: "border-sage-400 ink-sage-800 dark:border-sage-600 dark:ink-sage-300 [a]:hover:bg-sage-100 dark:[a]:hover:bg-sage-900" },
      { color: "sakura", appearance: "tinted", class: "bg-sakura-100 ink-sakura-800 dark:bg-sakura-900 dark:ink-sakura-300 [a]:hover:bg-sakura-200 dark:[a]:hover:bg-sakura-800" },
      { color: "sakura", appearance: "outline", class: "border-sakura-400 ink-sakura-800 dark:border-sakura-600 dark:ink-sakura-300 [a]:hover:bg-sakura-100 dark:[a]:hover:bg-sakura-900" },
      { color: "salem", appearance: "tinted", class: "bg-salem-100 ink-salem-800 dark:bg-salem-900 dark:ink-salem-300 [a]:hover:bg-salem-200 dark:[a]:hover:bg-salem-800" },
      { color: "salem", appearance: "outline", class: "border-salem-400 ink-salem-800 dark:border-salem-600 dark:ink-salem-300 [a]:hover:bg-salem-100 dark:[a]:hover:bg-salem-900" },
      { color: "sand", appearance: "tinted", class: "bg-sand-100 ink-sand-800 dark:bg-sand-900 dark:ink-sand-300 [a]:hover:bg-sand-200 dark:[a]:hover:bg-sand-800" },
      { color: "sand", appearance: "outline", class: "border-sand-400 ink-sand-800 dark:border-sand-600 dark:ink-sand-300 [a]:hover:bg-sand-100 dark:[a]:hover:bg-sand-900" },
      { color: "teal", appearance: "tinted", class: "bg-teal-100 ink-teal-800 dark:bg-teal-900 dark:ink-teal-300 [a]:hover:bg-teal-200 dark:[a]:hover:bg-teal-800" },
      { color: "teal", appearance: "outline", class: "border-teal-400 ink-teal-800 dark:border-teal-600 dark:ink-teal-300 [a]:hover:bg-teal-100 dark:[a]:hover:bg-teal-900" },
      { color: "yellow", appearance: "tinted", class: "bg-yellow-100 ink-yellow-800 dark:bg-yellow-900 dark:ink-yellow-300 [a]:hover:bg-yellow-200 dark:[a]:hover:bg-yellow-800" },
      { color: "yellow", appearance: "outline", class: "border-yellow-400 ink-yellow-800 dark:border-yellow-600 dark:ink-yellow-300 [a]:hover:bg-yellow-100 dark:[a]:hover:bg-yellow-900" },
    ],
    defaultVariants: {
      color: "default",
      appearance: "tinted",
    },
  }
)

/**
 * Figma: ❖ Badge. Properties map one to one:
 * Color (Default, Secondary, Destructive, Outline, Ghost, Link, then the primitives Amber, Blue, Neutral,
 *   Orange, Purple, Red, Sage, Sakura, Salem, Sand, Teal, Yellow) -> color
 * State (Default, Hover, Focus, Invalid)  -> :hover (links and buttons only), :focus-visible, aria-invalid
 * Appearance (Tinted, Outline)           -> appearance: only for the primitive colors; the six styles ignore it
 *   (Outline appearance is drawn only on the primitive colors in Figma)
 * Show remove button                      -> onRemove: shows a 16px × button at the end; BadgeRemove is the same button for custom badges
 * Show leading icon + Leading icon        -> an icon child before the text (12px)
 * Show trailing icon + Trailing icon      -> an icon child after the text (12px)
 * Label                                    -> children
 * Not drawn in Figma: the Link style underline on hover (Figma shares text formatting across variants).
 * Height is fixed at 20px; padding is 8px each side, with or without icons.
 */
const badgeRemoveClasses =
  "-mr-0.5 grid size-4 shrink-0 cursor-pointer place-items-center rounded-full opacity-60 outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/50 [&_svg]:size-3"

function BadgeRemove({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="badge-remove"
      aria-label="Remove"
      className={cn(badgeRemoveClasses, className)}
      {...props}
    >
      <XIcon className="pointer-events-none" />
    </button>
  )
}

function Badge({
  className,
  color = "default",
  appearance = "tinted",
  asChild = false,
  onRemove,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean
    /** Shows a remove (×) button at the end and calls this when it is pressed. Not available with asChild. */
    onRemove?: () => void
  }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-color={color}
      data-appearance={appearance}
      className={cn(badgeVariants({ color, appearance }), className)}
      {...props}
    >
      {children}
      {onRemove && !asChild ? <BadgeRemove onClick={onRemove} /> : null}
    </Comp>
  )
}

export { Badge, BadgeRemove, badgeRemoveClasses, badgeVariants }
