import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * A navigation link with a sage dot that marks the current page.
 * Figma: ❖ Components / branded-nav-item (State = Idle | Hover | Selected); label is Body/03-sm/Regular (14px).
 */
function BrandedNavItem({
  className,
  children,
  isActive = false,
  asChild = false,
  ...props
}: React.ComponentProps<"a"> & {
  /** Selected state: shows the dot, uses brand text and sets aria-current="page". */
  isActive?: boolean
  /** Render as the child element, e.g. a Next.js <Link>. */
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      data-slot="branded-nav-item"
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group/branded-nav-item flex w-full items-center gap-1 rounded-sm text-sm leading-normal text-muted-foreground transition-colors outline-none hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50 data-[active=true]:text-brand",
        className
      )}
      {...props}
    >
      {/* Indicator area keeps its 24px width in every state so labels stay aligned. */}
      <span
        data-slot="branded-nav-item-indicator"
        aria-hidden
        className="flex size-6 shrink-0 items-center justify-center"
      >
        <span className="size-2 scale-0 rounded-full bg-primary opacity-0 transition-[opacity,scale] group-data-[active=true]/branded-nav-item:scale-100 group-data-[active=true]/branded-nav-item:opacity-100" />
      </span>
      {asChild ? (
        // The child (e.g. <Link>) becomes the root; its own children follow the indicator.
        <Slot.Slottable>{children}</Slot.Slottable>
      ) : (
        <span data-slot="branded-nav-item-label" className="min-w-0 flex-1 truncate">
          {children}
        </span>
      )}
    </Comp>
  )
}

export { BrandedNavItem }
