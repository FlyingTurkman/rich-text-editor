import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/config/site"
import {
  RTE,
  RTEHeader,
  RTESeparator,
  RTEContent,
  RTEFontSelect,
  RTEFontSizeSelect,
  RTEColorSelect,
  RTEMarkerSelect,
  RTEFormatToggle,
  RTEListToggle,
  RTEAlignToggle,
  RTEUndo,
  RTERedo,
} from "../../registry/rte"

export default function Home() {
  return (
    <div className="flex min-h-[calc(100svh-3.5rem)] flex-col items-center justify-center bg-zinc-50 px-6 dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-center gap-8 text-center">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-semibold tracking-tight">Rich Text Editor</h1>
          <p className="text-balance text-muted-foreground">
            {siteConfig.description} Built from scratch, styled entirely with shadcn/ui
            primitives, and distributed as copy-paste source via a shadcn registry.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/docs" className={cn(buttonVariants({ size: "lg" }))}>
            Get Started
          </Link>
          <Link
            href="/playground"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Playground
          </Link>
        </div>
        <div className="w-full text-left">
          <RTE
            defaultValue={{
              runs: [
                {
                  id: "demo",
                  text: "Try formatting this text right on the homepage.",
                  fontFamily: "inherit",
                  fontSize: "inherit",
                  color: "inherit",
                  markerColor: "transparent",
                  format: [],
                  align: "left",
                },
              ],
            }}
          >
            <RTEHeader>
              <RTEUndo />
              <RTERedo />
              <RTESeparator />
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
          </RTE>
        </div>
      </main>
    </div>
  )
}
