// Class names are written out in full so Tailwind can find and generate them.
const levels = [
  { level: 0, className: "shadow-elevation-0", note: "Flat" },
  { level: 1, className: "shadow-elevation-1", note: "Tabs, sidebar" },
  { level: 2, className: "shadow-elevation-2", note: "Menus, popovers" },
  { level: 3, className: "shadow-elevation-3", note: "Sheets" },
  { level: 4, className: "shadow-elevation-4", note: "Tooltips" },
  { level: 5, className: "shadow-elevation-5", note: "Highest" },
]

export default function ElevationDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-x-6 gap-y-8 p-2 sm:grid-cols-3">
      {levels.map(({ level, className, note }) => (
        <div key={level} className="flex flex-col gap-3">
          <div
            className={`flex h-24 items-center justify-center rounded-lg border bg-card text-card-foreground ${className}`}
          >
            <span className="text-sm font-medium">Level {level}</span>
          </div>
          <div className="flex flex-col">
            <code className="font-mono text-xs">{className}</code>
            <span className="text-xs text-muted-foreground">{note}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
