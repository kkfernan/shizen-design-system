import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="loam">
      <RadioGroupItem value="clay" id="soil-clay" label="Clay" />
      <RadioGroupItem value="loam" id="soil-loam" label="Loam" />
      <RadioGroupItem value="sand" id="soil-sand" label="Sand" />
    </RadioGroup>
  )
}
