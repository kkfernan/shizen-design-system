import { BrandedNavItem } from "@/components/ui/branded-nav-item"

export default function BrandedNavItemStatesDemo() {
  return (
    <div className="grid w-full max-w-md grid-cols-3 gap-6 text-xs text-muted-foreground">
      <div className="flex flex-col gap-2">
        <span>Idle</span>
        <BrandedNavItem href="#">Nav item</BrandedNavItem>
      </div>
      <div className="flex flex-col gap-2">
        <span>Hover</span>
        <BrandedNavItem href="#" className="text-brand">
          Nav item
        </BrandedNavItem>
      </div>
      <div className="flex flex-col gap-2">
        <span>Selected</span>
        <BrandedNavItem href="#" isActive>
          Nav item
        </BrandedNavItem>
      </div>
    </div>
  )
}
