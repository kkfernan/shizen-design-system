"use client"

import { CheckIcon } from "lucide-react"

import { Input } from "@/components/ui/input"

export default function InputFormatsDemo() {
  return (
    <div className="flex w-72 flex-col gap-6">
      <Input
        label="Tea shop phone"
        hint="We will call when your order is ready."
        format="phone"
        placeholder="(555) 123-4567"
      />
      <Input
        label="Card number"
        format="card"
        placeholder="4242 4242 4242 4242"
        rightIcon={<CheckIcon />}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input label="Expiry" format="expiry" placeholder="MM / YY" />
        <Input label="CVC" format="cvc" placeholder="123" />
      </div>
      <Input
        label="Monthly tea budget"
        hint="Loose leaf only."
        format="currency"
        placeholder="0.00"
        rightIcon="USD"
      />
    </div>
  )
}
