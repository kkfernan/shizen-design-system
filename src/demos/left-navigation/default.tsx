import { Mail, Settings, Volume2 } from "lucide-react"

import { BrandedNavItem } from "@/components/ui/branded-nav-item"
import { Button } from "@/components/ui/button"
import {
  LeftNavigation,
  LeftNavigationFooter,
  LeftNavigationHeader,
  LeftNavigationList,
} from "@/components/ui/left-navigation"

export default function LeftNavigationDemo() {
  return (
    <div className="h-[560px] overflow-hidden rounded-lg border">
      <LeftNavigation>
        <LeftNavigationHeader>Text</LeftNavigationHeader>
        <LeftNavigationList aria-label="Main">
          <BrandedNavItem href="#" isActive>
            Work
          </BrandedNavItem>
          <BrandedNavItem href="#">Play</BrandedNavItem>
          <BrandedNavItem href="#">About</BrandedNavItem>
        </LeftNavigationList>
        <LeftNavigationFooter>
          <Button variant="ghost" size="icon-sm" aria-label="Email">
            <Mail />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Settings">
            <Settings />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Sound">
            <Volume2 />
          </Button>
        </LeftNavigationFooter>
      </LeftNavigation>
    </div>
  )
}
