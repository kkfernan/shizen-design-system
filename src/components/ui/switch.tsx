"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { FormControl, type FormControlProps } from "@/components/ui/form-control"

/**
 * Figma: ❖ Switch. Properties map one to one:
 * Checked (Off, On)                             -> checked: false, true
 * Size (Default, Small)                         -> size: "default" (32x18.4) or "sm" (24x14)
 * State (Default, Focus, Disabled, Invalid)     -> native :focus, disabled, aria-invalid
 * Show label + Label                            -> label
 * Show hint text + Hint text                    -> hint
 * Show error text + Error text (Invalid state)  -> error: replaces the hint and sets aria-invalid
 * The off track is the input color in both modes in Figma; in dark mode the code uses input at 80%.
 */
function Switch({
  className,
  size = "default",
  label,
  hint,
  error,
  id,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> &
  Pick<FormControlProps, "label" | "hint" | "error"> & {
    size?: "sm" | "default"
  }) {
  return (
    <FormControl
      orientation="horizontal"
      label={label}
      hint={hint}
      error={error}
      id={id}
      disabled={props.disabled}
      render={(a11y) => (
        <SwitchPrimitive.Root
          data-slot="switch"
          data-size={size}
          className={cn(
            "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50",
            className
          )}
          {...a11y}
          {...props}
        >
          <SwitchPrimitive.Thumb
            data-slot="switch-thumb"
            className="pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground"
          />
        </SwitchPrimitive.Root>
      )}
    />
  )
}

export { Switch }
