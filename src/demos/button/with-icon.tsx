import { ArrowRight, User } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonWithIconDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button hierarchy="outline">
        <User /> Profile
      </Button>
      <Button>
        Continue <ArrowRight />
      </Button>
    </div>
  )
}
