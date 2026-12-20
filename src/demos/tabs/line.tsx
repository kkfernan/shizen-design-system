import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsLineDemo() {
  return (
    <Tabs defaultValue="seeds" className="w-full max-w-sm">
      <TabsList variant="line">
        <TabsTrigger value="seeds">Seeds</TabsTrigger>
        <TabsTrigger value="seedlings">Seedlings</TabsTrigger>
        <TabsTrigger value="harvest">Harvest</TabsTrigger>
      </TabsList>
      <TabsContent value="seeds" className="text-sm text-muted-foreground">
        Sort your packets by season and keep them somewhere cool and dry.
      </TabsContent>
      <TabsContent value="seedlings" className="text-sm text-muted-foreground">
        Water gently each morning and give them a bright windowsill.
      </TabsContent>
      <TabsContent value="harvest" className="text-sm text-muted-foreground">
        Pick herbs early, while the leaves are still soft and fragrant.
      </TabsContent>
    </Tabs>
  )
}
