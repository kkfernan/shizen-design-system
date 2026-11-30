import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function InputWithLabelDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  )
}
