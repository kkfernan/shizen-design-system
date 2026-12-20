"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { CheckIcon, MinusIcon } from "lucide-react"
import { FormControl, type FormControlProps } from "@/components/ui/form-control"
import { IconBubble } from "@/components/ui/icon-bubble"

// Card variant: a bordered, clickable card around the box and its text.
const cardClasses =
  "relative cursor-pointer gap-3 rounded-lg border border-input p-4 transition-colors hover:bg-muted/50 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 has-data-[state=indeterminate]:border-primary has-data-[state=indeterminate]:bg-primary/5 has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50 data-invalid:ring-3 data-invalid:ring-destructive/20 data-invalid:not-has-data-[state=checked]:not-has-data-[state=indeterminate]:border-destructive data-disabled:cursor-not-allowed data-disabled:border-input/50 data-disabled:hover:bg-transparent data-disabled:has-data-[state=checked]:border-primary/50 data-disabled:has-data-[state=indeterminate]:border-primary/50 **:data-[slot=label]:after:absolute **:data-[slot=label]:after:inset-0"

/**
 * Figma: ❖ Checkbox. Properties map one to one:
 * Checked (Unchecked, Checked, Indeterminate)   -> checked: false, true, "indeterminate"
 * State (Default, Focus, Disabled, Invalid)     -> native :focus, disabled, aria-invalid
 * Variant (Default, Card)                       -> variant: "card" makes the whole card the click target
 * Show icon + Icon (Card only)                 -> icon: a bare icon, shown on the right inside a transparent Icon Bubble
 *                                                  (the bubble's Icon, Size and Shape are exposed on the Figma instance)
 * Show label + Label                            -> label
 * Show hint text + Hint text                    -> hint
 * Show error text + Error text (Invalid state)  -> error: replaces the hint and sets aria-invalid
 * The card needs a label: it stretches over the card so a click anywhere toggles the box.
 */
function Checkbox({
  className,
  variant = "default",
  icon,
  label,
  hint,
  error,
  id,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> &
  Pick<FormControlProps, "label" | "hint" | "error"> & {
    variant?: "default" | "card"
    /** Card variant only. Pass a bare icon; it is framed in a transparent IconBubble. */
    icon?: React.ReactNode
  }) {
  return (
    <FormControl
      orientation="horizontal"
      className={variant === "card" ? cardClasses : undefined}
      icon={variant === "card" && icon ? <IconBubble background="transparent">{icon}</IconBubble> : undefined}
      label={label}
      hint={hint}
      error={error}
      id={id}
      disabled={props.disabled}
      render={(a11y) => (
        <CheckboxPrimitive.Root
          data-slot="checkbox"
          className={cn(
            "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:ink-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:ink-primary-foreground dark:data-checked:bg-primary dark:data-[state=indeterminate]:bg-primary",
            variant === "card" && "focus-visible:ring-0",
            className
          )}
          {...a11y}
          {...props}
        >
          <CheckboxPrimitive.Indicator
            data-slot="checkbox-indicator"
            className="grid place-content-center ink-current transition-none [&>svg]:size-3.5"
          >
            <CheckIcon className="in-data-[state=indeterminate]:hidden" />
            <MinusIcon className="hidden in-data-[state=indeterminate]:block" />
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
      )}
    />
  )
}

export { Checkbox }
