import { Checkbox } from "@/components/ui/checkbox"

export default function CheckboxCardDemo() {
  return (
    <div className="flex w-80 flex-col gap-3">
      <Checkbox
        variant="card"
        id="plan-sun"
        defaultChecked
        label="Full sun beds"
        hint="Tomatoes, peppers and herbs that love a south-facing wall."
      />
      <Checkbox
        variant="card"
        id="plan-shade"
        label="Shade beds"
        hint="Ferns, hostas and leafy greens under the apple tree."
      />
      <Checkbox
        variant="card"
        id="plan-pots"
        disabled
        label="Container pots"
        hint="Winter storage is full until spring."
      />
    </div>
  )
}
