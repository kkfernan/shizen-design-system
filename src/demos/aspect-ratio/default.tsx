import { AspectRatio } from "@/components/ui/aspect-ratio"

export default function AspectRatioDemo() {
  return (
    <div className="w-64">
      <AspectRatio ratio={16 / 9} className="flex items-center justify-center rounded-lg bg-muted">
        <span className="text-sm ink-muted-foreground">16:9</span>
      </AspectRatio>
    </div>
  )
}
