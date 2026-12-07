import { Ellipsis, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"

export default function ItemDemo() {
  return (
    <ItemGroup className="w-full max-w-sm">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <User />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Jane Doe</ItemTitle>
          <ItemDescription>jane@example.com</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button hierarchy="ghost" size="sm" variant="icon-only" aria-label="More">
            <Ellipsis />
          </Button>
        </ItemActions>
      </Item>
    </ItemGroup>
  )
}
