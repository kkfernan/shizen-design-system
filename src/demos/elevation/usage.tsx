// Which level each component uses today.
const usage = [
  { level: 1, components: ["Sidebar", "Tabs"] },
  {
    level: 2,
    components: ["Combobox", "Context Menu", "Dropdown Menu", "Hover Card", "Menubar", "Navigation Menu", "Popover", "Select"],
  },
  { level: 3, components: ["Sheet", "Submenus (Context Menu, Dropdown Menu, Menubar)"] },
  { level: 4, components: ["Chart tooltip"] },
  { level: 5, components: [] },
]

export default function ElevationUsageDemo() {
  return (
    <div className="flex w-full flex-col divide-y">
      {usage.map(({ level, components }) => (
        <div key={level} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
          <code className="w-36 shrink-0 font-mono text-xs">shadow-elevation-{level}</code>
          <span className="text-sm text-muted-foreground">
            {components.length ? components.join(", ") : "Not used by any component yet."}
          </span>
        </div>
      ))}
    </div>
  )
}
