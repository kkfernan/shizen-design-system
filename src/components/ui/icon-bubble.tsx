import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const iconBubbleVariants = cva(
  "inline-flex shrink-0 items-center justify-center bg-muted ink-muted-foreground [&>svg]:pointer-events-none [&>svg]:shrink-0",
  {
    variants: {
      shape: {
        square: "rounded-lg",
        circle: "rounded-4xl",
      },
      size: {
        xs: "size-6 [&>svg]:size-4",
        sm: "size-7 [&>svg]:size-4",
        md: "size-9 [&>svg]:size-5",
        lg: "size-10 [&>svg]:size-5",
      },
    },
    defaultVariants: {
      shape: "square",
      size: "lg",
    },
  }
)

/**
 * Figma: ❖ Icon Bubble. Properties map one to one:
 * Size (lg, md, sm, xs)    -> size: 40, 36, 28, 24px; icon 20px for lg and md, 16px for sm and xs
 * Shape (Square, Circle)   -> shape: rounded-lg or fully round
 * Icon (instance swap)     -> children: a lucide icon
 * Used by the Checkbox card variant, where the bubble's properties are exposed on the Checkbox instance.
 */
function IconBubble({
  className,
  shape = "square",
  size = "lg",
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof iconBubbleVariants>) {
  return (
    <span
      data-slot="icon-bubble"
      data-shape={shape}
      data-size={size}
      className={cn(iconBubbleVariants({ shape, size }), className)}
      {...props}
    />
  )
}

export { IconBubble, iconBubbleVariants }
