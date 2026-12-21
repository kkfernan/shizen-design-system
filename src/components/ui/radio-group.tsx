"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { FormControl, type FormControlProps } from "@/components/ui/form-control"
import { IconBubble } from "@/components/ui/icon-bubble"

// Card variant: a bordered, clickable card around the radio and its text.
const cardClasses =
  "relative cursor-pointer gap-3 rounded-lg border border-input p-4 transition-colors hover:bg-muted/50 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50 data-invalid:ring-3 data-invalid:ring-destructive/20 data-invalid:not-has-data-[state=checked]:border-destructive data-disabled:cursor-not-allowed data-disabled:border-input/50 data-disabled:hover:bg-transparent data-disabled:has-data-[state=checked]:border-primary/50 **:data-[slot=label]:after:absolute **:data-[slot=label]:after:inset-0"

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid w-full gap-2", className)}
      {...props}
    />
  )
}

/**
 * Figma: ❖ Radio. Properties map one to one:
 * Checked (Unchecked, Checked)                  -> checked: set by the RadioGroup value
 * State (Default, Focus, Disabled, Invalid)     -> native :focus, disabled, aria-invalid
 * Variant (Default, Card)                       -> variant: "card" makes the whole card the click target
 * Show icon + Icon (Card only)                  -> icon: a bare icon, shown on the right inside a transparent Icon Bubble
 * Show label + Label                            -> label
 * Show hint text + Hint text                    -> hint
 * Show error text + Error text (Invalid state)  -> error: replaces the hint and sets aria-invalid
 * The card needs a label: it stretches over the card so a click anywhere selects the radio.
 * Figma: ❖ Radio Group is a vertical stack of Radios with an 8px gap (RadioGroup).
 */
function RadioGroupItem({
  className,
  variant = "default",
  icon,
  label,
  hint,
  error,
  id,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> &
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
        <RadioGroupPrimitive.Item
          data-slot="radio-group-item"
          className={cn(
            "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:ink-primary-foreground dark:data-checked:bg-primary",
            variant === "card" && "focus-visible:ring-0",
            className
          )}
          {...a11y}
          {...props}
        >
          <RadioGroupPrimitive.Indicator
            data-slot="radio-group-indicator"
            className="flex size-4 items-center justify-center"
          >
            <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" />
          </RadioGroupPrimitive.Indicator>
        </RadioGroupPrimitive.Item>
      )}
    />
  )
}

export { RadioGroup, RadioGroupItem }
