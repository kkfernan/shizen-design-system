import { demos } from "@/demos"
import { getDemoSource, highlight } from "@/lib/docs-source"
import { cn } from "@/lib/utils"
import { CodePanel } from "./code-panel"

export async function ComponentPreview({
  slug,
  name,
  className,
}: {
  slug: string
  name: string
  className?: string
}) {
  const Demo = demos[`${slug}/${name}`]
  const source = await getDemoSource(slug, name)

  if (!Demo || source === null) {
    return (
      <p className="rounded-lg border border-dashed p-6 text-sm text-muted-foreground">
        Missing demo: <code>src/demos/{slug}/{name}.tsx</code>
      </p>
    )
  }

  const html = await highlight(source)

  return (
    <div className="overflow-hidden rounded-xl border">
      <div
        className={cn(
          "flex min-h-[320px] w-full items-center justify-center bg-background p-6 md:p-10",
          className
        )}
      >
        <Demo />
      </div>
      <CodePanel
        html={html}
        raw={source}
        collapsible={source.split("\n").length > 10}
        className="border-t"
      />
    </div>
  )
}
