import { LeafIcon, SproutIcon, SunIcon } from "lucide-react"

import { Checkbox } from "@/components/ui/checkbox"

export default function CheckboxCardDemo() {
  return (
    <div className="flex w-80 flex-col gap-3">
      <Checkbox
        variant="card"
        id="plan-sun"
        icon={<SunIcon />}
        defaultChecked
        label="Full sun beds"
        hint="Tomatoes, peppers and herbs that love a south-facing wall."
      />
      <Checkbox
        variant="card"
        id="plan-shade"
        icon={<LeafIcon />}
        label="Shade beds"
        hint="Ferns, hostas and leafy greens under the apple tree."
      />
      <Checkbox
        variant="card"
        id="plan-pots"
        icon={<SproutIcon />}
        disabled
        label="Container pots"
        hint="Winter storage is full until spring."
      />
    </div>
  )
}
