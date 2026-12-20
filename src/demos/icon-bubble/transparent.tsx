import { Settings } from "lucide-react"

import { IconBubble } from "@/components/ui/icon-bubble"

export default function IconBubbleTransparentDemo() {
  return (
    <div className="flex items-center gap-4">
      <IconBubble background="transparent" size="lg">
        <Settings />
      </IconBubble>
      <IconBubble background="transparent" size="md">
        <Settings />
      </IconBubble>
      <IconBubble background="transparent" size="sm">
        <Settings />
      </IconBubble>
      <IconBubble background="transparent" size="xs">
        <Settings />
      </IconBubble>
    </div>
  )
}
