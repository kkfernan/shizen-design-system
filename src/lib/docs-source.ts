import { promises as fs } from "fs"
import path from "path"
import { codeToHtml } from "shiki"

async function read(file: string) {
  try {
    return await fs.readFile(file, "utf8")
  } catch {
    return null
  }
}

/** Source of a demo, without the "use client" directive. */
export async function getDemoSource(slug: string, name: string) {
  const source = await read(path.join(process.cwd(), "src", "demos", slug, `${name}.tsx`))
  return source?.replace(/^["']use client["'];?\s*\n+/, "").trimEnd() ?? null
}

export async function getComponentSource(file: string) {
  const source = await read(path.join(process.cwd(), "src", "components", "ui", `${file}.tsx`))
  return source?.trimEnd() ?? null
}

/** Component names a ui file exports, for the Usage import line. */
export function getExportedComponents(source: string) {
  const names = new Set<string>()
  for (const block of source.matchAll(/export\s*{([^}]+)}/g)) {
    for (const raw of block[1].split(",")) {
      const name = raw.trim().split(/\s+as\s+/).pop()?.trim()
      if (name && !name.startsWith("type ") && /^[A-Z]/.test(name)) names.add(name)
    }
  }
  for (const m of source.matchAll(/export\s+(?:function|const)\s+([A-Z]\w*)/g)) {
    names.add(m[1])
  }
  return [...names]
}

export function getImportSnippet(file: string, names: string[]) {
  if (names.length <= 3) {
    return `import { ${names.join(", ")} } from "@/components/ui/${file}"`
  }
  return `import {\n${names.map((n) => `  ${n},`).join("\n")}\n} from "@/components/ui/${file}"`
}

export async function highlight(code: string, lang = "tsx") {
  return codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  })
}
