// Class names are written out in full so Tailwind can find and generate them.
const styles = [
  { className: "heading-lora-7xl", figma: "Heading/Lora/01-7xl", spec: "72 / 80" },
  { className: "heading-lora-6xl", figma: "Heading/Lora/02-6xl", spec: "60 / 68" },
  { className: "heading-lora-5xl", figma: "Heading/Lora/03-5xl", spec: "48 / 58" },
  { className: "heading-lora-4xl", figma: "Heading/Lora/04-4xl", spec: "36 / 43" },
  { className: "heading-lora-3xl", figma: "Heading/Lora/05-3xl", spec: "30 / 36" },
  { className: "heading-lora-2xl", figma: "Heading/Lora/06-2xl", spec: "24 / 29" },
  { className: "heading-lora-xl", figma: "Heading/Lora/07-xl", spec: "20 / 24" },
  { className: "heading-lora-lg", figma: "Heading/Lora/08-lg", spec: "18 / 22" },
  { className: "heading-lora-base", figma: "Heading/Lora/09-base", spec: "16 / 21" },
]

export default function TypographyHeadingsDemo() {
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
