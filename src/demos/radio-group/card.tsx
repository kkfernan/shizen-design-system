import { LeafIcon, SproutIcon, SunIcon } from "lucide-react"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupCardDemo() {
  return (
    <RadioGroup defaultValue="sun" className="w-80 gap-3">
      <RadioGroupItem
        variant="card"
        value="sun"
        id="spot-sun"
        icon={<SunIcon />}
        label="Full sun bed"
        hint="Tomatoes, peppers and herbs that love a south-facing wall."
      />
      <RadioGroupItem
        variant="card"
        value="shade"
        id="spot-shade"
        icon={<LeafIcon />}
        label="Shade bed"
        hint="Ferns, hostas and leafy greens under the apple tree."
      />
      <RadioGroupItem
        variant="card"
        value="pots"
        id="spot-pots"
        icon={<SproutIcon />}
        disabled
        label="Container pots"
        hint="Winter storage is full until spring."
      />
    </RadioGroup>
  )
}
