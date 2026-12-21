import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupHintErrorDemo() {
  return (
    <RadioGroup defaultValue="loam" className="gap-4">
      <RadioGroupItem
        value="loam"
        id="bed-loam"
        label="Loam"
        hint="Crumbly and rich. Good for most vegetables."
      />
      <RadioGroupItem
        value="clay"
        id="bed-clay"
        label="Clay"
        hint="Crumbly and rich. Good for most vegetables."
        error="Clay holds too much water for this bed."
      />
    </RadioGroup>
  )
}
