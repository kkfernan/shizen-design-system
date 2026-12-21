import { Badge } from "@/components/ui/badge"

const colors = [
  "neutral",
  "sage",
  "salem",
  "teal",
  "blue",
  "purple",
  "sakura",
  "red",
  "orange",
  "amber",
  "yellow",
  "sand",
] as const

export default function BadgeColorsDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {colors.map((color) => (
          <Badge key={color} color={color}>
            {color[0].toUpperCase() + color.slice(1)}
          </Badge>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {colors.map((color) => (
          <Badge key={color} color={color} appearance="outline">
            {color[0].toUpperCase() + color.slice(1)}
          </Badge>
        ))}
      </div>
    </div>
  )
}
