export default function TypographyHeadingsDemo() {
  return (
    <div className="flex w-full flex-col gap-2">
      <h1 className="text-4xl">Heading 1</h1>
      <h2 className="text-3xl">Heading 2</h2>
      <h3 className="text-2xl">Heading 3</h3>
      <p className="text-base text-muted-foreground">
        Headings use Lora; body copy uses Geist Sans.
      </p>
    </div>
  )
}
