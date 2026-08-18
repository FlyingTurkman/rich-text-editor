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
  type RTERunStyle,
  type RTESelectionRange,
  type RTETextAlign,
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
  const [pendingStyle, setPendingStyle] = useState<RTERunStyle | null>(null)
  const [pendingStyleAnchor, setPendingStyleAnchor] = useState<number | null>(null)
  const [align, setAlign] = useState<RTETextAlign>("left")

  const document = value ?? uncontrolledDocument

  const setDocument = useCallback(
    (next: RTEDocument) => {
      setUncontrolledDocument(next)
      onValueChange?.(next)
    },
    [onValueChange],
  )

  const baseActiveStyle = useMemo(
    () => getActiveStyle(document, selection?.start ?? 0, selection?.end ?? 0),
    [document, selection],
  )

  const isPendingStyleActive =
    pendingStyle !== null &&
    selection !== null &&
    selection.start === selection.end &&
    selection.start === pendingStyleAnchor

  const {
    fontFamily: activeFontFamily,
    fontSize: activeFontSize,
    color: activeColor,
    markerColor: activeMarkerColor,
    format: activeFormat,
  } = isPendingStyleActive ? (pendingStyle as RTERunStyle) : baseActiveStyle

  const applyPatch = useCallback(
    (patch: Partial<RTERunStyle>) => {
      const range = selection ?? { start: 0, end: 0 }

      if (range.start === range.end) {
        const base = isPendingStyleActive ? (pendingStyle as RTERunStyle) : baseActiveStyle
        setPendingStyle({ ...base, ...patch })
        setPendingStyleAnchor(range.start)
        return
      }

      setDocument(applyStyleToRange(document, range.start, range.end, patch))
    },
    [document, selection, setDocument, isPendingStyleActive, pendingStyle, baseActiveStyle],
  )

  const applyFontFamily = useCallback(
    (fontFamily: string) => applyPatch({ fontFamily }),
    [applyPatch],
  )

  const applyFontSize = useCallback((fontSize: string) => applyPatch({ fontSize }), [applyPatch])

  const applyColor = useCallback((color: string) => applyPatch({ color }), [applyPatch])

  const applyMarkerColor = useCallback(
    (markerColor: string) => applyPatch({ markerColor }),
    [applyPatch],
  )

  const applyFormat = useCallback((format: string[]) => applyPatch({ format }), [applyPatch])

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
      pendingStyle: isPendingStyleActive ? pendingStyle : null,
      pendingStyleAnchor,
      setPendingStyleAnchor,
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
      activeAlign: align,
      setAlign,
    }),
    [
      document,
      setDocument,
      selection,
      isPendingStyleActive,
      pendingStyle,
      pendingStyleAnchor,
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
      align,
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
