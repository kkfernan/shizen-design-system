import { Checkbox } from "@/components/ui/checkbox"

export default function CheckboxHintErrorDemo() {
  return (
    <div className="flex flex-col gap-6">
      <Checkbox
        id="mulch"
        label="Add mulch to the beds"
        hint="Keeps the soil damp through summer."
      />
      <Checkbox
        id="frost"
        label="Cover the tomatoes tonight"
        hint="Keeps the soil damp through summer."
        error="Frost is forecast, so this one is needed."
      />
    </div>
  )
}
