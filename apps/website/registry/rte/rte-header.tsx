"use client"

import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

export type RTEHeaderProps = ComponentProps<"div">

function RTEHeader({ className, ...props }: RTEHeaderProps) {
  return (
    <div
      data-slot="rte-header"
      className={cn(
        "flex flex-wrap items-center gap-1 border-b border-border pb-2",
        className,
      )}
      {...props}
    />
  )
}

export { RTEHeader }
