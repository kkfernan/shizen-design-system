// Class names are written out in full so Tailwind can find and generate them.
const ramps = [
  {
    name: "Neutral",
    note: "Warm gray for surfaces, borders and text.",
    steps: [
      { step: 100, className: "surface-neutral-100" },
      { step: 200, className: "surface-neutral-200" },
      { step: 300, className: "surface-neutral-300" },
      { step: 400, className: "surface-neutral-400" },
      { step: 500, className: "surface-neutral-500" },
      { step: 600, className: "surface-neutral-600" },
      { step: 700, className: "surface-neutral-700" },
      { step: 800, className: "surface-neutral-800" },
      { step: 900, className: "surface-neutral-900" },
      { step: 1000, className: "surface-neutral-1000" },
      { step: 1100, className: "surface-neutral-1100" },
      { step: 1200, className: "surface-neutral-1200" },
    ],
  },
  {
    name: "Sage",
    note: "The brand color.",
    steps: [
      { step: 100, className: "surface-sage-100" },
      { step: 200, className: "surface-sage-200" },
      { step: 300, className: "surface-sage-300" },
      { step: 400, className: "surface-sage-400" },
      { step: 500, className: "surface-sage-500" },
      { step: 600, className: "surface-sage-600" },
      { step: 700, className: "surface-sage-700" },
      { step: 800, className: "surface-sage-800" },
      { step: 900, className: "surface-sage-900" },
      { step: 1000, className: "surface-sage-1000" },
      { step: 1100, className: "surface-sage-1100" },
      { step: 1200, className: "surface-sage-1200" },
    ],
  },
  {
    name: "Red",
    note: "Destructive actions and errors.",
    steps: [
      { step: 100, className: "surface-red-100" },
      { step: 200, className: "surface-red-200" },
      { step: 300, className: "surface-red-300" },
      { step: 400, className: "surface-red-400" },
      { step: 500, className: "surface-red-500" },
      { step: 600, className: "surface-red-600" },
      { step: 700, className: "surface-red-700" },
      { step: 800, className: "surface-red-800" },
      { step: 900, className: "surface-red-900" },
      { step: 1000, className: "surface-red-1000" },
      { step: 1100, className: "surface-red-1100" },
      { step: 1200, className: "surface-red-1200" },
    ],
  },
  {
    name: "Salem",
    note: "Success and confirmation. Fill with white text: 600. Text on light surfaces: 700. Text on dark surfaces: 400 or 500.",
    steps: [
      { step: 100, className: "surface-salem-100" },
      { step: 200, className: "surface-salem-200" },
      { step: 300, className: "surface-salem-300" },
      { step: 400, className: "surface-salem-400" },
      { step: 500, className: "surface-salem-500" },
      { step: 600, className: "surface-salem-600" },
      { step: 700, className: "surface-salem-700" },
      { step: 800, className: "surface-salem-800" },
      { step: 900, className: "surface-salem-900" },
      { step: 1000, className: "surface-salem-1000" },
      { step: 1100, className: "surface-salem-1100" },
      { step: 1200, className: "surface-salem-1200" },
    ],
  },
  {
    name: "Amber",
    note: "Warning. Fill with dark text: 500. Text on light surfaces: 800. Text on dark surfaces: 300 or 400.",
    steps: [
      { step: 100, className: "surface-amber-100" },
      { step: 200, className: "surface-amber-200" },
      { step: 300, className: "surface-amber-300" },
      { step: 400, className: "surface-amber-400" },
      { step: 500, className: "surface-amber-500" },
      { step: 600, className: "surface-amber-600" },
      { step: 700, className: "surface-amber-700" },
      { step: 800, className: "surface-amber-800" },
      { step: 900, className: "surface-amber-900" },
      { step: 1000, className: "surface-amber-1000" },
      { step: 1100, className: "surface-amber-1100" },
      { step: 1200, className: "surface-amber-1200" },
    ],
  },
  {
    name: "Blue",
    note: "Reserved for future use.",
    steps: [
      { step: 100, className: "surface-blue-100" },
      { step: 200, className: "surface-blue-200" },
      { step: 300, className: "surface-blue-300" },
      { step: 400, className: "surface-blue-400" },
      { step: 500, className: "surface-blue-500" },
      { step: 600, className: "surface-blue-600" },
      { step: 700, className: "surface-blue-700" },
      { step: 800, className: "surface-blue-800" },
      { step: 900, className: "surface-blue-900" },
      { step: 1000, className: "surface-blue-1000" },
      { step: 1100, className: "surface-blue-1100" },
      { step: 1200, className: "surface-blue-1200" },
    ],
  },
  {
    name: "Purple",
    note: "Reserved for future use.",
    steps: [
      { step: 100, className: "surface-purple-100" },
      { step: 200, className: "surface-purple-200" },
      { step: 300, className: "surface-purple-300" },
      { step: 400, className: "surface-purple-400" },
      { step: 500, className: "surface-purple-500" },
      { step: 600, className: "surface-purple-600" },
      { step: 700, className: "surface-purple-700" },
      { step: 800, className: "surface-purple-800" },
      { step: 900, className: "surface-purple-900" },
      { step: 1000, className: "surface-purple-1000" },
      { step: 1100, className: "surface-purple-1100" },
      { step: 1200, className: "surface-purple-1200" },
    ],
  },
  {
    name: "Orange",
    note: "Accent and highlights. Fill with white text: 600. Text on light surfaces: 600. Text on dark surfaces: 400 or 500.",
    steps: [
      { step: 100, className: "surface-orange-100" },
      { step: 200, className: "surface-orange-200" },
      { step: 300, className: "surface-orange-300" },
      { step: 400, className: "surface-orange-400" },
      { step: 500, className: "surface-orange-500" },
      { step: 600, className: "surface-orange-600" },
      { step: 700, className: "surface-orange-700" },
      { step: 800, className: "surface-orange-800" },
      { step: 900, className: "surface-orange-900" },
      { step: 1000, className: "surface-orange-1000" },
      { step: 1100, className: "surface-orange-1100" },
      { step: 1200, className: "surface-orange-1200" },
    ],
  },
  {
    name: "Yellow",
    note: "Attention and highlights. Fill with dark text: 500. Text on light surfaces: 800. Text on dark surfaces: 400 or 500.",
    steps: [
      { step: 100, className: "surface-yellow-100" },
      { step: 200, className: "surface-yellow-200" },
      { step: 300, className: "surface-yellow-300" },
      { step: 400, className: "surface-yellow-400" },
      { step: 500, className: "surface-yellow-500" },
      { step: 600, className: "surface-yellow-600" },
      { step: 700, className: "surface-yellow-700" },
      { step: 800, className: "surface-yellow-800" },
      { step: 900, className: "surface-yellow-900" },
      { step: 1000, className: "surface-yellow-1000" },
      { step: 1100, className: "surface-yellow-1100" },
      { step: 1200, className: "surface-yellow-1200" },
    ],
  },
  {
    name: "Teal",
    note: "Informational accent. Fill with white text: 600. Text on light surfaces: 600. Text on dark surfaces: 400 or 500.",
    steps: [
      { step: 100, className: "surface-teal-100" },
      { step: 200, className: "surface-teal-200" },
      { step: 300, className: "surface-teal-300" },
      { step: 400, className: "surface-teal-400" },
      { step: 500, className: "surface-teal-500" },
      { step: 600, className: "surface-teal-600" },
      { step: 700, className: "surface-teal-700" },
      { step: 800, className: "surface-teal-800" },
      { step: 900, className: "surface-teal-900" },
      { step: 1000, className: "surface-teal-1000" },
      { step: 1100, className: "surface-teal-1100" },
      { step: 1200, className: "surface-teal-1200" },
    ],
  },
  {
    name: "Sakura",
    note: "Cherry blossom accent. Fill with white text: 600. Fill with dark text: 400 or 500. Text on light surfaces: 600. Text on dark surfaces: 400 or 500.",
    steps: [
      { step: 100, className: "surface-sakura-100" },
      { step: 200, className: "surface-sakura-200" },
      { step: 300, className: "surface-sakura-300" },
      { step: 400, className: "surface-sakura-400" },
      { step: 500, className: "surface-sakura-500" },
      { step: 600, className: "surface-sakura-600" },
      { step: 700, className: "surface-sakura-700" },
      { step: 800, className: "surface-sakura-800" },
      { step: 900, className: "surface-sakura-900" },
      { step: 1000, className: "surface-sakura-1000" },
      { step: 1100, className: "surface-sakura-1100" },
      { step: 1200, className: "surface-sakura-1200" },
    ],
  },
  {
    name: "Sand",
    note: "Warm neutral accent, like raked sand in a zen garden. Fill with white text: 600. Fill with dark text: 400 or 500. Text on light surfaces: 600. Text on dark surfaces: 400 or 500.",
    steps: [
      { step: 100, className: "surface-sand-100" },
      { step: 200, className: "surface-sand-200" },
      { step: 300, className: "surface-sand-300" },
      { step: 400, className: "surface-sand-400" },
      { step: 500, className: "surface-sand-500" },
      { step: 600, className: "surface-sand-600" },
      { step: 700, className: "surface-sand-700" },
      { step: 800, className: "surface-sand-800" },
      { step: 900, className: "surface-sand-900" },
      { step: 1000, className: "surface-sand-1000" },
      { step: 1100, className: "surface-sand-1100" },
      { step: 1200, className: "surface-sand-1200" },
    ],
  },
]

export default function ColorsPrimitivesDemo() {
  return (
    <div className="flex w-full flex-col gap-8">
      {ramps.map((ramp) => (
        <div key={ramp.name} className="flex flex-col gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-medium">{ramp.name}</span>
            <span className="text-xs ink-muted-foreground">{ramp.note}</span>
          </div>
          <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
            {ramp.steps.map(({ step, className }) => (
              <div key={step} className="flex flex-col gap-1.5">
                <div className={`h-12 rounded-md border ${className}`} />
                <span className="font-mono text-xs ink-muted-foreground">{step}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
