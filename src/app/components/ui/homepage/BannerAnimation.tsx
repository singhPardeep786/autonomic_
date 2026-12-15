'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import styles from './bannerAnimation.module.scss'
import { LOADED_EVENT } from '../../global/Loader'

const IMG = '/images/homepage_imgs'

type Phase = 'typing' | 'brains' | 'gather' | 'scatter' | 'eye'

// brains change one after another, the last entry is the first eye frame
const FRAMES = [
  { src: `${IMG}/brain-sketch.webp`, w: 720, h: 480, alt: 'Illustrated brain' },
  { src: `${IMG}/brain-orange.webp`, w: 880, h: 492, alt: 'Orange brain' },
  { src: `${IMG}/brain-grid.webp`, w: 616, h: 606, alt: 'Neon brain on a grid' },
  { src: `${IMG}/brain-gameboy.webp`, w: 842, h: 564, alt: 'Brain wearing a handheld console' },
  { src: `${IMG}/brain-neural.webp`, w: 1536, h: 1024, alt: 'Brain with a glowing neural pathway' },
  { src: `${IMG}/eye-1.webp`, w: 264, h: 257, alt: 'Eye' },
]
const LAST_BRAIN = FRAMES.length - 2
const EYE_FRAME = FRAMES.length - 1

// looking around, order feels like a natural glance
const EYES = [1, 3, 4, 2].map((n) => `${IMG}/eye-${n}.webp`)

const TYPED_TEXT = 'waiting for a brief'

// timings (ms) - kept slow on purpose so the sequence feels calm
const TYPE_SPEED = 95
const TYPE_HOLD = 1100
const FLIP_HOLD = 1500
const GATHER_TIME = 1700 // pieces sit bunched behind the neural brain
const SCATTER_TIME = 2600 // pieces fly out, brain slides down and fades
const EYE_SWAP = 1900

type Float = {
  id: string
  src?: string
  w0: number
  h0: number
  l: number // left, % of banner
  t: number // top, % of banner
  w: number // width, % of banner width
  m?: { l: number; t: number; w: number } | 'hide' // mobile override
  chips?: string[]
  tag?: boolean
}

const FLOATS: Float[] = [
  { id: 'globe', src: `${IMG}/float-globe.webp`, w0: 140, h0: 152, l: 14, t: 15.5, w: 4.3, m: { l: 8, t: 15, w: 12 } },
  { id: 'canvas', src: `${IMG}/float-canvas-menu.svg`, w0: 116, h0: 126, l: 18.8, t: 22, w: 8.4, m: 'hide' },
  { id: 'seedance', src: `${IMG}/float-seedance.webp`, w0: 477, h0: 52, l: 44.7, t: 23.5, w: 16, m: { l: 28, t: 20, w: 44 } },
  { id: 'marker', src: `${IMG}/float-marker.webp`, w0: 362, h0: 96, l: 66.5, t: 24.5, w: 12.6, m: 'hide' },
  { id: 'brand', src: `${IMG}/float-brand-menu.svg`, w0: 127, h0: 156, l: 79, t: 18.5, w: 8.8, m: { l: 70, t: 14, w: 24 } },
  { id: 'chips', chips: ['Product intake', 'Scrape listing', 'Mine reviews'], w0: 1, h0: 1, l: 6.5, t: 49.2, w: 0, m: 'hide' },
  { id: 'brief', src: `${IMG}/float-brief.webp`, w0: 544, h0: 385, l: 6.9, t: 61.5, w: 19, m: { l: 4, t: 64, w: 48 } },
  { id: 'director', src: `${IMG}/float-director.webp`, w0: 881, h0: 578, l: 69.5, t: 63, w: 35, tag: true, m: { l: 54, t: 74, w: 70 } },
]

const BannerAnimation = () => {
  const [phase, setPhase] = useState<Phase>('typing')
  // the page loader covers the banner first - the typing starts when it is gone
  const [ready, setReady] = useState(false)
  const [typed, setTyped] = useState(0)
  const [index, setIndex] = useState(0) // current frame
  const [eyes, setEyes] = useState({ cur: 0, prev: -1 })

  useEffect(() => {
    if (!document.documentElement.dataset.loading) {
      const id = window.setTimeout(() => setReady(true), 0)
      return () => window.clearTimeout(id)
    }
    const on = () => setReady(true)
    window.addEventListener(LOADED_EVENT, on, { once: true })
    return () => window.removeEventListener(LOADED_EVENT, on)
  }, [])

  // 1. typewriter
  useEffect(() => {
    if (!ready || phase !== 'typing') return
    if (typed < TYPED_TEXT.length) {
      const id = setTimeout(() => setTyped((n) => n + 1), TYPE_SPEED)
      return () => clearTimeout(id)
    }
    const id = setTimeout(() => setPhase('brains'), TYPE_HOLD)
    return () => clearTimeout(id)
  }, [ready, phase, typed])

  // 2. brains change -> pieces gather behind the neural brain -> scatter (brain slides down + fades) -> eye
  useEffect(() => {
    let delay: number
    let next: () => void
    if (phase === 'brains') {
      delay = FLIP_HOLD
      next = () => {
        setIndex(index + 1)
        // the neural brain just appeared: start gathering the pieces behind it
        if (index + 1 === LAST_BRAIN) setPhase('gather')
      }
    } else if (phase === 'gather') {
      delay = GATHER_TIME
      next = () => setPhase('scatter')
    } else if (phase === 'scatter') {
      delay = SCATTER_TIME
      next = () => setPhase('eye')
    } else {
      return
    }
    const id = setTimeout(next, delay)
    return () => clearTimeout(id)
  }, [phase, index])

  // 3. eye keeps glancing around
  useEffect(() => {
    if (phase !== 'eye') return
    const id = setInterval(
      () => setEyes((s) => ({ cur: (s.cur + 1) % EYES.length, prev: s.cur })),
      EYE_SWAP
    )
    return () => clearInterval(id)
  }, [phase])

  const showBrain = phase !== 'typing'
  const gathered = phase === 'gather' || phase === 'scatter' || phase === 'eye'
  const scattered = phase === 'scatter' || phase === 'eye'
  const docked = scattered
  const isEye = phase === 'eye'

  return (
    <div className={styles.stage} data-phase={phase}>
      {/* typewriter */}
      <p className={`${styles.typed} ${showBrain ? styles.typedOut : ''}`} aria-live="polite">
        <span>{TYPED_TEXT.slice(0, typed)}</span>
        <span className={styles.caret} aria-hidden="true">_</span>
      </p>

      {/* pieces: first bunched behind the brain, then all scatter together */}
      <div className={`${styles.floats} ${gathered ? styles.floatsGather : ''} ${scattered ? styles.floatsOn : ''}`} aria-hidden="true">
        {FLOATS.map((f, i) => {
          const style = {
            '--l': f.l,
            '--t': f.t,
            '--w': f.w,
            '--lm': typeof f.m === 'object' ? f.m.l : f.l,
            '--tm': typeof f.m === 'object' ? f.m.t : f.t,
            '--wm': typeof f.m === 'object' ? f.m.w : f.w,
            '--rot': `${i % 2 ? 8 : -8}deg`,
          } as React.CSSProperties
          return (
            <div
              key={f.id}
              className={`${styles.float} ${f.chips ? styles.chips : ''} ${f.m === 'hide' ? styles.hideMobile : ''}`}
              style={style}
            >
              {f.chips ? (
                f.chips.map((c) => <span key={c}>{c}</span>)
              ) : (
                <>
                  <Image
                    src={f.src!}
                    alt=""
                    width={f.w0}
                    height={f.h0}
                    sizes="(max-width: 767px) 70vw, 36vw"
                  />
                  {f.tag && (
                    <span className={`${styles.label} ${styles.labelBlue}`}>Creative agent</span>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>

      {/* headline, revealed while the pieces scatter */}
      <div className={`${styles.copy} ${scattered ? styles.copyOn : ''}`}>
        <h1>
          Art made by machines,
          <br />
          <em>directed</em> by people.
        </h1>
        <p>
          We make <em>AI+ content</em> for brands that care how it looks.
        </p>
      </div>

      {/* the brain / eye slot: slides to the bottom while the brain fades, then the eye takes over */}
      {showBrain && (
        <div className={`${styles.slot} ${docked ? styles.slotDocked : ''}`}>
          <div className={styles.slotInner}>
            <div className={`${styles.frames} ${docked ? styles.brainOut : ''}`}>
              {FRAMES.slice(0, EYE_FRAME).map((f, i) => (
                <Image
                  key={f.src}
                  src={f.src}
                  alt={i === index ? f.alt : ''}
                  width={f.w}
                  height={f.h}
                  sizes="(max-width: 767px) 55vw, 24vw"
                  priority
                  className={i === index ? styles.on : undefined}
                />
              ))}
            </div>

            {/* eyes are always mounted (preloaded); the next one is wiped in over the previous, no fading */}
            <div className={styles.frames}>
              {EYES.map((src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt={isEye && i === eyes.cur ? 'Eye looking around' : ''}
                  width={264}
                  height={257}
                  sizes="(max-width: 767px) 30vw, 12vw"
                  priority
                  className={isEye && i === eyes.cur ? styles.eyeOn : isEye && i === eyes.prev ? styles.eyePrev : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* unscaled layer that sits where the slot docks: eye tags */}
      {showBrain && (
        <div className={styles.dock} aria-hidden="true">
          <span className={`${styles.label} ${styles.labelTeal} ${styles.labelTop} ${isEye ? styles.labelShow : ''}`}>
            automate_tasks()
          </span>
          <span className={`${styles.label} ${styles.labelTeal} ${styles.labelBottom} ${isEye ? styles.labelShow : ''}`}>
            p&quot;seeing(!)pop\heroes&quot;
          </span>
        </div>
      )}
    </div>
  )
}

export default BannerAnimation
