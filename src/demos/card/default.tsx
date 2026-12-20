import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Morning in the garden</CardTitle>
        <CardDescription>Notes from the first light of the day.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          The tomatoes are ripening by the fence and the first basil leaves are
          ready to pick.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Save note</Button>
        <Button hierarchy="outline" size="sm">
          View
        </Button>
      </CardFooter>
    </Card>
  )
}
