const families = [
  {
    name: "Lora",
    role: "Headings",
    className: "font-heading",
    figma: "font-heading",
    weights: "Regular, Medium, SemiBold, Bold, each with italic",
    sample: "font-heading text-3xl",
  },
  {
    name: "Geist",
    role: "Body, labels and UI",
    className: "font-sans",
    figma: "font-sans",
    weights: "Light (display headings), Regular, Medium, SemiBold, Bold",
    sample: "font-sans text-3xl",
  },
  {
    name: "Geist Mono",
    role: "Code",
    className: "font-mono",
    figma: "font-mono",
    weights: "Regular",
    sample: "font-mono text-3xl",
  },
]

export default function TypographyDemo() {
  return (
    <div className="flex w-full flex-col divide-y">
      {families.map((f) => (
        <div key={f.name} className="grid gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[14rem_1fr] sm:items-center">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">
              {f.name} <span className="font-normal text-muted-foreground">· {f.role}</span>
            </span>
            <code className="font-mono text-xs">{f.className}</code>
            <span className="text-xs text-muted-foreground">Figma: {f.figma}</span>
            <span className="text-xs text-muted-foreground">{f.weights}</span>
          </div>
          <p className={f.sample}>The quick brown fox</p>
        </div>
      ))}
    </div>
  )
}
