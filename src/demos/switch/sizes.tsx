import { Switch } from "@/components/ui/switch"

export default function SwitchSizesDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Switch id="size-default" defaultChecked label="Default" />
      <Switch id="size-sm" size="sm" defaultChecked label="Small" />
    </div>
  )
}
