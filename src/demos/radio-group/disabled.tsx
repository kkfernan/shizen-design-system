import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupDisabledDemo() {
  return (
    <RadioGroup defaultValue="loam">
      <RadioGroupItem value="loam" id="d-loam" label="Loam" />
      <RadioGroupItem value="peat" id="d-peat" label="Peat" disabled />
    </RadioGroup>
  )
}
