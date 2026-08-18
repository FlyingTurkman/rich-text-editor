"use client"

import type { ComponentProps } from "react"
import { AlignCenter, AlignJustify, AlignLeft, AlignRight } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useRTE } from "./use-rte"
import type { RTETextAlign } from "./rte-engine"

const RTE_ALIGN_OPTIONS = [
  { value: "left", label: "Align left", icon: AlignLeft },
  { value: "center", label: "Align center", icon: AlignCenter },
  { value: "right", label: "Align right", icon: AlignRight },
  { value: "justify", label: "Justify", icon: AlignJustify },
] as const

export type RTEAlignToggleProps = Omit<
  ComponentProps<typeof ToggleGroup>,
  "type" | "value" | "onValueChange" | "defaultValue"
>

function RTEAlignToggle(props: RTEAlignToggleProps) {
  const { activeAlign, setAlign } = useRTE()

  return (
    <ToggleGroup
      type="single"
      value={activeAlign}
      onValueChange={value => value && setAlign(value as RTETextAlign)}
      data-slot="rte-align-toggle"
      {...props}
    >
      {RTE_ALIGN_OPTIONS.map(({ value, label, icon: Icon }) => (
        <ToggleGroupItem key={value} value={value} aria-label={label}>
          <Icon className="size-4" />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export { RTEAlignToggle }
