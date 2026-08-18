"use client"

import type { ComponentProps } from "react"
import { List, ListOrdered } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useRTE } from "./use-rte"
import type { RTELineListType } from "./rte-engine"

export type RTEListToggleProps = Omit<
  ComponentProps<typeof ToggleGroup>,
  "type" | "value" | "onValueChange" | "defaultValue"
>

function RTEListToggle(props: RTEListToggleProps) {
  const { activeListType, setListType } = useRTE()

  return (
    <ToggleGroup
      type="single"
      value={activeListType === "none" ? "" : activeListType}
      onValueChange={value => setListType((value || "none") as RTELineListType)}
      data-slot="rte-list-toggle"
      {...props}
    >
      <ToggleGroupItem value="bullet" aria-label="Bulleted list">
        <List className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="number" aria-label="Numbered list">
        <ListOrdered className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

export { RTEListToggle }
