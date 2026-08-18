"use client"

import { useState, type ComponentProps, type KeyboardEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { useRTE } from "./use-rte"

const RTE_COLOR_OPTIONS = [
  { label: "Default", value: "inherit" },
  { label: "Black", value: "#000000" },
  { label: "Gray", value: "#6b7280" },
  { label: "Red", value: "#ef4444" },
  { label: "Orange", value: "#f97316" },
  { label: "Yellow", value: "#eab308" },
  { label: "Green", value: "#22c55e" },
  { label: "Blue", value: "#3b82f6" },
  { label: "Purple", value: "#a855f7" },
  { label: "Pink", value: "#ec4899" },
]

export type RTEColorSelectProps = ComponentProps<typeof PopoverContent> & {
  options?: typeof RTE_COLOR_OPTIONS
}

function RTEColorSelect({ options = RTE_COLOR_OPTIONS, className, ...props }: RTEColorSelectProps) {
  const { activeColor, applyColor } = useRTE()
  const [customColor, setCustomColor] = useState("")

  const applyCustomColor = () => {
    const value = customColor.trim()
    if (!value) return
    applyColor(value)
  }

  const handleCustomColorKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault()
      applyCustomColor()
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          data-slot="rte-color-select"
          type="button"
          variant="outline"
          size="sm"
          aria-label="Text color"
          className="w-9 p-0"
        >
          <span
            aria-hidden
            className="size-4 rounded-full border border-border"
            style={{ backgroundColor: activeColor === "inherit" ? "currentColor" : activeColor }}
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent className={cn("w-56", className)} {...props}>
        <div className="grid grid-cols-5 gap-2">
          {options.map(option => (
            <button
              key={option.value}
              type="button"
              aria-label={option.label}
              onClick={() => applyColor(option.value)}
              className={cn(
                "size-8 rounded-md border border-border",
                activeColor === option.value && "ring-2 ring-ring ring-offset-2 ring-offset-background",
              )}
              style={{
                backgroundColor: option.value === "inherit" ? "transparent" : option.value,
              }}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Input
            value={customColor}
            onChange={event => setCustomColor(event.target.value)}
            onKeyDown={handleCustomColorKeyDown}
            placeholder="rgb(0, 0, 0) or #000000"
            className="h-8"
          />
          <Button type="button" size="sm" onClick={applyCustomColor}>
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { RTEColorSelect }
