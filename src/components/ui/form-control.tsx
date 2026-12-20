import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

type FormControlProps = {
  /** Text shown above the control. */
  label?: React.ReactNode
  /** Helper text shown below the control. Hidden while an error is shown. */
  hint?: React.ReactNode
  /** Error message shown below the control in place of the hint. Also marks the control invalid. */
  error?: React.ReactNode
  id?: string
  disabled?: boolean
  className?: string
  /** vertical: label above the control (Input, Textarea, Select). horizontal: control first, text beside it (Checkbox). */
  orientation?: "vertical" | "horizontal"
  /** horizontal only: an icon shown at the end of the row, after the text. */
  icon?: React.ReactNode
}

type ControlA11yProps = {
  id: string
  "aria-invalid"?: true
  "aria-describedby"?: string
}

/**
 * Shared label / hint / error frame for form controls (Input, Textarea, Select, Checkbox).
 * Figma: ❖ Input, ❖ Textarea, ❖ Select, ❖ Checkbox. Show label / Show hint text / Show error text
 * map to the label, hint and error props. An error replaces the hint. With
 * none of them set, the control renders bare, exactly like shadcn's.
 */
function FormControl({
  label,
  hint,
  error,
  id,
  disabled,
  className,
  orientation = "vertical",
  icon,
  render,
}: FormControlProps & {
  render: (a11y: ControlA11yProps) => React.ReactNode
}) {
  const autoId = React.useId()
  const controlId = id ?? autoId
  const showHint = Boolean(hint) && !error
  const hintId = `${controlId}-hint`
  const errorId = `${controlId}-error`

  const a11y: ControlA11yProps = {
    id: controlId,
    "aria-invalid": error ? true : undefined,
    "aria-describedby":
      [showHint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") ||
      undefined,
  }

  if (!label && !hint && !error) return render(a11y)

  const labelEl = label ? <Label htmlFor={controlId}>{label}</Label> : null
  const hintEl = showHint ? (
    <p
      id={hintId}
      data-slot="form-control-hint"
      className="text-sm ink-muted-foreground group-data-[disabled=true]:opacity-50"
    >
      {hint}
    </p>
  ) : null
  const errorEl = error ? (
    <p
      id={errorId}
      data-slot="form-control-error"
      role="alert"
      className="text-sm ink-destructive group-data-[disabled=true]:opacity-50"
    >
      {error}
    </p>
  ) : null

  if (orientation === "horizontal") {
    return (
      <div
        data-slot="form-control"
        data-orientation="horizontal"
        data-disabled={disabled || undefined}
        data-invalid={error ? true : undefined}
        className={cn("group flex w-full items-start gap-2", className)}
      >
        {render(a11y)}
        <div className="flex flex-1 flex-col gap-1">
          {labelEl}
          {hintEl}
          {errorEl}
        </div>
        {icon ? (
          <span
            data-slot="form-control-icon"
            className="ink-muted-foreground [&>svg]:size-5"
          >
            {icon}
          </span>
        ) : null}
      </div>
    )
  }

  return (
    <div
      data-slot="form-control"
      data-disabled={disabled || undefined}
      className={cn("group flex w-full flex-col gap-2", className)}
    >
      {labelEl}
      {render(a11y)}
      {hintEl}
      {errorEl}
    </div>
  )
}

export { FormControl }
export type { FormControlProps }
