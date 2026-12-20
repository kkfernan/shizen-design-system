"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { CheckIcon, MinusIcon } from "lucide-react"
import { FormControl, type FormControlProps } from "@/components/ui/form-control"

/**
 * Figma: ❖ Checkbox. Properties map one to one:
 * Checked (Unchecked, Checked, Indeterminate)   -> checked: false, true, "indeterminate"
 * State (Default, Focus, Disabled, Invalid)     -> native :focus, disabled, aria-invalid
 * Show label + Label                            -> label
 * Show hint text + Hint text                    -> hint
 * Show error text + Error text (Invalid state)  -> error: replaces the hint and sets aria-invalid
 */
function Checkbox({
  className,
  label,
  hint,
  error,
  id,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> &
  Pick<FormControlProps, "label" | "hint" | "error">) {
  return (
    <FormControl
      orientation="horizontal"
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
