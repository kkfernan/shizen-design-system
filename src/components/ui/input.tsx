"use client"

import * as React from "react"
import { CalendarIcon, CreditCardIcon, LockIcon, PhoneIcon } from "lucide-react"

import {
  FormControl,
  type FormControlProps,
} from "@/components/ui/form-control"
import { InputBase } from "@/components/ui/input-base"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import {
  caretFor,
  formatInputValue,
  inputFormatDefaults,
  significantCount,
  type InputFormat,
} from "@/lib/input-format"

const formatIcons: Record<InputFormat, React.ReactNode> = {
  phone: <PhoneIcon />,
  card: <CreditCardIcon />,
  expiry: <CalendarIcon />,
  cvc: <LockIcon />,
  currency: "$",
}

function renderAddon(node: React.ReactNode) {
  return typeof node === "string" ? (
    <InputGroupText>{node}</InputGroupText>
  ) : (
    node
  )
}

/**
 * Figma: ❖ Input. The bordered box is its own component, ❖ Field (Size, Multiple, State, left and right icon,
 * Placeholder, Value), which Input, Select and Combobox nest. In code that box is Input Group, so Figma "Field"
 * is not the same as the Field layout set in field.tsx (that one is the label and help text wrapper).
 * Input properties map one to one:
 * State (Default, Focus, Filled, Disabled, Invalid) -> native :focus, value, disabled, aria-invalid
 * Show label + Label                                -> label
 * Show hint text + Hint text                        -> hint
 * Show error text + Error text (Invalid state)      -> error: replaces the hint and sets aria-invalid
 * Placeholder / Value (on the nested Field)         -> placeholder / value
 * Show left icon + Left icon                        -> leftIcon: an icon (or short text such as "$") before the value
 * Show right icon + Right icon                      -> rightIcon: an icon (or short text) after the value
 * Format is behavior, not a Figma property: format="phone" | "card" | "expiry" | "cvc" | "currency"
 * groups the digits as you type and picks a default left icon (pass leftIcon={null} to remove it).
 * The value you receive in onChange is the formatted text.
 */
function Input({
  className,
  type,
  label,
  hint,
  error,
  id,
  leftIcon,
  rightIcon,
  format,
  onChange,
  value,
  ...props
}: React.ComponentProps<"input"> &
  Pick<FormControlProps, "label" | "hint" | "error"> & {
    /** An icon, or short text such as "$", shown before the value. null removes the default icon of a format. */
    leftIcon?: React.ReactNode
    /** An icon, or short text, shown after the value. */
    rightIcon?: React.ReactNode
    /** Groups the value as you type. */
    format?: InputFormat
  }) {
  const previous = React.useRef("")

  const left = leftIcon === undefined && format ? formatIcons[format] : leftIcon
  const grouped = Boolean(left) || Boolean(rightIcon)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (format) {
      const el = event.currentTarget
      const caret = el.selectionStart ?? el.value.length
      let count = significantCount(format, el.value.slice(0, caret))
      let raw = el.value
      const deleting = (event.nativeEvent as InputEvent).inputType?.startsWith(
        "delete"
      )
      // Deleting a separator would just put it back, so remove the character before it instead.
      if (
        deleting &&
        significantCount(format, raw) ===
          significantCount(format, previous.current) &&
        count > 0
      ) {
        let seen = 0
        let at = -1
        for (let i = 0; i < raw.length; i++) {
          if (significantCount(format, raw[i]) === 1 && ++seen === count) at = i
        }
        if (at >= 0) {
          raw = raw.slice(0, at) + raw.slice(at + 1)
          count -= 1
        }
      }
      const next = formatInputValue(format, raw)
      el.value = next
      const pos = caretFor(format, next, count)
      el.setSelectionRange(pos, pos)
      previous.current = next
    }
    onChange?.(event)
  }

  const shown =
    format && value !== undefined
      ? formatInputValue(format, String(value))
      : value

  const control = {
    type,
    onChange: handleChange,
    value: shown,
    ...(format ? inputFormatDefaults[format] : {}),
    ...props,
  }

  return (
    <FormControl
      label={label}
      hint={hint}
      error={error}
      id={id}
      disabled={props.disabled}
      render={(a11y) =>
        grouped ? (
          <InputGroup className={className}>
            {left ? (
              <InputGroupAddon align="inline-start">
                {renderAddon(left)}
              </InputGroupAddon>
            ) : null}
            <InputGroupInput {...a11y} {...control} />
            {rightIcon ? (
              <InputGroupAddon align="inline-end">
                {renderAddon(rightIcon)}
              </InputGroupAddon>
            ) : null}
          </InputGroup>
        ) : (
          <InputBase className={className} {...a11y} {...control} />
        )
      }
    />
  )
}

export { Input }
