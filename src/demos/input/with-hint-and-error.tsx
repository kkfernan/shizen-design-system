import { Input } from "@/components/ui/input"

export default function InputWithHintAndErrorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        hint="We will only use this for account notices."
      />
      <Input
        label="Email"
        type="email"
        defaultValue="you@example"
        hint="We will only use this for account notices."
        error="Enter a valid email address."
      />
    </div>
  )
}
