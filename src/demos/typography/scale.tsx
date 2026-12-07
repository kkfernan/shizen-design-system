// The building blocks behind the text styles, as Figma variables and code classes.
const sections = [
  {
    title: "Size",
    rows: [
      ["size/2xs", "text-2xs", "10px"],
      ["size/xs", "text-xs", "12px"],
      ["size/sm", "text-sm", "14px"],
      ["size/base", "text-base", "16px"],
      ["size/lg", "text-lg", "18px"],
      ["size/xl", "text-xl", "20px"],
      ["size/2xl", "text-2xl", "24px"],
      ["size/3xl", "text-3xl", "30px"],
      ["size/4xl", "text-4xl", "36px"],
      ["size/5xl", "text-5xl", "48px"],
      ["size/6xl", "text-6xl", "60px"],
      ["size/7xl", "text-7xl", "72px"],
    ],
  },
  {
    title: "Weight",
    rows: [
      ["weight/normal", "font-normal", "400"],
      ["weight/medium", "font-medium", "500"],
      ["weight/semibold", "font-semibold", "600"],
      ["weight/bold", "font-bold", "700"],
    ],
  },
  {
    title: "Line height",
    rows: [
      ["leading/tight", "leading-tight", "120%"],
      ["leading/normal", "leading-normal", "150%"],
      ["leading/relaxed", "leading-relaxed", "175%"],
    ],
  },
  {
    title: "Letter spacing",
    rows: [
      ["tracking/normal", "tracking-normal", "0"],
      ["tracking/wide", "tracking-wide", "4%"],
      ["tracking/wider", "tracking-wider", "8%"],
      ["tracking/widest", "tracking-widest", "12%"],
    ],
  },
  {
    title: "Font family",
    rows: [
      ["font-heading", "font-heading", "Lora"],
      ["font-sans", "font-sans", "Geist"],
      ["font-mono", "font-mono", "Geist Mono"],
    ],
  },
]

export default function TypographyScaleDemo() {
  return (
    <div className="grid w-full gap-8 sm:grid-cols-2">
      {sections.map((section) => (
        <div key={section.title} className="flex flex-col">
          <span className="pb-2 text-xs font-medium text-muted-foreground">{section.title}</span>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-xs text-muted-foreground">
                <th className="py-1.5 pr-3 font-medium">Figma</th>
                <th className="py-1.5 pr-3 font-medium">Class</th>
                <th className="py-1.5 font-medium">Value</th>
              </tr>
            </thead>
            <tbody>
              {section.rows.map(([figma, cls, value]) => (
                <tr key={figma} className="border-b last:border-0">
                  <td className="py-1.5 pr-3">
                    <code className="font-mono text-xs">{figma}</code>
                  </td>
                  <td className="py-1.5 pr-3">
                    <code className="font-mono text-xs">{cls}</code>
                  </td>
                  <td className="py-1.5 text-xs text-muted-foreground">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  )
}
