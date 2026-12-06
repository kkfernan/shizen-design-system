// Which primitive each semantic token points at, in light and dark mode.
const mapping = [
  { token: "background", light: "neutral-100", dark: "neutral-1200" },
  { token: "foreground", light: "neutral-1200", dark: "neutral-100" },
  { token: "primary", light: "sage-600", dark: "sage-500" },
  { token: "primary-foreground", light: "white", dark: "neutral-1200" },
  { token: "text-brand", light: "sage-700", dark: "sage-500" },
  { token: "secondary", light: "neutral-300", dark: "neutral-900" },
  { token: "secondary-foreground", light: "neutral-800", dark: "neutral-400" },
  { token: "muted", light: "neutral-200", dark: "neutral-1000" },
  { token: "code", light: "neutral-200", dark: "neutral-1100" },
  { token: "muted-foreground", light: "neutral-700", dark: "neutral-600" },
  { token: "accent", light: "neutral-400", dark: "neutral-800" },
  { token: "accent-foreground", light: "neutral-800", dark: "neutral-400" },
  { token: "card", light: "neutral-100", dark: "neutral-1100" },
  { token: "card-foreground", light: "neutral-1200", dark: "neutral-100" },
  { token: "popover", light: "neutral-100", dark: "neutral-1100" },
  { token: "popover-foreground", light: "neutral-1200", dark: "neutral-100" },
  { token: "border", light: "neutral-500", dark: "neutral-800" },
  { token: "border-subdued", light: "neutral-300", dark: "neutral-900" },
  { token: "border-strong", light: "neutral-900", dark: "neutral-400" },
  { token: "input", light: "neutral-500", dark: "neutral-800" },
  { token: "ring", light: "sage-600", dark: "sage-500" },
  { token: "destructive", light: "red-700", dark: "red-500" },
  { token: "destructive-foreground", light: "white", dark: "neutral-1200" },
  { token: "chart-1", light: "sage-600", dark: "sage-500" },
  { token: "chart-2", light: "amber-500", dark: "amber-500" },
  { token: "chart-3", light: "blue-500", dark: "blue-500" },
  { token: "chart-4", light: "purple-600", dark: "purple-500" },
  { token: "chart-5", light: "neutral-700", dark: "neutral-600" },
  { token: "sidebar", light: "neutral-200", dark: "neutral-1100" },
  { token: "sidebar-foreground", light: "neutral-1200", dark: "neutral-100" },
  { token: "sidebar-primary", light: "sage-600", dark: "sage-500" },
  { token: "sidebar-primary-foreground", light: "white", dark: "neutral-1200" },
  { token: "sidebar-accent", light: "neutral-400", dark: "neutral-800" },
  { token: "sidebar-accent-foreground", light: "neutral-800", dark: "neutral-400" },
  { token: "sidebar-border", light: "neutral-500", dark: "neutral-800" },
  { token: "sidebar-ring", light: "sage-600", dark: "sage-500" },
]

function Chip({ primitive }: { primitive: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className="size-4 shrink-0 rounded-sm border"
        style={{ backgroundColor: `var(--${primitive})` }}
      />
      <code className="font-mono text-xs">{primitive}</code>
    </span>
  )
}

export default function ColorsMappingDemo() {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b text-xs text-muted-foreground">
            <th className="py-2 pr-4 font-medium">Token</th>
            <th className="py-2 pr-4 font-medium">Light</th>
            <th className="py-2 font-medium">Dark</th>
          </tr>
        </thead>
        <tbody>
          {mapping.map((row) => (
            <tr key={row.token} className="border-b last:border-0">
              <td className="py-2 pr-4">
                <code className="font-mono text-xs">{row.token}</code>
              </td>
              <td className="py-2 pr-4">
                <Chip primitive={row.light} />
              </td>
              <td className="py-2">
                <Chip primitive={row.dark} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
