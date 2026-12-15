'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import styles from './loader.module.scss'

const CELL = 56 // px, keep in sync with the stylesheet
const BUILD_MS = 1900 // squares grow in from the four sides until the screen is covered
const LOGO_HOLD_MS = 1300 // minimum time the logo stays
const OUT_MS = 1200 // squares retreat to the four sides again

export const LOADED_EVENT = 'autonomic:loaded'

type Phase = 'build' | 'logo' | 'out' | 'done'

const PHASE_CLASS: Record<Phase, string> = {
  build: styles.isBuild,
  logo: styles.isLogo,
  out: styles.isOut,
  done: '',
}

// stable pseudo-random number in [0, 1) for a given index (no Math.random while rendering,
// and no visible diagonal pattern like a plain modulo would give)
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

type Grid = { cols: number; rows: number }

const Loader = () => {
  const [phase, setPhase] = useState<Phase>('build')
  const [grid, setGrid] = useState<Grid | null>(null)

  // size of the square grid, measured once in the browser
  useEffect(() => {
    const id = window.setTimeout(
      () =>
        setGrid({
          cols: Math.max(1, Math.floor(window.innerWidth / CELL)),
          rows: Math.ceil(window.innerHeight / CELL),
        }),
      0
    )
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.loading = 'true'
    document.body.style.overflow = 'hidden'

    const timers: number[] = []
    // the squares are gone: now the page content scales down into place
    const finish = () => {
      document.body.style.overflow = ''
      delete document.documentElement.dataset.loading
      window.dispatchEvent(new Event(LOADED_EVENT))
      setPhase('done')
    }
    // the way out starts when the build + logo are done AND the page has really loaded
    const leave = () => {
      setPhase('out')
      timers.push(window.setTimeout(finish, OUT_MS))
    }
    const ready = () => {
      if (document.readyState === 'complete') leave()
      else window.addEventListener('load', leave, { once: true })
    }

    timers.push(window.setTimeout(() => setPhase('logo'), BUILD_MS))
    timers.push(window.setTimeout(ready, BUILD_MS + LOGO_HOLD_MS))

    return () => {
      timers.forEach(window.clearTimeout)
      window.removeEventListener('load', leave)
      delete document.documentElement.dataset.loading
      document.body.style.overflow = ''
    }
  }, [])

  if (phase === 'done') return null

  const cells: React.ReactNode[] = []
  if (grid) {
    const { cols, rows } = grid
    // distance from the middle of the screen, 0 (centre) .. 1 (corner)
    const maxR = Math.hypot(cols / 2, rows / 2)
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c
        const fromCentre = Math.min(1, Math.hypot(c + 0.5 - cols / 2, r + 0.5 - rows / 2) / maxR)
        // distance from the nearest edge, 0 (border) .. 1 (middle)
        const fromEdge = Math.min(c, cols - 1 - c, r, rows - 1 - r) / Math.max(1, Math.min(cols, rows) / 2)
        const edge = Math.min(1, fromEdge)
        // build: border squares first, the centre is the last one to fill
        const inMs = edge * (BUILD_MS - 650) + rnd(i) * 300
        // reverse: starts exactly where the build ended (the centre) and runs back out to the border
        const outMs = fromCentre * (OUT_MS - 450) + rnd(i + 401) * 250
        cells.push(
          <span
            key={i}
            className={`${styles.cell} ${rnd(i + 77) > 0.82 ? styles.cellHi : ''}`}
            style={{ '--in': `${inMs.toFixed(0)}ms`, '--out': `${outMs.toFixed(0)}ms` } as React.CSSProperties}
          />
        )
      }
    }
  }

  return (
    <div className={`${styles.loader} ${PHASE_CLASS[phase]}`} role="status" aria-label="Loading">
      <div className={styles.grid} style={grid ? { gridTemplateColumns: `repeat(${grid.cols}, 1fr)` } : undefined} aria-hidden>
        {cells}
      </div>

      <div className={styles.logo}>
        <Image src="/images/logo-white.webp" alt="Autonomic" width={647} height={127} priority />
      </div>
    </div>
  )
}

export default Loader
