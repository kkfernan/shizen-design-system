import * as React from "react"

import { cn } from "@/lib/utils"
import { FormControl, type FormControlProps } from "@/components/ui/form-control"

/**
 * Figma: ❖ Input. Properties map one to one:
 * State (Default, Focus, Filled, Disabled, Invalid) -> native :focus, value, disabled, aria-invalid
 * Show label + Label                                -> label
 * Show hint text + Hint text                        -> hint
 * Show error text + Error text (Invalid state)      -> error: replaces the hint and sets aria-invalid
 * Placeholder                                       -> placeholder
 */
function Input({
  className,
  type,
  label,
  hint,
  error,
  id,
  ...props
}: React.ComponentProps<"input"> &
  Pick<FormControlProps, "label" | "hint" | "error">) {
  return (
    <FormControl
      label={label}
      hint={hint}
      error={error}
      id={id}
      disabled={props.disabled}
      render={(a11y) => (
        <input
          type={type}
          data-slot="input"
          className={cn(
            "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
            className
          )}
          {...a11y}
          {...props}
        />
      )}
    />
  )
}

export { Input }
