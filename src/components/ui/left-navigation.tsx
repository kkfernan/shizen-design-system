import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Full-height side navigation with a header, a list of links and a footer.
 * Figma: ❖ Components / left-navigation. The Figma "Level" variants differ only
 * in what goes in the slots: a text label (level 1) or a breadcrumb (level 2).
 */
function LeftNavigation({ className, ...props }: React.ComponentProps<"aside">) {
  return (
    <aside
      data-slot="left-navigation"
      className={cn("flex h-full w-64 shrink-0 flex-col", className)}
      {...props}
    />
  )
}

function LeftNavigationHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="left-navigation-header"
      className={cn(
        "flex w-full flex-col gap-2 p-6 text-sm leading-normal text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** The link list. Each child is wrapped in a list item; use BrandedNavItem. */
function LeftNavigationList({
  className,
  children,
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="left-navigation-list"
      className={cn("min-h-0 flex-1 overflow-y-auto px-6 pt-32 pb-6", className)}
      {...props}
    >
      <ul className="flex flex-col gap-1">
        {React.Children.map(children, (child) =>
          child ? <li className="flex">{child}</li> : child
        )}
      </ul>
    </nav>
  )
}

function LeftNavigationFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="left-navigation-footer"
      className={cn("flex w-full items-center gap-2 p-6", className)}
      {...props}
    />
  )
}

export { LeftNavigation, LeftNavigationHeader, LeftNavigationList, LeftNavigationFooter }
