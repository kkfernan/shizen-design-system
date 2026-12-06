// Each level is two layered shadows: a tight contact shadow and a softer ambient one.
// Opacities are for light mode; dark mode multiplies them by 2.4 (--shadow-strength).
const levels = [
  { level: 0, contact: "none", ambient: "none", alias: "none" },
  { level: 1, contact: "y1 · blur 2 · spread −1 · 10%", ambient: "y1 · blur 3 · spread 0 · 8%", alias: "shadow-2xs, shadow-xs, shadow-sm" },
  { level: 2, contact: "y2 · blur 4 · spread −2 · 10%", ambient: "y4 · blur 8 · spread −2 · 10%", alias: "shadow-md" },
  { level: 3, contact: "y4 · blur 6 · spread −3 · 10%", ambient: "y10 · blur 20 · spread −4 · 12%", alias: "shadow-lg" },
  { level: 4, contact: "y8 · blur 10 · spread −6 · 12%", ambient: "y20 · blur 32 · spread −8 · 16%", alias: "shadow-xl" },
  { level: 5, contact: "y12 · blur 16 · spread −8 · 14%", ambient: "y32 · blur 56 · spread −12 · 20%", alias: "shadow-2xl" },
]

export default function ElevationValuesDemo() {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[30rem] text-left text-sm">
        <thead>
          <tr className="border-b text-xs text-muted-foreground">
            <th className="py-2 pr-4 font-medium">Level</th>
            <th className="py-2 pr-4 font-medium">Contact shadow</th>
            <th className="py-2 pr-4 font-medium">Ambient shadow</th>
            <th className="py-2 font-medium">Also available as</th>
          </tr>
        </thead>
        <tbody>
          {levels.map((row) => (
            <tr key={row.level} className="border-b align-top last:border-0">
              <td className="py-2 pr-4">
                <code className="font-mono text-xs whitespace-nowrap">--elevation-{row.level}</code>
              </td>
              <td className="py-2 pr-4 text-xs">{row.contact}</td>
              <td className="py-2 pr-4 text-xs">{row.ambient}</td>
              <td className="py-2">
                <code className="font-mono text-xs">{row.alias}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
