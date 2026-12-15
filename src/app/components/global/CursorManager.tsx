"use client"

import { useEffect } from 'react'

const CLICKABLE = 'a, button, select, label, summary, input, textarea, [role="button"]'

type CaretDoc = Document & {
  caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node } | null
  caretRangeFromPoint?: (x: number, y: number) => Range | null
}

// true only when the pointer is actually on top of rendered text (not just inside a text block)
const isOverText = (x: number, y: number) => {
  const doc = document as CaretDoc
  const node = doc.caretPositionFromPoint
    ? doc.caretPositionFromPoint(x, y)?.offsetNode
    : doc.caretRangeFromPoint?.(x, y)?.startContainer
  if (!node || node.nodeType !== Node.TEXT_NODE) return false
  if (node.parentElement?.closest(CLICKABLE)) return false

  const range = document.createRange()
  range.selectNodeContents(node)
  for (const r of Array.from(range.getClientRects())) {
    if (x >= r.left - 1 && x <= r.right + 1 && y >= r.top && y <= r.bottom) return true
  }
  return false
}

/** Switches the pixel text cursor on/off (html[data-over-text]) depending on what is under the mouse. */
const CursorManager = () => {
  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    let x = 0
    let y = 0

    const update = () => {
      frame = 0
      if (isOverText(x, y)) root.setAttribute('data-over-text', '')
      else root.removeAttribute('data-over-text')
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onLeave = () => root.removeAttribute('data-over-text')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
      root.removeAttribute('data-over-text')
    }
  }, [])

  return null
}

export default CursorManager
