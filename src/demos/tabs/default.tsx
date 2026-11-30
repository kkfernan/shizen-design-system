import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDemo() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="text-sm text-muted-foreground">
        Account settings go here.
      </TabsContent>
      <TabsContent value="password" className="text-sm text-muted-foreground">
        Password settings go here.
      </TabsContent>
      <TabsContent value="settings" className="text-sm text-muted-foreground">
        General settings go here.
      </TabsContent>
    </Tabs>
  )
}
