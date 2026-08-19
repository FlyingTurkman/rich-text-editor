export type RTERun = {
  id: string
  text: string
  fontFamily: string
  fontSize: string
  color: string
  markerColor: string
  format: string[]
}

export type RTEDocument = RTERun[]

export type RTERunStyle = Pick<RTERun, "fontFamily" | "fontSize" | "color" | "markerColor" | "format">

export type RTETextAlign = "left" | "center" | "right" | "justify"

export type RTESelectionRange = {
  start: number
  end: number
}

let idCounter = 0

export function createRunId() {
  idCounter += 1
  return `run-${idCounter}-${Math.random().toString(36).slice(2, 8)}`
}

export function createEmptyDocument(
  id: string,
  fontFamily = "inherit",
  fontSize = "inherit",
  color = "inherit",
  markerColor = "transparent",
): RTEDocument {
  return [{ id, text: "", fontFamily, fontSize, color, markerColor, format: [] }]
}

function mergeAdjacentRuns(runs: RTERun[]): RTERun[] {
  const merged: RTERun[] = []

  for (const run of runs) {
    const previous = merged[merged.length - 1]
    const sameStyle =
      previous &&
      !previous.text.includes("\n") &&
      !run.text.includes("\n") &&
      previous.fontFamily === run.fontFamily &&
      previous.fontSize === run.fontSize &&
      previous.color === run.color &&
      previous.markerColor === run.markerColor &&
      previous.format.length === run.format.length &&
      previous.format.every(mark => run.format.includes(mark))

    if (previous && sameStyle) {
      previous.text += run.text
    } else {
      merged.push({ ...run })
    }
  }

  return merged
}

function normalizeRuns(runs: RTERun[], fallback: RTERun): RTEDocument {
  const nonEmpty = runs.filter(run => run.text.length > 0)
  const base = nonEmpty.length > 0 ? nonEmpty : [{ ...fallback, id: createRunId(), text: "" }]
  return mergeAdjacentRuns(base)
}

function runAt(runs: RTEDocument, offset: number) {
  let cursor = 0

  for (const run of runs) {
    const start = cursor
    const end = cursor + run.text.length
    if (offset >= start && offset <= end) {
      return { run, start, end }
    }
    cursor = end
  }

  const last = runs[runs.length - 1]
  return last ? { run: last, start: cursor - last.text.length, end: cursor } : null
}

export function spliceText(
  runs: RTEDocument,
  at: number,
  deleteCount: number,
  insertText: string,
): RTEDocument {
  const result: RTERun[] = []
  const deleteEnd = at + deleteCount
  let cursor = 0
  let inserted = false

  for (const run of runs) {
    const runStart = cursor
    const runEnd = cursor + run.text.length
    cursor = runEnd

    const touchesDelete = deleteEnd > runStart && at < runEnd
    const isInsertPoint = !inserted && at >= runStart && at <= runEnd

    if (!touchesDelete && !isInsertPoint) {
      result.push(run)
      continue
    }

    const before = run.text.slice(0, Math.max(0, Math.min(run.text.length, at - runStart)))
    const after = run.text.slice(Math.max(0, Math.min(run.text.length, deleteEnd - runStart)))
    const beforeIsFullRun = before.length === run.text.length

    if (before) result.push({ ...run, id: beforeIsFullRun ? run.id : createRunId(), text: before })
    if (isInsertPoint && insertText) {
      result.push({ ...run, id: createRunId(), text: insertText })
      inserted = true
    }
    if (after) result.push({ ...run, id: createRunId(), text: after })
  }

  if (!inserted && insertText) {
    const last = runs[runs.length - 1]
    result.push({
      id: createRunId(),
      text: insertText,
      fontFamily: last?.fontFamily ?? "inherit",
      fontSize: last?.fontSize ?? "inherit",
      color: last?.color ?? "inherit",
      markerColor: last?.markerColor ?? "transparent",
      format: last?.format ?? [],
    })
  }

  const fallback = runs[runs.length - 1] ?? {
    id: "",
    text: "",
    fontFamily: "inherit",
    fontSize: "inherit",
    color: "inherit",
    markerColor: "transparent",
    format: [],
  }
  return normalizeRuns(result, fallback)
}

export function applyStyleToRange(
  runs: RTEDocument,
  rangeStart: number,
  rangeEnd: number,
  patch: Partial<RTERunStyle>,
): RTEDocument {
  let start = rangeStart
  let end = rangeEnd

  if (start === end) {
    const target = runAt(runs, start)
    if (!target) return runs
    start = target.start
    end = target.end
  }

  const result: RTERun[] = []
  let cursor = 0

  for (const run of runs) {
    const runStart = cursor
    const runEnd = cursor + run.text.length
    cursor = runEnd

    const overlapStart = Math.max(runStart, start)
    const overlapEnd = Math.min(runEnd, end)

    if (overlapStart >= overlapEnd) {
      result.push(run)
      continue
    }

    const before = run.text.slice(0, overlapStart - runStart)
    const middle = run.text.slice(overlapStart - runStart, overlapEnd - runStart)
    const after = run.text.slice(overlapEnd - runStart)

    if (before) result.push({ ...run, id: createRunId(), text: before })
    result.push({ ...run, ...patch, id: createRunId(), text: middle })
    if (after) result.push({ ...run, id: createRunId(), text: after })
  }

  const fallback = runs[0] ?? {
    id: "",
    text: "",
    fontFamily: "inherit",
    fontSize: "inherit",
    color: "inherit",
    markerColor: "transparent",
    format: [],
  }
  return normalizeRuns(result, fallback)
}

export function getActiveStyle(runs: RTEDocument, start: number, end: number) {
  let touched: RTERun[] = []

  if (start === end) {
    const target = runAt(runs, start)
    touched = target ? [target.run] : []
  } else {
    let cursor = 0
    for (const run of runs) {
      const runStart = cursor
      const runEnd = cursor + run.text.length
      cursor = runEnd
      if (Math.max(runStart, start) < Math.min(runEnd, end)) {
        touched.push(run)
      }
    }
  }

  if (touched.length === 0) {
    return {
      fontFamily: "inherit",
      fontSize: "inherit",
      color: "inherit",
      markerColor: "transparent",
      format: [] as string[],
    }
  }

  const fontFamily = touched.every(run => run.fontFamily === touched[0].fontFamily)
    ? touched[0].fontFamily
    : "inherit"

  const fontSize = touched.every(run => run.fontSize === touched[0].fontSize)
    ? touched[0].fontSize
    : "inherit"

  const color = touched.every(run => run.color === touched[0].color) ? touched[0].color : "inherit"

  const markerColor = touched.every(run => run.markerColor === touched[0].markerColor)
    ? touched[0].markerColor
    : "transparent"

  const format = touched[0].format.filter(mark => touched.every(run => run.format.includes(mark)))

  return { fontFamily, fontSize, color, markerColor, format }
}

export type RTELineListType = "none" | "bullet" | "number"

const BULLET_PREFIX = "• "
const NUMBER_PATTERN = /^\d+\. /

function documentText(runs: RTEDocument) {
  return runs.map(run => run.text).join("")
}

function getLineBounds(runs: RTEDocument, offset: number): RTESelectionRange {
  const text = documentText(runs)
  const start = text.lastIndexOf("\n", offset - 1) + 1
  const nextBreak = text.indexOf("\n", offset)
  const end = nextBreak === -1 ? text.length : nextBreak
  return { start, end }
}

function getLinePrefixInfo(lineText: string): { type: RTELineListType; length: number } {
  if (lineText.startsWith(BULLET_PREFIX)) {
    return { type: "bullet", length: BULLET_PREFIX.length }
  }
  const match = lineText.match(NUMBER_PATTERN)
  if (match) {
    return { type: "number", length: match[0].length }
  }
  return { type: "none", length: 0 }
}

function countPrecedingNumberedLines(runs: RTEDocument, lineStart: number): number {
  const text = documentText(runs)
  let count = 0
  let searchEnd = lineStart - 1

  while (searchEnd >= 0) {
    const prevLineStart = text.lastIndexOf("\n", searchEnd - 1) + 1
    const prevLineText = text.slice(prevLineStart, searchEnd)
    if (getLinePrefixInfo(prevLineText).type !== "number") break
    count += 1
    searchEnd = prevLineStart - 1
  }

  return count
}

export function getLineListType(runs: RTEDocument, offset: number): RTELineListType {
  const { start, end } = getLineBounds(runs, offset)
  return getLinePrefixInfo(documentText(runs).slice(start, end)).type
}

export function setLineListType(
  runs: RTEDocument,
  offset: number,
  type: RTELineListType,
): { document: RTEDocument; offsetDelta: number } {
  const bounds = getLineBounds(runs, offset)
  const lineText = documentText(runs).slice(bounds.start, bounds.end)
  const current = getLinePrefixInfo(lineText)

  const withoutPrefix =
    current.type === "none" ? runs : spliceText(runs, bounds.start, current.length, "")

  if (type === "none" || current.type === type) {
    return { document: withoutPrefix, offsetDelta: -current.length }
  }

  const newPrefix =
    type === "bullet" ? BULLET_PREFIX : `${countPrecedingNumberedLines(runs, bounds.start) + 1}. `

  return {
    document: spliceText(withoutPrefix, bounds.start, 0, newPrefix),
    offsetDelta: newPrefix.length - current.length,
  }
}

export function insertLineBreak(
  runs: RTEDocument,
  start: number,
  end: number,
): { document: RTEDocument; caretOffset: number } {
  const bounds = getLineBounds(runs, start)
  const lineText = documentText(runs).slice(bounds.start, bounds.end)
  const current = getLinePrefixInfo(lineText)
  const isEmptyListLine = current.type !== "none" && lineText.length === current.length && start === end

  if (isEmptyListLine) {
    return {
      document: spliceText(runs, bounds.start, current.length, ""),
      caretOffset: bounds.start,
    }
  }

  const withBreak = spliceText(runs, start, end - start, "\n")

  if (current.type === "none") {
    return { document: withBreak, caretOffset: start + 1 }
  }

  const nextPrefix =
    current.type === "bullet"
      ? BULLET_PREFIX
      : `${countPrecedingNumberedLines(runs, bounds.start) + 2}. `

  return {
    document: spliceText(withBreak, start + 1, 0, nextPrefix),
    caretOffset: start + 1 + nextPrefix.length,
  }
}

export function serializeToPlainText(runs: RTEDocument): string {
  return documentText(runs)
}

export function serializeToJson(runs: RTEDocument): string {
  return JSON.stringify(runs, null, 2)
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export function serializeToHtml(runs: RTEDocument): string {
  return runs
    .map(run => {
      if (run.text === "\n") return "<br />"

      let html = escapeHtml(run.text)
      if (run.format.includes("bold")) html = `<strong>${html}</strong>`
      if (run.format.includes("italic")) html = `<em>${html}</em>`
      if (run.format.includes("underline")) html = `<u>${html}</u>`
      if (run.format.includes("strikethrough")) html = `<s>${html}</s>`

      const styles: string[] = []
      if (run.fontFamily !== "inherit") styles.push(`font-family: ${run.fontFamily}`)
      if (run.fontSize !== "inherit") styles.push(`font-size: ${run.fontSize}`)
      if (run.color !== "inherit") styles.push(`color: ${run.color}`)
      if (run.markerColor !== "transparent") styles.push(`background-color: ${run.markerColor}`)
      if (run.format.includes("overline")) styles.push("text-decoration: overline")

      return styles.length > 0 ? `<span style="${styles.join("; ")}">${html}</span>` : html
    })
    .join("")
}

function isBrElement(node: Node): boolean {
  return node.nodeType === Node.ELEMENT_NODE && (node as Element).tagName === "BR"
}

function isCaretAnchor(node: Node): boolean {
  return node.nodeType === Node.ELEMENT_NODE && (node as Element).hasAttribute("data-rte-caret-anchor")
}

function isWithinCaretAnchor(node: Node): boolean {
  const element = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement
  return element ? element.closest("[data-rte-caret-anchor]") !== null : false
}

function unitLength(node: Node): number {
  if (isWithinCaretAnchor(node)) return 0
  if (node.nodeType === Node.TEXT_NODE) return (node as Text).data.length
  if (isBrElement(node)) return 1

  let sum = 0
  node.childNodes.forEach(child => {
    sum += unitLength(child)
  })
  return sum
}

function textOffsetOf(container: HTMLElement, node: Node, offset: number): number {
  if (node.nodeType === Node.TEXT_NODE) {
    if (isWithinCaretAnchor(node)) {
      let total = 0
      for (const child of Array.from(container.childNodes)) {
        if (isCaretAnchor(child)) break
        total += unitLength(child)
      }
      return total
    }

    let total = 0
    for (const child of Array.from(container.childNodes)) {
      if ((child as Node) === node.parentNode || child.contains(node)) {
        return total + offset
      }
      total += unitLength(child)
    }
    return total
  }

  const children = Array.from((node as Element).childNodes)
  let total = 0

  if (node !== container) {
    for (const sibling of Array.from(container.childNodes)) {
      if (sibling === node) break
      total += unitLength(sibling)
    }
  }

  for (const child of children.slice(0, offset)) {
    total += unitLength(child)
  }

  return total
}

export function getGlobalSelectionOffsets(container: HTMLElement): RTESelectionRange | null {
  const selection = window.getSelection()
  if (!selection || selection.rangeCount === 0) return null

  const range = selection.getRangeAt(0)
  if (!container.contains(range.startContainer) || !container.contains(range.endContainer)) {
    return null
  }

  const start = textOffsetOf(container, range.startContainer, range.startOffset)
  const end = textOffsetOf(container, range.endContainer, range.endOffset)
  return { start: Math.min(start, end), end: Math.max(start, end) }
}

function locate(container: HTMLElement, offset: number): { node: Node; offset: number } {
  const children = Array.from(container.childNodes)
  let consumed = 0

  for (let index = 0; index < children.length; index++) {
    const child = children[index]
    const length = unitLength(child)

    if (isBrElement(child)) {
      if (offset <= consumed) return { node: container, offset: index }
      if (offset <= consumed + 1) {
        const next = children[index + 1]
        if (next && isCaretAnchor(next) && next.firstChild) {
          return { node: next.firstChild, offset: 0 }
        }
        return { node: container, offset: index + 1 }
      }
      consumed += 1
      continue
    }

    const textNode = child.firstChild as Text | null
    if (textNode && offset <= consumed + length) {
      return { node: textNode, offset: offset - consumed }
    }
    consumed += length
  }

  return { node: container, offset: children.length }
}

type CaretPositionDocument = Document & {
  caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null
  caretRangeFromPoint?: (x: number, y: number) => Range | null
}

export function getOffsetFromPoint(container: HTMLElement, x: number, y: number): number | null {
  const doc = window.document as CaretPositionDocument

  if (doc.caretPositionFromPoint) {
    const position = doc.caretPositionFromPoint(x, y)
    if (!position || !container.contains(position.offsetNode)) return null
    return textOffsetOf(container, position.offsetNode, position.offset)
  }

  if (doc.caretRangeFromPoint) {
    const range = doc.caretRangeFromPoint(x, y)
    if (!range || !container.contains(range.startContainer)) return null
    return textOffsetOf(container, range.startContainer, range.startOffset)
  }

  return null
}

export function setGlobalSelectionOffsets(container: HTMLElement, start: number, end: number) {
  const selection = window.getSelection()
  if (!selection) return

  const range = window.document.createRange()
  const startPoint = locate(container, start)
  const endPoint = locate(container, end)

  range.setStart(startPoint.node, startPoint.offset)
  range.setEnd(endPoint.node, endPoint.offset)
  selection.removeAllRanges()
  selection.addRange(range)

}
