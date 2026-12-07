import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export default function ButtonGroupVerticalDemo() {
  return (
    <ButtonGroup orientation="vertical">
      <Button hierarchy="outline">One</Button>
      <Button hierarchy="outline">Two</Button>
      <Button hierarchy="outline">Three</Button>
    </ButtonGroup>
  )
}
