import Link from "next/link"

import { BrandedNavItem } from "@/components/ui/branded-nav-item"

export default function BrandedNavItemLinkDemo() {
  return (
    <nav aria-label="Docs" className="flex w-full max-w-64 flex-col gap-2">
      <BrandedNavItem asChild isActive>
        <Link href="/docs/components/branded-nav-item">Branded Nav Item</Link>
      </BrandedNavItem>
      <BrandedNavItem asChild>
        <Link href="/docs/components/button">Button</Link>
      </BrandedNavItem>
    </nav>
  )
}
