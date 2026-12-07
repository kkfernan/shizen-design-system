import { Button } from "@/components/ui/button"

export default function ButtonHierarchyDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button>Primary</Button>
      <Button hierarchy="outline">Outline</Button>
      <Button hierarchy="secondary">Secondary</Button>
      <Button hierarchy="ghost">Ghost</Button>
      <Button hierarchy="destructive">Destructive</Button>
    </div>
  )
}
