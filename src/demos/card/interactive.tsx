import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function CardInteractiveDemo() {
  return (
    <Card interactive asChild className="w-full max-w-sm">
      <a href="#garden-notes">
        <CardHeader>
          <CardTitle>Evening in the garden</CardTitle>
          <CardDescription>Notes from the last light of the day.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            The whole card is the link. Hover it or tab to it to see the states.
          </p>
        </CardContent>
      </a>
    </Card>
  )
}
