// Class names are written out in full so Tailwind can find and generate them.
// "text" is the token that pairs with the fill. Tokens without a pair (border, input,
// ring, charts) get black or white chosen from the fill's own lightness, which keeps the
// label at 4.5:1 or better in both themes.
const tokens: { token: string; className: string; text: string | null }[] = [
  { token: "background", className: "surface-background", text: "foreground" },
  { token: "foreground", className: "surface-foreground", text: "background" },
  { token: "card", className: "surface-card", text: "card-foreground" },
  { token: "popover", className: "surface-popover", text: "popover-foreground" },
  { token: "primary", className: "surface-primary", text: "primary-foreground" },
  { token: "secondary", className: "surface-secondary", text: "secondary-foreground" },
  { token: "muted", className: "surface-muted", text: "muted-foreground" },
  { token: "accent", className: "surface-accent", text: "accent-foreground" },
  { token: "destructive", className: "surface-destructive", text: "destructive-foreground" },
  { token: "border", className: "surface-border", text: null },
  { token: "input", className: "surface-input", text: null },
  { token: "ring", className: "surface-ring", text: null },
  { token: "chart-1", className: "surface-chart-1", text: null },
  { token: "chart-2", className: "surface-chart-2", text: null },
  { token: "chart-3", className: "surface-chart-3", text: null },
  { token: "chart-4", className: "surface-chart-4", text: null },
  { token: "chart-5", className: "surface-chart-5", text: null },
  { token: "sidebar", className: "surface-sidebar", text: "sidebar-foreground" },
  { token: "sidebar-primary", className: "surface-sidebar-primary", text: "sidebar-primary-foreground" },
  { token: "sidebar-accent", className: "surface-sidebar-accent", text: "sidebar-accent-foreground" },
]

// Black on light fills, white on dark ones. Switching at oklch lightness 0.565 gives at
// least 4.58:1 either side of the threshold.
const autoText = (token: string) =>
  `oklch(from var(--${token}) calc((0.565 - l) * 1000) 0 0)`

export default function ColorsDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
      {tokens.map(({ token, className, text }) => (
        <div key={token} className="flex flex-col gap-2">
          <div className={`flex h-16 items-center justify-center rounded-lg border ${className}`}>
            <span
              className="text-sm font-medium"
              style={{ color: text ? `var(--${text})` : autoText(token) }}
            >
              Aa
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">{token}</span>
            <code className="font-mono text-xs text-muted-foreground">{className}</code>
          </div>
        </div>
      ))}
    </div>
  )
}
