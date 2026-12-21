import { ArrowRightIcon, LeafIcon, SproutIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export default function BadgeWithIconDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>
        <LeafIcon />
        In season
      </Badge>
      <Badge color="secondary">
        Ready to harvest
        <ArrowRightIcon />
      </Badge>
      <Badge color="outline">
        <SproutIcon />
        Seedling
        <ArrowRightIcon />
      </Badge>
    </div>
  )
}
