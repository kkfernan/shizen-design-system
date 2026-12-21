import { ArrowRightIcon, LeafIcon, SproutIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export default function BadgeWithIconDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>
        <LeafIcon />
        In season
      </Badge>
      <Badge variant="secondary">
        Ready to harvest
        <ArrowRightIcon />
      </Badge>
      <Badge variant="outline">
        <SproutIcon />
        Seedling
        <ArrowRightIcon />
      </Badge>
    </div>
  )
}
