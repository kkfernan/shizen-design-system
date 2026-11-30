import { BrandedNavItem } from "@/components/ui/branded-nav-item"

const items = ["Overview", "Work", "About", "Contact"]

export default function BrandedNavItemDemo() {
  return (
    <nav aria-label="Main" className="flex w-full max-w-64 flex-col gap-2">
      {items.map((item) => (
        <BrandedNavItem key={item} href="#" isActive={item === "Work"}>
          {item}
        </BrandedNavItem>
      ))}
    </nav>
  )
}
