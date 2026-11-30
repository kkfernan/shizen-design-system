import { Settings } from "lucide-react"

import { IconBubble } from "@/components/ui/icon-bubble"

export default function IconBubbleSizesDemo() {
  return (
    <div className="flex items-center gap-4">
      <IconBubble size="lg">
        <Settings />
      </IconBubble>
      <IconBubble size="md">
        <Settings />
      </IconBubble>
      <IconBubble size="sm">
        <Settings />
      </IconBubble>
      <IconBubble size="xs">
        <Settings />
      </IconBubble>
    </div>
  )
}
