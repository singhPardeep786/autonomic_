'use client'

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Button from '../../global/Button'
import styles from './gallerySection.module.scss'

const TABS = ['All', 'PDP', 'A+', 'Ads', 'Social', 'Reel', 'Beauty', 'Home', 'Fashion', 'Electronics']

const IMAGES = Array.from({ length: 10 }, (_, i) => `/images/homepage_imgs/gallery-${String(i + 1).padStart(2, '0')}.webp`)

const SPEED = 30 // px per second of autoplay

const GallerySection = () => {
  const boxRef = useRef<HTMLDivElement>(null)
  const scrollPos = useRef(0)
  const paused = useRef(false)
  const drag = useRef<{ y: number; top: number } | null>(null)

  const [tab, setTab] = useState(0)
  const tabsRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, w: 0 })

  // autoplay: the box scrolls itself; hovering pauses it and hands the scroll to the user
  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000
      last = now
      if (!paused.current) {
        scrollPos.current += SPEED * dt
        const half = box.scrollHeight / 2
        if (scrollPos.current >= half) scrollPos.current -= half
        box.scrollTop = scrollPos.current
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // new tab -> start again from the top
  useLayoutEffect(() => {
    scrollPos.current = 0
    if (boxRef.current) boxRef.current.scrollTop = 0
  }, [tab])

  // manual scroll (wheel / drag): keep the loop seamless and remember where we are
  const onScroll = () => {
    const box = boxRef.current
    if (!box || !paused.current) return
    const half = box.scrollHeight / 2
    if (box.scrollTop >= half) box.scrollTop -= half
    else if (box.scrollTop <= 0) box.scrollTop += half
    scrollPos.current = box.scrollTop
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !boxRef.current) return
    drag.current = { y: e.clientY, top: boxRef.current.scrollTop }
    boxRef.current.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current || !boxRef.current) return
    boxRef.current.scrollTop = drag.current.top - (e.clientY - drag.current.y)
  }
  const endDrag = () => {
    drag.current = null
  }

  // the white "active" plate slides to the selected tab
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabsRef.current?.querySelectorAll<HTMLElement>('button')[tab]
      if (el) setPos({ x: el.offsetLeft, w: el.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [tab])

  // each tab shows the same set in a different order
  const shift = (tab * 3) % IMAGES.length
  const cards = [...IMAGES.slice(shift), ...IMAGES.slice(0, shift)]

  return (
    <section className={styles.gallery}>
      <h2 className={styles.title}>
        Every image came out of <em>Commerce Studio.</em>
      </h2>

      <div className={styles.wrap}>
        <div className={styles.tabs} role="tablist" ref={tabsRef}>
          <span
            className={styles.plate}
            style={{ transform: `translateX(${pos.x}px)`, width: pos.w }}
            aria-hidden
          />
          {TABS.map((t, i) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === i}
              className={`${styles.tab} ${tab === i ? styles.tabOn : ''}`}
              onClick={() => setTab(i)}
            >
              <span>{t}</span>
            </button>
          ))}
        </div>

        <div
          className={styles.box}
          ref={boxRef}
          onMouseEnter={() => {
            paused.current = true
            scrollPos.current = boxRef.current?.scrollTop ?? 0
          }}
          onMouseLeave={() => {
            paused.current = false
            drag.current = null
          }}
          onScroll={onScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {/* remounted on tab change so the cards slide in again one by one */}
          <div key={tab} className={styles.track}>
            {[0, 1].map((copy) => (
              <ul key={copy} className={styles.grid} aria-hidden={copy === 1 || undefined}>
                {cards.map((src, i) => (
                  <li key={src} className={styles.card} style={{ '--n': i } as React.CSSProperties}>
                    <div
                      className={styles.tilt}
                      onPointerMove={(e) => {
                        if (e.pointerType !== 'mouse') return
                        const el = e.currentTarget
                        const r = el.getBoundingClientRect()
                        const px = (e.clientX - r.left) / r.width - 0.5
                        const py = (e.clientY - r.top) / r.height - 0.5
                        el.style.setProperty('--ry', `${px * 14}deg`)
                        el.style.setProperty('--rx', `${-py * 14}deg`)
                      }}
                      onPointerLeave={(e) => {
                        e.currentTarget.style.setProperty('--rx', '0deg')
                        e.currentTarget.style.setProperty('--ry', '0deg')
                      }}
                    >
                      <Image
                        src={src}
                        alt=""
                        width={509}
                        height={635}
                        sizes="(max-width: 767px) 50vw, 20vw"
                        draggable={false}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className={styles.cta}>
          <p>Tell us about your brand.</p>
          <div className={styles.ctaBtns}>
            <Button href="/contact" size="sm">
              Request a quote
            </Button>
            <Button href="/contact" size="sm">
              Book a demo
              <svg width="13" height="12" viewBox="0 0 13 12" fill="none" aria-hidden>
                <path
                  d="M6.47619 11.5476L5.25 10.3333L8.92262 6.66071L0 6.66071L0 4.88691L8.92262 4.88691L5.25 1.22024L6.47619 0L12.25 5.77381L6.47619 11.5476Z"
                  fill="currentColor"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GallerySection
