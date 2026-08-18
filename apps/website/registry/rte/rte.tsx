"use client"

import { useCallback, useId, useMemo, useState, type ComponentProps } from "react"
import { cn } from "@/lib/utils"
import { RTEContext } from "./use-rte"
import {
  applyStyleToRange,
  createEmptyDocument,
  getActiveStyle,
  getLineListType,
  setLineListType,
  type RTEDocument,
  type RTELineListType,
  type RTESelectionRange,
} from "./rte-engine"

export type RTEProps = Omit<ComponentProps<"div">, "defaultValue"> & {
  defaultValue?: RTEDocument
  value?: RTEDocument
  onValueChange?: (document: RTEDocument) => void
}

function RTE({
  className,
  defaultValue,
  value,
  onValueChange,
  children,
  ...props
}: RTEProps) {
  const id = useId()
  const [uncontrolledDocument, setUncontrolledDocument] = useState<RTEDocument>(
    () => defaultValue ?? createEmptyDocument(id),
  )
  const [selection, setSelection] = useState<RTESelectionRange | null>(null)

  const document = value ?? uncontrolledDocument

  const setDocument = useCallback(
    (next: RTEDocument) => {
      setUncontrolledDocument(next)
      onValueChange?.(next)
    },
    [onValueChange],
  )

  const {
    fontFamily: activeFontFamily,
    fontSize: activeFontSize,
    color: activeColor,
    markerColor: activeMarkerColor,
    format: activeFormat,
  } = useMemo(
    () => getActiveStyle(document, selection?.start ?? 0, selection?.end ?? 0),
    [document, selection],
  )

  const applyFontFamily = useCallback(
    (fontFamily: string) => {
      const range = selection ?? { start: 0, end: 0 }
      setDocument(applyStyleToRange(document, range.start, range.end, { fontFamily }))
    },
    [document, selection, setDocument],
  )

  const applyFontSize = useCallback(
    (fontSize: string) => {
      const range = selection ?? { start: 0, end: 0 }
      setDocument(applyStyleToRange(document, range.start, range.end, { fontSize }))
    },
    [document, selection, setDocument],
  )

  const applyColor = useCallback(
    (color: string) => {
      const range = selection ?? { start: 0, end: 0 }
      setDocument(applyStyleToRange(document, range.start, range.end, { color }))
    },
    [document, selection, setDocument],
  )

  const applyMarkerColor = useCallback(
    (markerColor: string) => {
      const range = selection ?? { start: 0, end: 0 }
      setDocument(applyStyleToRange(document, range.start, range.end, { markerColor }))
    },
    [document, selection, setDocument],
  )

  const applyFormat = useCallback(
    (format: string[]) => {
      const range = selection ?? { start: 0, end: 0 }
      setDocument(applyStyleToRange(document, range.start, range.end, { format }))
    },
    [document, selection, setDocument],
  )

  const activeListType = useMemo(
    () => getLineListType(document, selection?.start ?? 0),
    [document, selection],
  )

  const setListType = useCallback(
    (type: RTELineListType) => {
      const range = selection ?? { start: 0, end: 0 }
      const { document: next, offsetDelta } = setLineListType(document, range.start, type)
      setDocument(next)
      setSelection({ start: range.start + offsetDelta, end: range.end + offsetDelta })
    },
    [document, selection, setDocument, setSelection],
  )

  const contextValue = useMemo(
    () => ({
      document,
      setDocument,
      selection,
      setSelection,
      activeFontFamily,
      activeFontSize,
      activeColor,
      activeMarkerColor,
      activeFormat,
      applyFontFamily,
      applyFontSize,
      applyColor,
      applyMarkerColor,
      applyFormat,
      activeListType,
      setListType,
    }),
    [
      document,
      setDocument,
      selection,
      activeFontFamily,
      activeFontSize,
      activeColor,
      activeMarkerColor,
      activeFormat,
      applyFontFamily,
      applyFontSize,
      applyColor,
      applyMarkerColor,
      applyFormat,
      activeListType,
      setListType,
    ],
  )

  return (
    <RTEContext.Provider value={contextValue}>
      <div data-slot="rte" className={cn("flex flex-col gap-2", className)} {...props}>
        {children}
      </div>
    </RTEContext.Provider>
  )
}

export { RTE }
