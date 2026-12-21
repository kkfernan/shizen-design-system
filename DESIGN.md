# Shizen Design System

Instructions for AI agents and developers building UI with Shizen. Read this before writing any UI code. Detail lives in the docs site (`/docs`); this file holds the rules. The docs are generated from `src/lib/docs.ts`, which is the source of truth for the page list.

> Status: first draft. It will evolve with the system.

## Principles

- **Natural and calm.** Shizen (自然) means "nature". Warm neutral grays, a muted sage brand color, generous whitespace, soft shadows.
- **Serif on pages, sans in components.** Lora (`heading-lora-*`) is for page and marketing headings only. Everything in `src/components/ui` uses Geist, titles included (`heading-geist-*`). Geist Mono is for code.
- **Semantic first.** Components use semantic tokens (`primary`, `muted`, `border`), never raw color values.
- **Accessible by default.** Text and background pairs meet WCAG AA (4.5:1) in light and dark mode.
- **Code is the source of truth.** Figma is updated to match the code, not the other way around. Code names mirror Figma names; the docs token-mapping page lists both. If code and Figma disagree, the code is right: do not change code to match Figma without being asked, and flag the mismatch.

## Hard rules

These are never broken. If a task seems to require breaking one, stop and ask.

1. **Everything meets WCAG AA.** Text contrast of at least 4.5:1 (3:1 for large text and UI boundaries) in both light and dark mode, visible focus states, and accessible names on icon-only controls.
2. **Never hardcode colors.** No hex, `rgb()`, `hsl()` or `oklch()` literals in components. Use semantic tokens.
3. **Always use the text-style utilities** (`heading-*`, `body-*`, `label-*`, `eyebrow-*`, `caption`, `code`). Never set font size, family or line height by hand.
4. **If a component is missing, stop and ask.** Do not invent a one-off replacement or rebuild one with raw elements.

## Stack

- Next.js (App Router) with React 19 and TypeScript. Next.js here has breaking changes: read `node_modules/next/dist/docs/` before writing Next-specific code (see `AGENTS.md`).
- Tailwind CSS v4. All tokens are declared in `src/app/globals.css` (`@theme inline`, `:root`, `.dark`). There is no `tailwind.config`.
- shadcn-style components in `src/components/ui`, built on Radix / Base UI and `class-variance-authority`. Merge classes with `cn()` from `@/lib/utils`.
- Dark mode: the `.dark` class, via `next-themes`.

## Tokens

Two layers. Always use the semantic layer.

1. **Primitives** are raw ramps: `neutral`, `sage` (brand), `red`, `salem` (success), `amber` (warning), `blue` and `purple` (reserved), each from `100` (lightest) to `1200` (darkest). Use one only when no semantic token fits, for example `surface-sage-600` or `ink-neutral-700`.
2. **Semantic tokens** point at primitives and switch between light and dark: `background`, `foreground`, `primary`, `secondary`, `muted`, `accent`, `card`, `popover`, `border`, `input`, `ring`, `destructive`, `destructive-subtle`, `sidebar-*`, `chart-1..5`.

### Color rules

- Text color: use `ink-*` (for example `ink-foreground`, `ink-muted-foreground`, `ink-brand`, `ink-destructive/80`). Never use `text-*` for color: `text-*` is only for font size and alignment. In Figma these are the `ink/...` variables.
- Backgrounds: use `surface-*` (for example `surface-primary`, `surface-card`, `surface-sage-600`). It is equivalent to `bg-*`; prefer it for new code.
- Sage text and links: use `ink-brand`. Do **not** use `ink-primary`; it fails AA on some surfaces.
- Borders: `border-border` by default, `border-subdued` for quiet dividers, `border-strong` for emphasis.
- Destructive: `destructive` for text and icons, `destructive-subtle` for the tinted background behind it.
- Status colors: salem for success, amber for warning. Pair fills with the text colors noted in `globals.css`.

### Typography

- Use the text-style utilities, one per Figma text style: `heading-lora-{base..7xl}`, `heading-geist-{base..7xl}`, `body-{sm,base,lg}`, `label-{sm,base}`, `eyebrow-{sm,md,lg,xl}`, `caption`, `code`.
- Add `font-medium`, `font-semibold`, `font-bold` or `italic` for weight and italic variants. Example: Figma "Heading/Lora/2xl/SemiBold Italic" is `heading-lora-2xl font-semibold italic`.
- `h1` to `h3` default to Lora. A component title that renders as a heading element (Dialog, Sheet, Drawer) must set `heading-geist-*` so it stays sans. Never use `heading-lora-*` or `font-heading` inside a component. Do not set font families by hand.
- Size scale is `text-2xs` through `text-7xl`. Line heights: `leading-tight` (1.2), `leading-normal` (1.5), `leading-relaxed` (1.75). Tracking: `tracking-{normal,wide,wider,widest}`.

### Radius, elevation, layout

- Radius derives from one variable, `--radius` (0.5rem). Use `rounded-{sm..4xl}`; never hardcode pixel radii.
- Elevation is a six-step scale: `shadow-elevation-{0..5}`. Tailwind's `shadow-sm` to `shadow-2xl` are remapped onto it. Dark mode strengthens shadows automatically.
- Container widths: `max-w-container-{xs,sm,md,prose,content,lg,xl,2xl}`.

## Components

- Every component lives in `src/components/ui/<name>.tsx` and has a docs page and demos in `src/demos/<name>/`.
- Components declare an atomic level (atom, molecule, organism) in `src/lib/docs.ts`.
- **Use the existing component.** Do not rebuild a button, input, dialog, etc. with raw elements. If something is missing, stop and ask (hard rule 4).
- Variants use `cva`. Props follow the Figma component properties one to one, and each component documents the mapping in a header comment.
- Components set `data-slot` (and data attributes for their variants). Keep them when editing.

### Button (reference example)

- `hierarchy`: `primary` (default), `outline`, `secondary`, `ghost`, `destructive`.
- `size`: `xs`, `sm`, `md` (default), `lg`.
- `variant`: `default` or `icon-only`. Icon-only buttons need an accessible label (`aria-label`).
- Icons: place the icon before or after the label as a direct child; spacing is handled by the component.
- One `primary` button per view. Use `destructive` only for destructive actions.
- `asChild` renders the Button styles on another element, such as a link.

## Do and don't

- **Do** use semantic tokens and `surface-*` / `ink-*` / `border-*` classes.
- **Do** check both light and dark mode after any visual change.
- **Do** keep Figma and code names in sync (code leads); update the docs token-mapping demo when a token changes.
- **Don't** use primitives (`sage-600`, `neutral-300`) inside components when a semantic token exists.
- **Don't** use Tailwind's default palette names that Shizen overrides (`red`, `amber`, `blue`, `purple`, `neutral` are replaced by Shizen ramps).
- **Don't** use `ink-primary` for text on neutral surfaces. Use `ink-brand`.
- **Don't** add arbitrary values (`text-[13px]`, `rounded-[7px]`, `shadow-[...]`) when a token exists.
- **Don't** edit `src/components/ui` for one-off needs; compose or extend with `className`.

## Workflow

- Add or change a token: edit `src/app/globals.css` (both `:root` and `.dark`), then update the Colors, Typography or Elevation docs page.
- Add a component: create it in `src/components/ui`, add demos in `src/demos/<slug>/`, register it in `src/lib/docs.ts` with its atomic level.
- Run `npm run lint` and `npm run build` before committing. Commit messages use conventional commits (`feat:`, `fix:`, `docs:`; `feat!:` for breaking changes).

## Open questions

Fill these in as the system matures:

- Spacing scale (currently Tailwind defaults).
- Motion and animation guidelines.
- Layout patterns and responsive breakpoints.
- Content and voice guidelines.
- Iconography rules (currently `lucide-react`).
