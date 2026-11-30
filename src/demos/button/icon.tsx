import { Settings } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonIconDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button size="icon-xs" variant="outline" aria-label="Settings">
        <Settings />
      </Button>
      <Button size="icon-sm" variant="outline" aria-label="Settings">
        <Settings />
      </Button>
      <Button size="icon" variant="outline" aria-label="Settings">
        <Settings />
      </Button>
      <Button size="icon-lg" variant="outline" aria-label="Settings">
        <Settings />
      </Button>
    </div>
  )
}
