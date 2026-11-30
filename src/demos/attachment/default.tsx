import { Paperclip } from "lucide-react"

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"

export default function AttachmentDemo() {
  return (
    <AttachmentGroup className="w-full max-w-sm">
      <Attachment>
        <AttachmentMedia>
          <Paperclip className="size-4" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>presentation.pdf</AttachmentTitle>
          <AttachmentDescription>2.4 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  )
}
