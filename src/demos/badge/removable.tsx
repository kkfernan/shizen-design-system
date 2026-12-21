"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"

export default function BadgeRemovableDemo() {
  const [herbs, setHerbs] = React.useState(["Basil", "Mint", "Thyme"])

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {herbs.map((herb) => (
        <Badge
          key={herb}
          color="secondary"
          onRemove={() => setHerbs((all) => all.filter((h) => h !== herb))}
        >
          {herb}
        </Badge>
      ))}
    </div>
  )
}
