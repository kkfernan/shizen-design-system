import { docHref, slugify, type DocPage } from "@/lib/docs"
import {
  getComponentSource,
  getExportedComponents,
  getImportSnippet,
} from "@/lib/docs-source"
import { CodeBlock } from "./code-block"
import { ComponentPreview } from "./component-preview"
import { DocSection, DocShell } from "./doc-shell"
import type { TocItem } from "./toc"

export async function DocArticle({ page }: { page: DocPage }) {
  const [hero, ...examples] = page.examples
  const file = page.file ?? page.slug
  const isComponent = page.section === "components"
  const source = isComponent ? await getComponentSource(file) : null
  const names = source ? getExportedComponents(source) : []

  const toc: TocItem[] = [
    ...(source
      ? [
          { id: "installation", title: "Installation", depth: 2 as const },
          { id: "usage", title: "Usage", depth: 2 as const },
        ]
      : []),
    ...(examples.length ? [{ id: "examples", title: "Examples", depth: 2 as const }] : []),
    ...examples.map((e) => ({ id: slugify(e.title), title: e.title, depth: 3 as const })),
  ]

  return (
    <DocShell href={docHref(page)} title={page.title} description={page.description} toc={toc}>
      {hero && <ComponentPreview slug={page.slug} name={hero.name} />}

      {source && (
        <>
          <DocSection id="installation" title="Installation">
            <ol className="flex flex-col gap-6 border-l pl-6 text-sm [counter-reset:step]">
              <li className="relative flex flex-col gap-3 [counter-increment:step] before:absolute before:-left-[2.3rem] before:flex before:size-6 before:items-center before:justify-center before:rounded-full before:bg-muted before:text-xs before:font-medium before:content-[counter(step)]">
                <p className="font-medium">Copy and paste the following code into your project.</p>
                <CodeBlock code={source} title={`components/ui/${file}.tsx`} collapsible />
              </li>
              <li className="relative [counter-increment:step] before:absolute before:-left-[2.3rem] before:flex before:size-6 before:items-center before:justify-center before:rounded-full before:bg-muted before:text-xs before:font-medium before:content-[counter(step)]">
                <p className="font-medium">Update the import paths to match your project setup.</p>
              </li>
            </ol>
          </DocSection>

          <DocSection id="usage" title="Usage">
            <CodeBlock code={getImportSnippet(file, names)} />
          </DocSection>
        </>
      )}

      {examples.length > 0 && (
        <DocSection id="examples" title="Examples">
          <div className="flex flex-col gap-10">
            {examples.map((example) => (
              <DocSection
                key={example.name}
                id={slugify(example.title)}
                title={example.title}
                description={example.description}
                level={3}
              >
                <ComponentPreview slug={page.slug} name={example.name} />
              </DocSection>
            ))}
          </div>
        </DocSection>
      )}
    </DocShell>
  )
}
