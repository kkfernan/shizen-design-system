// Which primitive each semantic token points at, in light and dark mode.
// "className" is what you write in code; "figma" is the variable name in Figma.
const mapping: { token: string; className: string; figma: string | null; light: string; dark: string }[] = [
  { token: "background", className: "surface-background", figma: "surface/background", light: "neutral-100", dark: "neutral-1200" },
  { token: "foreground", className: "text-foreground", figma: "foreground", light: "neutral-1200", dark: "neutral-100" },
  { token: "primary", className: "surface-primary", figma: "surface/primary", light: "sage-600", dark: "sage-500" },
  { token: "primary-foreground", className: "text-primary-foreground", figma: "primary-foreground", light: "white", dark: "neutral-1200" },
  { token: "text-brand", className: "text-brand", figma: "text/brand", light: "sage-700", dark: "sage-500" },
  { token: "secondary", className: "surface-secondary", figma: "surface/secondary", light: "neutral-300", dark: "neutral-900" },
  { token: "secondary-foreground", className: "text-secondary-foreground", figma: "secondary-foreground", light: "neutral-800", dark: "neutral-400" },
  { token: "muted", className: "surface-muted", figma: "surface/muted", light: "neutral-200", dark: "neutral-1000" },
  { token: "code", className: "surface-code", figma: null, light: "neutral-200", dark: "neutral-1100" },
  { token: "muted-foreground", className: "text-muted-foreground", figma: "muted-foreground", light: "neutral-700", dark: "neutral-600" },
  { token: "accent", className: "surface-accent", figma: "surface/accent", light: "neutral-400", dark: "neutral-800" },
  { token: "accent-foreground", className: "text-accent-foreground", figma: "accent-foreground", light: "neutral-800", dark: "neutral-400" },
  { token: "card", className: "surface-card", figma: "surface/card", light: "neutral-100", dark: "neutral-1100" },
  { token: "card-foreground", className: "text-card-foreground", figma: "card-foreground", light: "neutral-1200", dark: "neutral-100" },
  { token: "popover", className: "surface-popover", figma: "surface/popover", light: "neutral-100", dark: "neutral-1100" },
  { token: "popover-foreground", className: "text-popover-foreground", figma: "popover-foreground", light: "neutral-1200", dark: "neutral-100" },
  { token: "border", className: "border-border", figma: "border/default", light: "neutral-500", dark: "neutral-800" },
  { token: "border-subdued", className: "border-border-subdued", figma: "border/subdued", light: "neutral-300", dark: "neutral-900" },
  { token: "border-strong", className: "border-border-strong", figma: "border/strong", light: "neutral-900", dark: "neutral-400" },
  { token: "input", className: "border-input", figma: "input", light: "neutral-500", dark: "neutral-800" },
  { token: "ring", className: "ring-ring", figma: "ring", light: "sage-600", dark: "sage-500" },
  { token: "destructive", className: "surface-destructive", figma: "surface/destructive", light: "red-700", dark: "red-500" },
  { token: "destructive-foreground", className: "text-destructive-foreground", figma: "destructive-foreground", light: "white", dark: "neutral-1200" },
  { token: "destructive-subtle", className: "surface-destructive-subtle", figma: "surface/destructive-subtle", light: "red-200", dark: "red-1000" },
  { token: "chart-1", className: "surface-chart-1", figma: "chart-1", light: "sage-600", dark: "sage-500" },
  { token: "chart-2", className: "surface-chart-2", figma: "chart-2", light: "amber-500", dark: "amber-500" },
  { token: "chart-3", className: "surface-chart-3", figma: "chart-3", light: "blue-500", dark: "blue-500" },
  { token: "chart-4", className: "surface-chart-4", figma: "chart-4", light: "purple-600", dark: "purple-500" },
  { token: "chart-5", className: "surface-chart-5", figma: "chart-5", light: "neutral-700", dark: "neutral-600" },
  { token: "sidebar", className: "surface-sidebar", figma: "surface/sidebar", light: "neutral-200", dark: "neutral-1100" },
  { token: "sidebar-foreground", className: "text-sidebar-foreground", figma: "sidebar-foreground", light: "neutral-1200", dark: "neutral-100" },
  { token: "sidebar-primary", className: "surface-sidebar-primary", figma: "surface/sidebar-primary", light: "sage-600", dark: "sage-500" },
  { token: "sidebar-primary-foreground", className: "text-sidebar-primary-foreground", figma: "sidebar-primary-foreground", light: "white", dark: "neutral-1200" },
  { token: "sidebar-accent", className: "surface-sidebar-accent", figma: "surface/sidebar-accent", light: "neutral-400", dark: "neutral-800" },
  { token: "sidebar-accent-foreground", className: "text-sidebar-accent-foreground", figma: "sidebar-accent-foreground", light: "neutral-800", dark: "neutral-400" },
  { token: "sidebar-border", className: "border-sidebar-border", figma: "sidebar-border", light: "neutral-500", dark: "neutral-800" },
  { token: "sidebar-ring", className: "ring-sidebar-ring", figma: "sidebar-ring", light: "sage-600", dark: "sage-500" },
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
      <table className="w-full min-w-[36rem] text-left text-sm">
        <thead>
          <tr className="border-b text-xs text-muted-foreground">
            <th className="py-2 pr-4 font-medium">Token and class</th>
            <th className="py-2 pr-4 font-medium">Figma variable</th>
            <th className="py-2 pr-4 font-medium">Light</th>
            <th className="py-2 font-medium">Dark</th>
          </tr>
        </thead>
        <tbody>
          {mapping.map((row) => (
            <tr key={row.token} className="border-b align-top last:border-0">
              <td className="py-2 pr-4">
                <code className="block font-mono text-xs">{row.token}</code>
                <code className="block font-mono text-xs text-muted-foreground">{row.className}</code>
              </td>
              <td className="py-2 pr-4">
                {row.figma ? (
                  <code className="font-mono text-xs">{row.figma}</code>
                ) : (
                  <span className="text-xs text-muted-foreground">Not in Figma</span>
                )}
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
