'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Button from '../../global/Button'
import styles from './scatterSection.module.scss'

// Layout is taken from the design (1760 x 856): src, intrinsic size, x/y of the top-left corner, display width.
const W = 1760
const H = 856
const D = '/images/homepage_imgs/'
type Item = [src: string, iw: number, ih: number, x: number, y: number, w: number]

const ITEMS: Item[] = [
  // left side
  ['cta-brain-rainbow', 118, 87, 88, 100, 72],
  ['cta-brain-neon', 163, 160, 60, 168, 100],
  ['cta-gameboy', 344, 392, 295, 96, 210],
  ['cta-brain-poppies-a', 272, 208, 520, 95, 167],
  ['cta-brain-gameboy-sm', 104, 104, 20, 348, 80],
  ['cta-brain-coral', 396, 270, 118, 348, 242],
  ['cta-brain-aqua', 216, 270, 373, 348, 107],
  ['cta-brain-lime-a', 202, 202, 50, 576, 122],
  ['cta-brain-collage', 294, 290, 187, 523, 181],
  ['cta-brain-dark', 152, 112, 387, 523, 93],
  ['cta-brain-sunset', 214, 312, 383, 608, 131],
  ['cta-brain-fluffy', 195, 160, 529, 700, 119],
  ['cta-ear-green', 126, 122, 225, 730, 76],
  // right side
  ['cta-brain-rainbow', 118, 87, 1060, 95, 73],
  ['cta-brain-zebra', 198, 204, 1146, 95, 119],
  ['cta-banana-glass', 344, 392, 1281, 95, 211],
  ['cta-brain-poppies-b', 272, 208, 1507, 95, 166],
  ['cta-brain-collage', 294, 290, 1668, 227, 72],
  ['cta-doodles', 248, 104, 1508, 288, 148],
  ['cta-brain-gameboy-lg', 132, 132, 1282, 350, 63],
  ['cta-brain-aqua-lg', 181, 218, 1360, 348, 132],
  ['cta-banana-green', 232, 208, 1507, 376, 143],
  ['cta-brain-dark', 152, 112, 1371, 523, 93],
  ['cta-brain-neon', 163, 160, 1516, 522, 100],
  ['cta-brain-gameboy-sm', 104, 104, 1674, 614, 81],
  ['cta-brain-jelly', 140, 148, 1268, 558, 86],
  ['cta-brain-lime-b', 202, 202, 1129, 648, 124],
  ['cta-brain-glass', 140, 130, 1268, 692, 86],
  ['cta-brain-sunset', 214, 312, 1370, 608, 131],
  ['cta-ear-yellow', 166, 162, 1516, 700, 101],
]

// where everything gathers before the scroll scatters it: right around the headline
const CX = W / 2
const CY = 430
const GATHER = 0.55 // how much of the way to the centre each picture starts (lower = already more spread out)

const clamp = (n: number) => Math.min(1, Math.max(0, n))

const ScatterSection = () => {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let target = 0
    let current = reduce ? 1 : 0
    let raf = 0

    const measure = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // starts once the top of the section is 70% of the way down the screen,
      // and is fully scattered once the whole section is in view (its bottom meets the screen bottom)
      const start = vh * 0.7
      const end = Math.max(0, vh - r.height)
      target = reduce ? 1 : clamp((start - r.top) / Math.max(1, start - end))
    }

    const tick = () => {
      current += (target - current) * 0.1 // eases the scroll so the scatter feels smooth
      if (Math.abs(target - current) < 0.0005) current = target
      el.style.setProperty('--p', current.toFixed(4))
      raf = requestAnimationFrame(tick)
    }

    measure()
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={ref} className={styles.scatter}>

      <div className={styles.pics} aria-hidden>
        {ITEMS.map(([src, iw, ih, x, y, w], i) => {
          const dx = ((CX - (x + w / 2)) / W) * 100 * GATHER
          const dy = ((CY - (y + (w * ih) / iw / 2)) / W) * 100 * GATHER
          return (
            <Image
              key={i}
              src={`${D}${src}.webp`}
              alt=""
              width={iw}
              height={ih}
              sizes="14vw"
              className={styles.pic}
              style={
                {
                  left: `${(x / W) * 100}%`,
                  top: `${(y / H) * 100}%`,
                  width: `${(w / W) * 100}%`,
                  '--dx': `${dx}cqw`,
                  '--dy': `${dy}cqw`,
                } as React.CSSProperties
              }
            />
          )
        })}
        {/* the orange eye tile */}
        <Image
          src={`${D}eye-1.webp`}
          alt=""
          width={264}
          height={257}
          sizes="5vw"
          className={styles.pic}
          style={
            {
              left: `${(1043 / W) * 100}%`,
              top: `${(762 / H) * 100}%`,
              width: `${(76 / W) * 100}%`,
              '--dx': `${((CX - (1043 + 38)) / W) * 100 * GATHER}cqw`,
              '--dy': `${((CY - (762 + 37)) / W) * 100 * GATHER}cqw`,
            } as React.CSSProperties
          }
        />
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>
          Your next linking is <em>one link away.</em>
        </h2>

        <div className={styles.field}>
          <input type="text" placeholder="Tell us about your brand" aria-label="Tell us about your brand" />
          <Link href="/contact" prefetch={false} className={styles.make}>
            Make creatives
          </Link>
        </div>

        <div className={styles.actions}>
          <Button href="/contact" size="lg" variant="primary">
            Request a quote
          </Button>
          <Button href="/contact" size="lg">
            Book a demo
          </Button>
        </div>
      </div>
    </section>
  )
}

export default ScatterSection
