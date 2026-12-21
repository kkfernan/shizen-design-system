import { Switch } from "@/components/ui/switch"

export default function SwitchHintErrorDemo() {
  return (
    <div className="flex flex-col gap-6">
      <Switch
        id="sprinklers"
        label="Morning sprinklers"
        hint="Runs for ten minutes at sunrise."
      />
      <Switch
        id="frost-heater"
        label="Frost heater"
        hint="Runs for ten minutes at sunrise."
        error="Switch the heater on before tonight's frost."
      />
    </div>
  )
}
