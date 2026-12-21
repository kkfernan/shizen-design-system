import { LeafIcon, SearchIcon } from "lucide-react"

import { Input } from "@/components/ui/input"

export default function InputWithIconsDemo() {
  return (
    <div className="flex w-72 flex-col gap-6">
      <Input
        label="Find a tea"
        placeholder="Search the tea shelf..."
        leftIcon={<SearchIcon />}
      />
      <Input
        label="Teapot name"
        placeholder="Moss & Fern"
        leftIcon={<LeafIcon />}
        rightIcon="optional"
      />
    </div>
  )
}
