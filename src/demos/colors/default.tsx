const tokens = [
  "background", "foreground", "card", "popover", "primary", "secondary",
  "muted", "accent", "destructive", "border", "input", "ring",
  "chart-1", "chart-2", "chart-3", "chart-4", "chart-5",
  "sidebar", "sidebar-primary", "sidebar-accent",
]

export default function ColorsDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
      {tokens.map((token) => (
        <div key={token} className="flex flex-col gap-2">
          <div
            className="flex h-16 items-center justify-center rounded-lg border"
            style={{ backgroundColor: `var(--${token})` }}
          >
            <span
              className="text-sm font-medium"
              style={{ color: `var(--${token}-foreground, var(--foreground))` }}
            >
              Aa
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">{token}</span>
            <code className="font-mono text-xs text-muted-foreground">bg-{token}</code>
          </div>
        </div>
      ))}
    </div>
  )
}
