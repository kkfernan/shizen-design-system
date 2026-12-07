import { User } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonIconOnlyDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button variant="icon-only" size="xs" hierarchy="outline" aria-label="Profile">
          <User />
        </Button>
        <Button variant="icon-only" size="sm" hierarchy="outline" aria-label="Profile">
          <User />
        </Button>
        <Button variant="icon-only" size="md" hierarchy="outline" aria-label="Profile">
          <User />
        </Button>
        <Button variant="icon-only" size="lg" hierarchy="outline" aria-label="Profile">
          <User />
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button variant="icon-only" aria-label="Profile">
          <User />
        </Button>
        <Button variant="icon-only" hierarchy="outline" aria-label="Profile">
          <User />
        </Button>
        <Button variant="icon-only" hierarchy="secondary" aria-label="Profile">
          <User />
        </Button>
        <Button variant="icon-only" hierarchy="ghost" aria-label="Profile">
          <User />
        </Button>
        <Button variant="icon-only" hierarchy="destructive" aria-label="Profile">
          <User />
        </Button>
      </div>
    </div>
  )
}
