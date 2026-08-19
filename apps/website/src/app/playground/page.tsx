"use client"

import { useState } from "react"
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
  RTEUndo,
  RTERedo,
  RTECharacterCount,
  serializeToPlainText,
  serializeToJson,
  serializeToHtml,
  type RTEDocument,
} from "../../../registry/rte"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PlaygroundPage() {
  const [document, setDocument] = useState<RTEDocument>({ runs: [] })

  return (
    <div className="flex min-h-[calc(100svh-3.5rem)] flex-col items-center bg-zinc-50 px-6 py-12 dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">Playground</h1>
          <p className="text-sm text-muted-foreground">
            Try every RTE component together and inspect the output live.
          </p>
        </div>
        <RTE historyLimit={50} maxLength={500} onValueChange={setDocument}>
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
          <RTEFooter>
            <RTECharacterCount />
          </RTEFooter>
        </RTE>
        <Tabs defaultValue="json">
          <TabsList>
            <TabsTrigger value="json">JSON</TabsTrigger>
            <TabsTrigger value="html">HTML</TabsTrigger>
            <TabsTrigger value="text">Plain Text</TabsTrigger>
          </TabsList>
          <TabsContent value="json">
            <pre className="max-h-64 overflow-auto rounded-md border border-border bg-muted p-3 text-xs">
              {serializeToJson(document)}
            </pre>
          </TabsContent>
          <TabsContent value="html">
            <pre className="max-h-64 overflow-auto rounded-md border border-border bg-muted p-3 text-xs">
              {serializeToHtml(document)}
            </pre>
          </TabsContent>
          <TabsContent value="text">
            <pre className="max-h-64 overflow-auto rounded-md border border-border bg-muted p-3 text-xs whitespace-pre-wrap">
              {serializeToPlainText(document)}
            </pre>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
