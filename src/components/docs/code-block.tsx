import { highlight } from "@/lib/docs-source"
import { CodePanel } from "./code-panel"

export async function CodeBlock({
  code,
  lang = "tsx",
  title,
  collapsible,
}: {
  code: string
  lang?: string
  title?: string
  collapsible?: boolean
}) {
  const html = await highlight(code, lang)
  return (
    <CodePanel
      html={html}
      raw={code}
      title={title}
      collapsible={collapsible}
      className="overflow-hidden rounded-xl border"
    />
  )
}
