"use client"

import type { ComponentProps, MouseEvent } from "react"
import { cn } from "@/lib/utils"

export type RTEHeaderProps = ComponentProps<"div">

function RTEHeader({ className, onMouseDown, ...props }: RTEHeaderProps) {
  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault()
    onMouseDown?.(event)
  }

  return (
    <div
      data-slot="rte-header"
      onMouseDown={handleMouseDown}
      className={cn(
        "flex flex-wrap items-center gap-1 border-b border-border pb-2",
        className,
      )}
      {...props}
    />
  )
}

export { RTEHeader }
