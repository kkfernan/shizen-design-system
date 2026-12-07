// Geist headings: Light (300) from 3xl up, Regular (400) below.
const styles = [
  { className: "heading-geist-7xl", figma: "Heading/Geist/01-7xl", spec: "72 / 80 · Light" },
  { className: "heading-geist-6xl", figma: "Heading/Geist/02-6xl", spec: "60 / 68 · Light" },
  { className: "heading-geist-5xl", figma: "Heading/Geist/03-5xl", spec: "48 / 58 · Light" },
  { className: "heading-geist-4xl", figma: "Heading/Geist/04-4xl", spec: "36 / 43 · Light" },
  { className: "heading-geist-3xl", figma: "Heading/Geist/05-3xl", spec: "30 / 36 · Light" },
  { className: "heading-geist-2xl", figma: "Heading/Geist/06-2xl", spec: "24 / 29 · Regular" },
  { className: "heading-geist-xl", figma: "Heading/Geist/07-xl", spec: "20 / 24 · Regular" },
  { className: "heading-geist-lg", figma: "Heading/Geist/08-lg", spec: "18 / 22 · Regular" },
  { className: "heading-geist-base", figma: "Heading/Geist/09-base", spec: "16 / 21 · Regular" },
]

export default function TypographyHeadingsGeistDemo() {
  return (
    <div className="flex w-full flex-col divide-y">
      {styles.map((s) => (
        <div key={s.className} className="grid gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[14rem_1fr] sm:items-baseline">
          <div className="flex flex-col gap-0.5">
            <code className="font-mono text-xs">{s.className}</code>
            <span className="text-xs text-muted-foreground">
              {s.figma} · {s.spec}
            </span>
          </div>
          <p className={`${s.className} min-w-0 truncate`}>Shizen</p>
        </div>
      ))}
    </div>
  )
}
