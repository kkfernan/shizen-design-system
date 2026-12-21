import { Badge } from "@/components/ui/badge"

export default function BadgeVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>Default</Badge>
      <Badge color="secondary">Secondary</Badge>
      <Badge color="destructive">Destructive</Badge>
      <Badge color="outline">Outline</Badge>
      <Badge color="ghost">Ghost</Badge>
      <Badge color="link">Link</Badge>
    </div>
  )
}
