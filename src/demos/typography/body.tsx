// Body text in four weights: body-sm font-medium matches Figma Body/03-sm/Medium.
const styles = [
  { className: "body-lg", figma: "Body/01-lg", spec: "18 / 27" },
  { className: "body-base", figma: "Body/02-base", spec: "16 / 24" },
  { className: "body-sm", figma: "Body/03-sm", spec: "14 / 21" },
]

const weights = ["font-normal", "font-medium", "font-semibold", "font-bold"]

export default function TypographyBodyDemo() {
  return (
    <div className="flex w-full flex-col divide-y">
      {styles.map((s) => (
        <div key={s.className} className="grid gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[14rem_1fr]">
          <div className="flex flex-col gap-0.5">
            <code className="font-mono text-xs">{s.className}</code>
            <span className="text-xs text-muted-foreground">
              {s.figma} · {s.spec} · Regular to Bold
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className={s.className}>
              Shizen pairs a muted sage with warm, paper-like neutrals so interfaces feel calm.
            </p>
            <p className={`${s.className} flex flex-wrap gap-x-4 text-muted-foreground`}>
              {weights.map((w) => (
                <span key={w} className={w}>
                  {w.replace("font-", "")}
                </span>
              ))}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
