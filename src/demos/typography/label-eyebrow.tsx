// Class names are written out in full so Tailwind can find and generate them.
const groups = [
  {
    title: "Label",
    items: [
      { className: "label-base", figma: "Label/01-base", spec: "14 / 120% · Medium", sample: "Email address" },
      { className: "label-sm", figma: "Label/02-sm", spec: "12 / 120% · Medium", sample: "Email address" },
    ],
  },
  {
    title: "Eyebrow",
    items: [
      { className: "eyebrow-xl", figma: "Eyebrow/xl", spec: "16 / 120% · 6% tracking · uppercase", sample: "Selected work" },
      { className: "eyebrow-lg", figma: "Eyebrow/lg", spec: "14 / 120% · 8% tracking · uppercase", sample: "Selected work" },
      { className: "eyebrow-md", figma: "Eyebrow/md", spec: "12 / 120% · 10% tracking · uppercase", sample: "Selected work" },
      { className: "eyebrow-sm", figma: "Eyebrow/sm", spec: "10 / 120% · 12% tracking · uppercase", sample: "Selected work" },
    ],
  },
  {
    title: "Caption and code",
    items: [
      { className: "caption", figma: "Caption", spec: "12 / 130%", sample: "Updated 2 minutes ago" },
      { className: "code", figma: "Code", spec: "Geist Mono · 14 / 150%", sample: "npm run dev" },
    ],
  },
]

export default function TypographyLabelEyebrowDemo() {
  return (
    <div className="flex w-full flex-col gap-8">
      {groups.map((g) => (
        <div key={g.title} className="flex flex-col">
          <span className="pb-2 text-xs font-medium text-muted-foreground">{g.title}</span>
          <div className="flex flex-col divide-y">
            {g.items.map((s) => (
              <div key={s.className} className="grid gap-2 py-3 sm:grid-cols-[14rem_1fr] sm:items-center">
                <div className="flex flex-col gap-0.5">
                  <code className="font-mono text-xs">{s.className}</code>
                  <span className="text-xs text-muted-foreground">
                    {s.figma} · {s.spec}
                  </span>
                </div>
                <p className={s.className}>{s.sample}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
