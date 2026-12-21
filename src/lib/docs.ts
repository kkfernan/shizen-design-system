export type DocExample = {
  /** Demo file name in src/demos/<slug>/<name>.tsx */
  name: string
  title: string
  description?: string
}

export type DocPage = {
  slug: string
  title: string
  description: string
  section: "foundations" | "components"
  /** Source file name in src/components/ui (defaults to slug). */
  file?: string
  /** The first example is the hero preview; the rest are listed under Examples. */
  examples: DocExample[]
}

export type AtomicLevel = "atom" | "molecule" | "organism"

/** Every component declares its atomic design level. */
export type ComponentDocPage = DocPage & { level: AtomicLevel }

const main = (title = "Default"): DocExample => ({ name: "default", title })

export const foundations: DocPage[] = [
  {
    slug: "colors",
    title: "Colors",
    description:
      "Semantic color tokens for surfaces, text, borders and charts, built on color primitives. Every token has a light and dark value. Use surface-* for backgrounds, for example surface-primary.",
    section: "foundations",
    examples: [
      main("Tokens"),
      {
        name: "primitives",
        title: "Primitives",
        description:
          "Raw color ramps from 100 (lightest) to 1200 (darkest). Use them as surface-sage-600 (backgrounds) or ink-neutral-700 (text) only when no semantic token fits; components should use the semantic tokens.",
      },
      {
        name: "mapping",
        title: "Token mapping",
        description:
          "Every semantic token points at a primitive. The class is what you write in code; the Figma column is the variable name in Figma. Text and background pairs meet WCAG AA (4.5:1) in light and dark mode.",
      },
      {
        name: "text",
        title: "Text",
        description:
          "Use ink-brand for sage text and links. It meets WCAG AA (4.5:1) on every surface in light and dark mode; ink-primary does not.",
      },
    ],
  },
  {
    slug: "radius",
    title: "Radius",
    description: "Corner radius scale derived from a single --radius variable.",
    section: "foundations",
    examples: [main("Scale")],
  },
  {
    slug: "typography",
    title: "Typography",
    description:
      "Every type token in Shizen: Lora for headings, Geist for body and UI, Geist Mono for code. Each text style is one class that matches a Figma text style.",
    section: "foundations",
    examples: [
      main("Typefaces"),
      {
        name: "headings",
        title: "Headings (Lora)",
        description: "The default heading face. Sizes show font size / line height in px.",
      },
      {
        name: "weights",
        title: "Weights and italics",
        description: "Add a weight and italic to any heading or body class: heading-lora-2xl font-semibold italic.",
      },
      {
        name: "headings-geist",
        title: "Headings (Geist)",
        description: "A sans alternative for headings. Light at display sizes, Regular below.",
      },
      { name: "body", title: "Body", description: "Running text. Each size comes in Regular, Medium, SemiBold and Bold." },
      {
        name: "label-eyebrow",
        title: "Label, eyebrow, caption and code",
        description: "Small UI text. Eyebrows are uppercase with wider letter spacing at smaller sizes.",
      },
      {
        name: "scale",
        title: "Scale tokens",
        description: "The Figma Typography variables and the matching code classes the text styles are built from.",
      },
    ],
  },
  {
    slug: "elevation",
    title: "Elevation",
    description:
      "Six shadow levels, from flat to highest. Each is a contact shadow plus a softer ambient shadow, and dark mode uses stronger shadows so depth still reads.",
    section: "foundations",
    examples: [
      main("Scale"),
      {
        name: "values",
        title: "Values",
        description:
          "Retune the whole scale with --shadow-color and --shadow-strength. Figma has matching Elevation variables and Elevation/0 to 5 effect styles.",
      },
      {
        name: "usage",
        title: "In components",
        description: "Use shadow-elevation-N, or Tailwind's size names, which map onto the same scale.",
      },
    ],
  },
]

export const components: ComponentDocPage[] = [
  {
    slug: "accordion",
    level: "molecule",
    title: "Accordion",
    description:
      "A vertically stacked set of interactive headings that each reveal a section of content.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "alert",
    level: "molecule",
    title: "Alert",
    description: "Displays a callout for user attention.",
    section: "components",
    examples: [main(), { name: "destructive", title: "Destructive" }],
  },
  {
    slug: "alert-dialog",
    level: "organism",
    title: "Alert Dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "aspect-ratio",
    level: "atom",
    title: "Aspect Ratio",
    description: "Displays content within a desired ratio.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "attachment",
    level: "molecule",
    title: "Attachment",
    description: "Displays a file attached to a message or form.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "avatar",
    level: "atom",
    title: "Avatar",
    description: "An image element with a fallback for representing the user.",
    section: "components",
    examples: [main(), { name: "sizes", title: "Sizes" }],
  },
  {
    slug: "badge",
    level: "atom",
    title: "Badge",
    description: "Displays a badge or a component that looks like a badge.",
    section: "components",
    examples: [
      main(),
      { name: "variants", title: "Styles" },
      { name: "colors", title: "Colors", description: "color takes the six styles (default, secondary, destructive, outline, ghost, link) or any primitive color. Primitive colors are tinted by default; pass appearance=\"outline\" for a bordered version." },
      { name: "removable", title: "Removable", description: "Pass onRemove to show a × button at the end. Combobox chips use the same button." },
      { name: "with-icon", title: "With icon", description: "Put an icon before or after the text. Icons render at 12px." },
    ],
  },
  {
    slug: "branded-nav-item",
    level: "atom",
    title: "Branded Nav Item",
    description: "A navigation link with a sage dot that marks the current page.",
    section: "components",
    examples: [
      main(),
      {
        name: "states",
        title: "States",
        description: "Idle uses muted text; hover and selected use ink-brand. Only selected shows the dot.",
      },
      {
        name: "next-link",
        title: "With Next.js Link",
        description: "Use asChild to render a Next.js <Link> with the same styles.",
      },
    ],
  },
  {
    slug: "breadcrumb",
    level: "molecule",
    title: "Breadcrumb",
    description: "Displays the path to the current resource using a hierarchy of links.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "bubble",
    level: "molecule",
    title: "Bubble",
    description: "A chat bubble for displaying a single message.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "button",
    level: "atom",
    title: "Button",
    description: "Displays a button or a component that looks like a button.",
    section: "components",
    examples: [
      main(),
      {
        name: "hierarchy",
        title: "Hierarchy",
        description: "Primary, outline, secondary, ghost and destructive. Use one primary button per view.",
      },
      { name: "sizes", title: "Sizes", description: "xs, sm, md (default) and lg." },
      {
        name: "icon-only",
        title: "Icon only",
        description: 'Use variant="icon-only" for a square button with just an icon. Add an aria-label.',
      },
      { name: "with-icon", title: "With icon", description: "Put an icon before or after the label." },
      { name: "disabled", title: "Disabled" },
    ],
  },
  {
    slug: "button-group",
    level: "molecule",
    title: "Button Group",
    description: "Groups related buttons together with consistent styling.",
    section: "components",
    examples: [main(), { name: "vertical", title: "Vertical" }],
  },
  {
    slug: "calendar",
    level: "organism",
    title: "Calendar",
    description: "A date field component that allows users to enter and edit a date.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "card",
    level: "molecule",
    title: "Card",
    description: "Displays a card with header, content, and footer.",
    section: "components",
    examples: [
      main(),
      {
        name: "interactive",
        title: "Interactive",
        description:
          "Set interactive and render the card as a link with asChild to make the whole card clickable, with hover and focus states. Do not put buttons or links inside it.",
      },
    ],
  },
  {
    slug: "carousel",
    level: "organism",
    title: "Carousel",
    description: "A carousel with motion and swipe built using Embla.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "chart",
    level: "organism",
    title: "Chart",
    description: "Beautiful charts built using Recharts, themed with your chart tokens.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "checkbox",
    level: "atom",
    title: "Checkbox",
    description: "A control that allows the user to toggle between checked and not checked.",
    section: "components",
    examples: [
      main(),
      { name: "disabled", title: "Disabled" },
      {
        name: "indeterminate",
        title: "Indeterminate",
        description: "Pass checked=\"indeterminate\" for a parent checkbox when only some of its children are selected.",
      },
      {
        name: "with-hint-and-error",
        title: "Label, hint and error",
        description:
          "Pass label, hint and error to get the full field. error replaces the hint and also sets aria-invalid and the invalid styling.",
      },
      {
        name: "card",
        title: "Card",
        description:
          "Set variant=\"card\" to wrap the checkbox in a card where a click anywhere toggles it. Give it a label; the card uses the label as its click target. Pass icon to show an icon on the right, framed in a transparent Icon Bubble.",
      },
    ],
  },
  {
    slug: "collapsible",
    level: "molecule",
    title: "Collapsible",
    description: "An interactive component which expands and collapses a panel.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "combobox",
    level: "molecule",
    title: "Combobox",
    description: "Autocomplete input and command palette with a list of suggestions.",
    section: "components",
    examples: [
      main(),
      {
        name: "multiple",
        title: "Multiple",
        description:
          "Pass multiple to Combobox and use ComboboxChips to pick several values. Each pick shows as a removable chip, which is a secondary Badge.",
      },
      {
        name: "with-hint-and-error",
        title: "Label, hint and error",
        description:
          "ComboboxInput and ComboboxChips take label, hint and error. error replaces the hint and also sets aria-invalid and the invalid styling.",
      },
    ],
  },
  {
    slug: "command",
    level: "organism",
    title: "Command",
    description: "Fast, composable, unstyled command menu.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "context-menu",
    level: "molecule",
    title: "Context Menu",
    description: "Displays a menu of actions triggered by a right click.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "dialog",
    level: "organism",
    title: "Dialog",
    description: "A window overlaid on the primary window, rendering the content underneath inert.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "drawer",
    level: "organism",
    title: "Drawer",
    description: "A drawer component built on Vaul.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "dropdown-menu",
    level: "molecule",
    title: "Dropdown Menu",
    description: "Displays a menu of actions or functions triggered by a button.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "empty",
    level: "molecule",
    title: "Empty",
    description: "Use the Empty component to display an empty state.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "field",
    level: "molecule",
    title: "Field",
    description: "Combine labels, controls, and help text to compose accessible form fields.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "hover-card",
    level: "molecule",
    title: "Hover Card",
    description: "For sighted users to preview content available behind a link.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "icon-bubble",
    level: "atom",
    title: "Icon Bubble",
    description: "A tinted container that frames an icon, in square or circle shapes.",
    section: "components",
    examples: [
      main(),
      { name: "sizes", title: "Sizes", description: "Four sizes: lg, md, sm and xs." },
      { name: "circle", title: "Circle", description: 'Use shape="circle" for a fully rounded bubble.' },
      { name: "transparent", title: "Transparent", description: 'Use background="transparent" to drop the fill and keep the icon sizing.' },
    ],
  },
  {
    slug: "input",
    level: "atom",
    title: "Input",
    description: "Displays a form input field or a component that looks like an input field.",
    section: "components",
    examples: [
      main(),
      { name: "with-label", title: "With Label" },
      {
        name: "with-hint-and-error",
        title: "Label, hint and error",
        description:
          "Pass label, hint and error to get the full field. error replaces the hint and also sets aria-invalid and the invalid styling.",
      },
      {
        name: "with-icons",
        title: "With icons",
        description:
          "leftIcon and rightIcon take an icon or short text. They are built on Input Group, so they match its spacing and focus ring.",
      },
      {
        name: "formats",
        title: "Formats",
        description:
          'format groups the value as you type: "phone", "card", "expiry", "cvc" or "currency". It also sets the right keyboard and autocomplete, and a default left icon (pass leftIcon={null} to remove it). onChange gives you the formatted text.',
      },
      { name: "disabled", title: "Disabled" },
    ],
  },
  {
    slug: "input-group",
    level: "molecule",
    title: "Input Group",
    description: "Add icons, text or buttons to inputs.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "input-otp",
    level: "molecule",
    title: "Input OTP",
    description: "Accessible one-time password component with copy paste functionality.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "item",
    level: "molecule",
    title: "Item",
    description: "A versatile component for displaying content with media, title, description and actions.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "kbd",
    level: "atom",
    title: "Kbd",
    description: "Displays a keyboard key or shortcut.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "label",
    level: "atom",
    title: "Label",
    description: "Renders an accessible label associated with controls.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "left-navigation",
    level: "organism",
    title: "Left Navigation",
    description: "Full-height side navigation with a header, a list of links and footer actions.",
    section: "components",
    examples: [
      main("Level 1"),
      {
        name: "level-2",
        title: "Level 2",
        description: "For pages one level down: a breadcrumb in the header and the page headings as links.",
      },
    ],
  },
  {
    slug: "menubar",
    level: "organism",
    title: "Menubar",
    description: "A visually persistent menu common in desktop applications.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "message",
    level: "molecule",
    title: "Message",
    description: "Composes an avatar, header and bubble into a chat message.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "native-select",
    level: "atom",
    title: "Native Select",
    description: "A styled native HTML select element.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "navigation-menu",
    level: "organism",
    title: "Navigation Menu",
    description: "A collection of links for navigating websites.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "pagination",
    level: "molecule",
    title: "Pagination",
    description: "Pagination with page navigation, next and previous links.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "popover",
    level: "molecule",
    title: "Popover",
    description: "Displays rich content in a portal, triggered by a button.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "progress",
    level: "atom",
    title: "Progress",
    description: "Displays an indicator showing the completion progress of a task.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "radio-group",
    level: "molecule",
    title: "Radio Group",
    description: "A set of checkable buttons where no more than one can be checked at a time.",
    section: "components",
    examples: [
      main(),
      { name: "disabled", title: "Disabled" },
      {
        name: "card",
        title: "Card",
        description:
          'Use variant="card" to turn each item into a clickable card. Pass icon for a bare icon on the right, framed in a transparent Icon Bubble. A label is required.',
      },
      {
        name: "with-hint-and-error",
        title: "Label, hint and error",
        description:
          "Each item takes label, hint and error. error replaces the hint and also sets aria-invalid and the invalid styling.",
      },
    ],
  },
  {
    slug: "resizable",
    level: "organism",
    title: "Resizable",
    description: "Accessible resizable panel groups and layouts with keyboard support.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "scroll-area",
    level: "atom",
    title: "Scroll Area",
    description: "Augments native scroll functionality for custom, cross-browser styling.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "select",
    level: "molecule",
    title: "Select",
    description: "Displays a list of options for the user to pick from, triggered by a button.",
    section: "components",
    examples: [
      main(),
      {
        name: "with-hint-and-error",
        title: "Label, hint and error",
        description:
          "Pass label, hint and error to SelectTrigger to get the full field. error replaces the hint and also sets aria-invalid and the invalid styling.",
      },
    ],
  },
  {
    slug: "separator",
    level: "atom",
    title: "Separator",
    description: "Visually or semantically separates content.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "sheet",
    level: "organism",
    title: "Sheet",
    description: "Extends the Dialog component to display content that complements the main screen.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "sidebar",
    level: "organism",
    title: "Sidebar",
    description: "A composable, themeable and customizable sidebar component.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "skeleton",
    level: "atom",
    title: "Skeleton",
    description: "Use to show a placeholder while content is loading.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "slider",
    level: "atom",
    title: "Slider",
    description: "An input where the user selects a value from within a given range.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "sonner",
    level: "molecule",
    title: "Sonner",
    description: "An opinionated toast component.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "spinner",
    level: "atom",
    title: "Spinner",
    description: "An indicator that can be used to show a loading state.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "switch",
    level: "atom",
    title: "Switch",
    description: "A control that allows the user to toggle between checked and not checked.",
    section: "components",
    examples: [
      main(),
      { name: "sizes", title: "Sizes", description: 'Use size="sm" for a smaller switch.' },
      { name: "disabled", title: "Disabled" },
      {
        name: "with-hint-and-error",
        title: "Label, hint and error",
        description:
          "Pass label, hint and error to get the full field. error replaces the hint and also sets aria-invalid and the invalid styling.",
      },
    ],
  },
  {
    slug: "table",
    level: "organism",
    title: "Table",
    description: "A responsive table component.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "tabs",
    level: "molecule",
    title: "Tabs",
    description: "A set of layered sections of content, displayed one at a time.",
    section: "components",
    examples: [
      main(),
      {
        name: "line",
        title: "Line",
        description: "Pass variant=\"line\" to TabsList for an underline instead of a pill.",
      },
    ],
  },
  {
    slug: "textarea",
    level: "atom",
    title: "Textarea",
    description: "Displays a form textarea or a component that looks like a textarea.",
    section: "components",
    examples: [
      main(),
      {
        name: "with-hint-and-error",
        title: "Label, hint and error",
        description:
          "Pass label, hint and error to get the full field. error replaces the hint and also sets aria-invalid and the invalid styling.",
      },
    ],
  },
  {
    slug: "toggle",
    level: "atom",
    title: "Toggle",
    description: "A two-state button that can be either on or off.",
    section: "components",
    examples: [main(), { name: "outline", title: "Outline" }],
  },
  {
    slug: "toggle-group",
    level: "molecule",
    title: "Toggle Group",
    description: "A set of two-state buttons that can be toggled on or off.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "tooltip",
    level: "molecule",
    title: "Tooltip",
    description:
      "A popup that displays information related to an element when it receives focus or is hovered.",
    section: "components",
    examples: [main()],
  },
]

export function docHref(page: DocPage) {
  return page.section === "components"
    ? `/docs/components/${page.slug}`
    : `/docs/${page.slug}`
}

export const gettingStarted = [{ title: "Introduction", href: "/docs" }]

/** Atomic design levels, smallest first. This order drives the sidebar, index and pager. */
export const atomicLevels: { level: AtomicLevel; title: string; description: string }[] = [
  {
    level: "atom",
    title: "Atoms",
    description: "The smallest building blocks: single controls and elements that do one job.",
  },
  {
    level: "molecule",
    title: "Molecules",
    description: "Small groups of atoms that work together as one unit.",
  },
  {
    level: "organism",
    title: "Organisms",
    description: "Larger, self-contained sections of an interface built from atoms and molecules.",
  },
]

export const componentGroups = atomicLevels.map((group) => ({
  ...group,
  pages: components.filter((p) => p.level === group.level),
}))

/** Every page in sidebar order, used for prev/next and search. */
export const allPages: { title: string; href: string; group: string }[] = [
  ...gettingStarted.map((p) => ({ ...p, group: "Getting Started" })),
  ...foundations.map((p) => ({ title: p.title, href: docHref(p), group: "Foundations" })),
  { title: "Components", href: "/docs/components", group: "Components" },
  ...componentGroups.flatMap((group) =>
    group.pages.map((p) => ({ title: p.title, href: docHref(p), group: group.title }))
  ),
]

export function getNeighbours(href: string) {
  const i = allPages.findIndex((p) => p.href === href)
  return { prev: allPages[i - 1], next: allPages[i + 1] }
}

export function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
}
