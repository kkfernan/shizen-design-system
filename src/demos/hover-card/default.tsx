import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a href="#" className="text-sm underline underline-offset-4">
          @shizen
        </a>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="text-sm">Sage green design system for modern portfolios.</p>
      </HoverCardContent>
    </HoverCard>
  )
}
