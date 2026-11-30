import { Settings } from "lucide-react"

import { IconBubble } from "@/components/ui/icon-bubble"

export default function IconBubbleCircleDemo() {
  return (
    <div className="flex items-center gap-4">
      <IconBubble shape="circle" size="lg">
        <Settings />
      </IconBubble>
      <IconBubble shape="circle" size="md">
        <Settings />
      </IconBubble>
      <IconBubble shape="circle" size="sm">
        <Settings />
      </IconBubble>
      <IconBubble shape="circle" size="xs">
        <Settings />
      </IconBubble>
    </div>
  )
}
