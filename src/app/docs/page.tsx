import Link from "next/link"
import { Blocks, Palette, Shapes } from "lucide-react"

import { DocSection, DocShell } from "@/components/docs/doc-shell"
import { IconBubble } from "@/components/ui/icon-bubble"
import { components } from "@/lib/docs"

const cards = [
  {
    title: "Foundations",
    description: "Color, radius and typography tokens that everything else is built from.",
    href: "/docs/colors",
    icon: Palette,
  },
  {
    title: "Components",
    description: `${components.length} accessible components with live previews and source.`,
    href: "/docs/components",
    icon: Blocks,
  },
  {
    title: "Icons",
    description: "Icons come from Lucide. Import any icon from lucide-react.",
    href: "https://lucide.dev/icons",
    icon: Shapes,
  },
]

export default function IntroductionPage() {
  return (
    <DocShell
      href="/docs"
      title="Introduction"
      description="Shizen is a calm, sage-green design system for building considered interfaces. It's built on shadcn/ui, Radix and Tailwind CSS."
      toc={[
        { id: "overview", title: "Overview", depth: 2 },
        { id: "principles", title: "Principles", depth: 2 },
        { id: "figma", title: "Figma", depth: 2 },
      ]}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="group flex flex-col gap-3 rounded-xl border p-5 transition-colors hover:bg-muted/50"
          >
            <IconBubble size="md">
              <card.icon />
            </IconBubble>
            <div className="flex flex-col gap-1">
              <span className="font-medium">{card.title}</span>
              <span className="text-sm text-muted-foreground">{card.description}</span>
            </div>
          </Link>
        ))}
      </div>

      <DocSection id="overview" title="Overview">
        <div className="flex flex-col gap-4 leading-7 text-muted-foreground">
          <p>
            Shizen (自然, &ldquo;nature&rdquo;) pairs a muted sage primary with warm, paper-like
            neutrals. Every component reads from the same semantic tokens, so light and dark mode
            come for free and the whole system can be retuned from a handful of variables.
          </p>
          <p>
            Components live in <code className="docs-inline-code">src/components/ui</code>. Each page
            in these docs shows a live preview, the code behind it, and the full component source you
            can copy into your project.
          </p>
        </div>
      </DocSection>

      <DocSection id="principles" title="Principles">
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-7 text-muted-foreground">
          <li>
            <span className="text-foreground">Calm by default.</span> Low-contrast surfaces, generous
            spacing and a single accent color.
          </li>
          <li>
            <span className="text-foreground">Token-driven.</span> Components never hard-code colors;
            they use semantic tokens such as <code className="docs-inline-code">bg-muted</code>.
          </li>
          <li>
            <span className="text-foreground">Accessible.</span> Built on Radix and Base UI primitives
            with keyboard and screen-reader support.
          </li>
        </ul>
      </DocSection>

      <DocSection id="figma" title="Figma">
        <p className="leading-7 text-muted-foreground">
          The source of truth for visuals is the{" "}
          <a
            href="https://www.figma.com/design/JzkBqsUSBtaCbr2NAmYGgW"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Shizen Design System
          </a>{" "}
          Figma file. Component variants and variable names in Figma match the props and tokens in
          code.
        </p>
      </DocSection>
    </DocShell>
  )
}
