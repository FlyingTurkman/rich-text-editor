import {
  RTE,
  RTEHeader,
  RTEFooter,
  RTESeparator,
  RTEContent,
  RTEFontSelect,
  RTEFontSizeSelect,
  RTEColorSelect,
  RTEMarkerSelect,
  RTEFormatToggle,
  RTEListToggle,
  RTEAlignToggle,
} from "../../registry/rte"

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-zinc-50 px-6 dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">Rich Text Editor</h1>
          <p className="text-sm text-muted-foreground">
            Headless rich text editor built with shadcn/ui primitives.
          </p>
        </div>
        <RTE>
          <RTEHeader>
            <RTEFontSelect />
            <RTEFontSizeSelect />
            <RTEColorSelect />
            <RTEMarkerSelect />
            <RTESeparator />
            <RTEFormatToggle />
            <RTESeparator />
            <RTEListToggle />
            <RTESeparator />
            <RTEAlignToggle />
          </RTEHeader>
          <RTEContent placeholder="Start typing..." />
          <RTEFooter>Ready</RTEFooter>
        </RTE>
      </main>
    </div>
  )
}
