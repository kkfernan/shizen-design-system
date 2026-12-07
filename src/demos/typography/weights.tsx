// Every Lora heading comes in four weights, each with an italic. Combine a heading
// class with a weight and italic: heading-lora-2xl font-semibold italic.
const weights = [
  { label: "Regular", className: "font-normal", figma: "weight/normal · 400" },
  { label: "Medium", className: "font-medium", figma: "weight/medium · 500" },
  { label: "SemiBold", className: "font-semibold", figma: "weight/semibold · 600" },
  { label: "Bold", className: "font-bold", figma: "weight/bold · 700" },
]

export default function TypographyWeightsDemo() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      {weights.map((w) => (
        <div key={w.label} className="flex flex-col gap-1">
          <p className={`heading-lora-2xl ${w.className}`}>
            {w.label} <span className="italic">Italic</span>
          </p>
          <code className="font-mono text-xs">{w.className}</code>
          <span className="text-xs text-muted-foreground">{w.figma}</span>
        </div>
      ))}
    </div>
  )
}
