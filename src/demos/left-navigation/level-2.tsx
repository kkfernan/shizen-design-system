import { Mail, Settings, Volume2 } from "lucide-react"

import { BrandedNavItem } from "@/components/ui/branded-nav-item"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  LeftNavigation,
  LeftNavigationFooter,
  LeftNavigationHeader,
  LeftNavigationList,
} from "@/components/ui/left-navigation"

const headings = ["Overview", "Problem", "Research", "Design", "Outcome", "Next steps"]

export default function LeftNavigationLevel2Demo() {
  return (
    <div className="h-[560px] overflow-hidden rounded-lg border">
      <LeftNavigation>
        <LeftNavigationHeader>
          <Breadcrumb>
            <BreadcrumbList className="text-xs">
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Work</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage>Project name</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </LeftNavigationHeader>
        <LeftNavigationList aria-label="On this page">
          {headings.map((heading, i) => (
            <BrandedNavItem key={heading} href="#" isActive={i === 0}>
              {heading}
            </BrandedNavItem>
          ))}
        </LeftNavigationList>
        <LeftNavigationFooter>
          <Button hierarchy="ghost" size="sm" variant="icon-only" aria-label="Email">
            <Mail />
          </Button>
          <Button hierarchy="ghost" size="sm" variant="icon-only" aria-label="Settings">
            <Settings />
          </Button>
          <Button hierarchy="ghost" size="sm" variant="icon-only" aria-label="Sound">
            <Volume2 />
          </Button>
        </LeftNavigationFooter>
      </LeftNavigation>
    </div>
  )
}
