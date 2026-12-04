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

const main = (title = "Default"): DocExample => ({ name: "default", title })

export const foundations: DocPage[] = [
  {
    slug: "colors",
    title: "Colors",
    description:
      "Semantic color tokens for surfaces, text, borders and charts. Every token has a light and dark value.",
    section: "foundations",
    examples: [
      main("Tokens"),
      {
        name: "text",
        title: "Text",
        description:
          "Use text-brand for sage text and links. It meets WCAG AA (4.5:1) on every surface in light and dark mode; text-primary does not.",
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
    description: "Lora for headings, Geist Sans for body copy and Geist Mono for code.",
    section: "foundations",
    examples: [main("Typefaces"), { name: "headings", title: "Headings" }],
  },
]

export const components: DocPage[] = [
  {
    slug: "accordion",
    title: "Accordion",
    description:
      "A vertically stacked set of interactive headings that each reveal a section of content.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "alert",
    title: "Alert",
    description: "Displays a callout for user attention.",
    section: "components",
    examples: [main(), { name: "destructive", title: "Destructive" }],
  },
  {
    slug: "alert-dialog",
    title: "Alert Dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "aspect-ratio",
    title: "Aspect Ratio",
    description: "Displays content within a desired ratio.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "attachment",
    title: "Attachment",
    description: "Displays a file attached to a message or form.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "avatar",
    title: "Avatar",
    description: "An image element with a fallback for representing the user.",
    section: "components",
    examples: [main(), { name: "sizes", title: "Sizes" }],
  },
  {
    slug: "badge",
    title: "Badge",
    description: "Displays a badge or a component that looks like a badge.",
    section: "components",
    examples: [main(), { name: "variants", title: "Variants" }],
  },
  {
    slug: "branded-nav-item",
    title: "Branded Nav Item",
    description: "A navigation link with a sage dot that marks the current page.",
    section: "components",
    examples: [
      main(),
      {
        name: "states",
        title: "States",
        description: "Idle uses muted text; hover and selected use text-brand. Only selected shows the dot.",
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
    title: "Breadcrumb",
    description: "Displays the path to the current resource using a hierarchy of links.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "bubble",
    title: "Bubble",
    description: "A chat bubble for displaying a single message.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "button",
    title: "Button",
    description: "Displays a button or a component that looks like a button.",
    section: "components",
    examples: [
      main(),
      { name: "variants", title: "Variants" },
      { name: "sizes", title: "Sizes" },
      { name: "icon", title: "Icon" },
      { name: "with-icon", title: "With Icon" },
      { name: "disabled", title: "Disabled" },
    ],
  },
  {
    slug: "button-group",
    title: "Button Group",
    description: "Groups related buttons together with consistent styling.",
    section: "components",
    examples: [main(), { name: "vertical", title: "Vertical" }],
  },
  {
    slug: "calendar",
    title: "Calendar",
    description: "A date field component that allows users to enter and edit a date.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "card",
    title: "Card",
    description: "Displays a card with header, content, and footer.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "carousel",
    title: "Carousel",
    description: "A carousel with motion and swipe built using Embla.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "chart",
    title: "Chart",
    description: "Beautiful charts built using Recharts, themed with your chart tokens.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    description: "A control that allows the user to toggle between checked and not checked.",
    section: "components",
    examples: [main(), { name: "disabled", title: "Disabled" }],
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    description: "An interactive component which expands and collapses a panel.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "combobox",
    title: "Combobox",
    description: "Autocomplete input and command palette with a list of suggestions.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "command",
    title: "Command",
    description: "Fast, composable, unstyled command menu.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "context-menu",
    title: "Context Menu",
    description: "Displays a menu of actions triggered by a right click.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "dialog",
    title: "Dialog",
    description: "A window overlaid on the primary window, rendering the content underneath inert.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "drawer",
    title: "Drawer",
    description: "A drawer component built on Vaul.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    description: "Displays a menu of actions or functions triggered by a button.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "empty",
    title: "Empty",
    description: "Use the Empty component to display an empty state.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "field",
    title: "Field",
    description: "Combine labels, controls, and help text to compose accessible form fields.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "hover-card",
    title: "Hover Card",
    description: "For sighted users to preview content available behind a link.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "icon-bubble",
    title: "Icon Bubble",
    description: "A tinted container that frames an icon, in square or circle shapes.",
    section: "components",
    examples: [
      main(),
      { name: "sizes", title: "Sizes", description: "Four sizes: lg, md, sm and xs." },
      { name: "circle", title: "Circle", description: 'Use shape="circle" for a fully rounded bubble.' },
    ],
  },
  {
    slug: "input",
    title: "Input",
    description: "Displays a form input field or a component that looks like an input field.",
    section: "components",
    examples: [
      main(),
      { name: "with-label", title: "With Label" },
      { name: "disabled", title: "Disabled" },
    ],
  },
  {
    slug: "input-group",
    title: "Input Group",
    description: "Add icons, text or buttons to inputs.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "input-otp",
    title: "Input OTP",
    description: "Accessible one-time password component with copy paste functionality.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "item",
    title: "Item",
    description: "A versatile component for displaying content with media, title, description and actions.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "kbd",
    title: "Kbd",
    description: "Displays a keyboard key or shortcut.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "label",
    title: "Label",
    description: "Renders an accessible label associated with controls.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "left-navigation",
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
    title: "Menubar",
    description: "A visually persistent menu common in desktop applications.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "message",
    title: "Message",
    description: "Composes an avatar, header and bubble into a chat message.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "native-select",
    title: "Native Select",
    description: "A styled native HTML select element.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "navigation-menu",
    title: "Navigation Menu",
    description: "A collection of links for navigating websites.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "pagination",
    title: "Pagination",
    description: "Pagination with page navigation, next and previous links.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "popover",
    title: "Popover",
    description: "Displays rich content in a portal, triggered by a button.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "progress",
    title: "Progress",
    description: "Displays an indicator showing the completion progress of a task.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    description: "A set of checkable buttons where no more than one can be checked at a time.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "resizable",
    title: "Resizable",
    description: "Accessible resizable panel groups and layouts with keyboard support.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "scroll-area",
    title: "Scroll Area",
    description: "Augments native scroll functionality for custom, cross-browser styling.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "select",
    title: "Select",
    description: "Displays a list of options for the user to pick from, triggered by a button.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "separator",
    title: "Separator",
    description: "Visually or semantically separates content.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "sheet",
    title: "Sheet",
    description: "Extends the Dialog component to display content that complements the main screen.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "sidebar",
    title: "Sidebar",
    description: "A composable, themeable and customizable sidebar component.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    description: "Use to show a placeholder while content is loading.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "slider",
    title: "Slider",
    description: "An input where the user selects a value from within a given range.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "sonner",
    title: "Sonner",
    description: "An opinionated toast component.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "spinner",
    title: "Spinner",
    description: "An indicator that can be used to show a loading state.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "switch",
    title: "Switch",
    description: "A control that allows the user to toggle between checked and not checked.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "table",
    title: "Table",
    description: "A responsive table component.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "tabs",
    title: "Tabs",
    description: "A set of layered sections of content, displayed one at a time.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "textarea",
    title: "Textarea",
    description: "Displays a form textarea or a component that looks like a textarea.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "toggle",
    title: "Toggle",
    description: "A two-state button that can be either on or off.",
    section: "components",
    examples: [main(), { name: "outline", title: "Outline" }],
  },
  {
    slug: "toggle-group",
    title: "Toggle Group",
    description: "A set of two-state buttons that can be toggled on or off.",
    section: "components",
    examples: [main()],
  },
  {
    slug: "tooltip",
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

/** Every page in sidebar order, used for prev/next and search. */
export const allPages: { title: string; href: string; group: string }[] = [
  ...gettingStarted.map((p) => ({ ...p, group: "Getting Started" })),
  ...foundations.map((p) => ({ title: p.title, href: docHref(p), group: "Foundations" })),
  { title: "Components", href: "/docs/components", group: "Components" },
  ...components.map((p) => ({ title: p.title, href: docHref(p), group: "Components" })),
]

export function getNeighbours(href: string) {
  const i = allPages.findIndex((p) => p.href === href)
  return { prev: allPages[i - 1], next: allPages[i + 1] }
}

export function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
}
