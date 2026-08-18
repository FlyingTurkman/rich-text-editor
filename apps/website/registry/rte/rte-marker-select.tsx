"use client"

import { useState, type ComponentProps, type KeyboardEvent } from "react"
import { Highlighter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { useRTE } from "./use-rte"

const RTE_MARKER_OPTIONS = [
  { label: "None", value: "transparent" },
  { label: "Yellow", value: "#fef08a" },
  { label: "Green", value: "#bbf7d0" },
  { label: "Blue", value: "#bfdbfe" },
  { label: "Pink", value: "#fbcfe8" },
  { label: "Orange", value: "#fed7aa" },
  { label: "Purple", value: "#e9d5ff" },
]

export type RTEMarkerSelectProps = ComponentProps<typeof PopoverContent> & {
  options?: typeof RTE_MARKER_OPTIONS
}

function RTEMarkerSelect({ options = RTE_MARKER_OPTIONS, className, ...props }: RTEMarkerSelectProps) {
  const { activeMarkerColor, applyMarkerColor } = useRTE()
  const [customColor, setCustomColor] = useState("")

  const applyCustomColor = () => {
    const value = customColor.trim()
    if (!value) return
    applyMarkerColor(value)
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
          data-slot="rte-marker-select"
          type="button"
          variant="outline"
          size="sm"
          aria-label="Marker color"
          className="w-9 p-0"
        >
          <Highlighter
            className="size-4"
            style={{
              color: activeMarkerColor === "transparent" ? undefined : activeMarkerColor,
            }}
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
              onClick={() => applyMarkerColor(option.value)}
              className={cn(
                "size-8 rounded-md border border-border bg-[repeating-conic-gradient(#e5e7eb_0%_25%,transparent_0%_50%)] bg-[length:8px_8px]",
                activeMarkerColor === option.value &&
                  "ring-2 ring-ring ring-offset-2 ring-offset-background",
              )}
              style={{
                backgroundColor: option.value === "transparent" ? undefined : option.value,
              }}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Input
            value={customColor}
            onChange={event => setCustomColor(event.target.value)}
            onKeyDown={handleCustomColorKeyDown}
            placeholder="rgb(255, 255, 0) or #ffff00"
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

export { RTEMarkerSelect }
