"use client"

import { toast } from "sonner"

import { Button } from "@/components/ui/button"

export default function SonnerDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast("Event created", {
          description: "Sunday, July 5 at 4:00 PM",
        })
      }
    >
      Show toast
    </Button>
  )
}
