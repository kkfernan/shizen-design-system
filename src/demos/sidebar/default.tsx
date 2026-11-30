import { House, Inbox, Settings } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const items = [
  { title: "Home", icon: House, active: true },
  { title: "Inbox", icon: Inbox },
  { title: "Settings", icon: Settings },
]

export default function SidebarDemo() {
  return (
    <div className="h-80 w-full max-w-lg overflow-hidden rounded-lg border">
      <SidebarProvider className="h-full min-h-0">
        <Sidebar collapsible="none" className="h-full">
          <SidebarHeader>
            <span className="px-2 text-sm font-semibold">Shizen</span>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Platform</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton isActive={item.active}>
                        <item.icon />
                        {item.title}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center gap-2 px-2 text-sm">
              <Avatar size="sm">
                <AvatarFallback>K</AvatarFallback>
              </Avatar>
              Kenneth
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="min-h-0">
          <div className="flex items-center gap-2 border-b p-3">
            <SidebarTrigger />
            <span className="text-sm text-muted-foreground">Main content</span>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
