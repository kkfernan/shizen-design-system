import { Textarea } from "@/components/ui/textarea"

export default function TextareaWithHintAndErrorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Textarea
        label="Message"
        placeholder="Type your message here."
        hint="Your message is sent to the support team."
      />
      <Textarea
        label="Message"
        defaultValue="Hi"
        error="Message must be at least 10 characters."
      />
    </div>
  )
}
