import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button hierarchy="outline">Rename garden</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename your garden</DialogTitle>
          <DialogDescription>
            Pick a name you will see on every seed packet.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Input label="Garden name" placeholder="Moss & Fern" />
        </DialogBody>
        <DialogFooter>
          <Button hierarchy="outline">Cancel</Button>
          <Button>Save name</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
