import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"

export default function BubbleDemo() {
  return (
    <BubbleGroup className="w-full max-w-sm">
      <Bubble align="start" variant="muted">
        <BubbleContent>Hey, how are you?</BubbleContent>
      </Bubble>
      <Bubble align="end" variant="default">
        <BubbleContent>Doing well, thanks!</BubbleContent>
      </Bubble>
    </BubbleGroup>
  )
}
