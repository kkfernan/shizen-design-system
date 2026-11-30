const tokens = [
  { name: "sm", className: "rounded-sm" },
  { name: "md", className: "rounded-md" },
  { name: "lg", className: "rounded-lg" },
  { name: "xl", className: "rounded-xl" },
  { name: "2xl", className: "rounded-2xl" },
  { name: "3xl", className: "rounded-3xl" },
  { name: "4xl", className: "rounded-4xl" },
]

export default function RadiusDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {tokens.map((token) => (
        <div key={token.name} className="flex flex-col items-center gap-2">
          <div className={`size-16 border bg-muted ${token.className}`} />
          <code className="font-mono text-xs text-muted-foreground">{token.className}</code>
        </div>
      ))}
    </div>
  )
}
