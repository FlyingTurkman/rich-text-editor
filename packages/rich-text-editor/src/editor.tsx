import * as React from 'react'
import type { RichTextEditorProps } from './types'

export const RichTextEditor = React.forwardRef<
  HTMLDivElement,
  RichTextEditorProps
>((props, ref) => {
  const { value, onChange, ...rest } = props

  return <div ref={ref} contentEditable suppressContentEditableWarning {...rest} />
})

RichTextEditor.displayName = 'RichTextEditor'
