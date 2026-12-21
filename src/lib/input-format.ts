export type InputFormat = "phone" | "card" | "expiry" | "cvc" | "currency"

const digitsOf = (value: string) => value.replace(/\D/g, "")

function group(digits: string, sizes: number[]) {
  const parts: string[] = []
  let i = 0
  for (const size of sizes) {
    if (i >= digits.length) break
    parts.push(digits.slice(i, i + size))
    i += size
  }
  return parts
}

/** American Express numbers start with 34 or 37 and group as 4-6-5. Everything else groups as 4-4-4-4. */
function formatCard(value: string) {
  const digits = digitsOf(value)
  const amex = /^3[47]/.test(digits)
  return group(digits.slice(0, amex ? 15 : 16), amex ? [4, 6, 5] : [4, 4, 4, 4]).join(" ")
}

function formatPhone(value: string) {
  const digits = digitsOf(value).slice(0, 10)
  if (digits.length === 0) return ""
  if (digits.length <= 3) return `(${digits}`
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

function formatExpiry(value: string) {
  let digits = digitsOf(value).slice(0, 4)
  // A first digit of 2 to 9 can only be a month, so it becomes 02 to 09.
  if (/^[2-9]/.test(digits)) digits = `0${digits}`.slice(0, 4)
  // Months run from 01 to 12.
  if (digits.length >= 2 && Number(digits.slice(0, 2)) > 12) digits = `12${digits.slice(2)}`
  if (digits.length === 0) return ""
  if (digits.length < 2) return digits
  return `${digits.slice(0, 2)} / ${digits.slice(2)}`.replace(/ \/ $/, digits.length === 2 ? " / " : "")
}

/** Whole numbers get thousands separators; one decimal point with up to two digits is allowed. */
function formatCurrency(value: string) {
  const cleaned = value.replace(/[^\d.]/g, "")
  const [whole, ...rest] = cleaned.split(".")
  const trimmed = whole.replace(/^0+(?=\d)/, "")
  const withCommas = trimmed.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
  if (rest.length === 0) return withCommas
  return `${withCommas || "0"}.${rest.join("").slice(0, 2)}`
}

export function formatInputValue(format: InputFormat, value: string) {
  switch (format) {
    case "phone":
      return formatPhone(value)
    case "card":
      return formatCard(value)
    case "expiry":
      return formatExpiry(value)
    case "cvc":
      return digitsOf(value).slice(0, 4)
    case "currency":
      return formatCurrency(value)
  }
}

/** Characters that matter when placing the caret: digits, plus the decimal point for currency. */
export function significantCount(format: InputFormat, text: string) {
  return (format === "currency" ? text.replace(/[^\d.]/g, "") : digitsOf(text)).length
}

/** Where the caret belongs in `formatted` once `count` significant characters sit before it. */
export function caretFor(format: InputFormat, formatted: string, count: number) {
  if (count <= 0) return 0
  let seen = 0
  for (let i = 0; i < formatted.length; i++) {
    const ch = formatted[i]
    const significant = format === "currency" ? /[\d.]/.test(ch) : /\d/.test(ch)
    if (significant) seen++
    if (seen === count) return i + 1
  }
  return formatted.length
}

export const inputFormatDefaults: Record<
  InputFormat,
  { inputMode: "numeric" | "tel" | "decimal"; autoComplete: string; maxLength?: number }
> = {
  phone: { inputMode: "tel", autoComplete: "tel-national" },
  card: { inputMode: "numeric", autoComplete: "cc-number" },
  expiry: { inputMode: "numeric", autoComplete: "cc-exp" },
  cvc: { inputMode: "numeric", autoComplete: "cc-csc" },
  currency: { inputMode: "decimal", autoComplete: "off" },
}
