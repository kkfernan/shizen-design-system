const textTokens = [
  { name: "foreground", className: "text-foreground", note: "Body copy and headings" },
  { name: "muted-foreground", className: "text-muted-foreground", note: "Secondary and helper text" },
  { name: "brand", className: "text-brand", note: "Sage text and links · AA on every surface" },
  { name: "destructive", className: "text-destructive", note: "Errors and destructive actions" },
]

const surfaces = ["bg-background", "bg-muted", "bg-secondary", "bg-accent"]

export default function ColorsTextDemo() {
  return (
    <div className="flex w-full flex-col gap-4">
      {textTokens.map((token) => (
        <div key={token.name} className="grid gap-3 sm:grid-cols-[12rem_1fr] sm:items-center">
          <div className="flex flex-col">
            <code className="font-mono text-sm">{token.className}</code>
            <span className="text-xs text-muted-foreground">{token.note}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {surfaces.map((surface) => (
              <div
                key={surface}
                className={`rounded-md border px-3 py-2 text-sm font-medium ${surface} ${token.className}`}
              >
                Aa · {surface.replace("bg-", "")}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
