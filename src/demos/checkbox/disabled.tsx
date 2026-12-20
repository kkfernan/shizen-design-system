import { Checkbox } from "@/components/ui/checkbox"

export default function CheckboxDisabledDemo() {
  return (
    <Checkbox
      id="terms-disabled"
      disabled
      defaultChecked
      label="Compost is ready"
    />
  )
}
