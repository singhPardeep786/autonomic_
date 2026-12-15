'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import styles from './footer.module.scss'

// decorative pixel squares: [x %, y %, tone] - fixed so server and client render the same
// tone: 1 = soft, 2 = brighter
const PIXELS: [number, number, 1 | 2][] = [
  [1.1, 11, 1], [1.1, 20, 2], [7, 11, 1], [4.1, 41, 1], [13.1, 28, 1], [13.1, 37, 2], [14.7, 37, 2],
  [22.5, 35, 1], [26.5, 12, 2], [26.5, 51, 1], [30.7, 22, 1], [37.2, 44, 1], [39.5, 8, 1], [41.1, 18, 2],
  [43.2, 18, 2], [49.6, 18, 1], [49.6, 44, 1], [46.1, 60, 1], [47.5, 70, 2], [47.5, 79, 2], [31.7, 70, 2],
  [31.7, 79, 2], [33.4, 79, 2], [55, 26, 2], [55, 35, 2], [56.9, 35, 2], [56.9, 85, 1], [60.5, 8, 1],
  [66.1, 8, 1], [60.5, 69, 1], [63.8, 44, 2], [65.7, 44, 2], [70.2, 26, 1], [68.8, 77, 2], [70.6, 77, 2],
  [72.3, 70, 2], [77.6, 51, 1], [76.4, 85, 1], [80.5, 10, 1], [82.2, 22, 2], [84, 22, 2],
  [82.2, 62, 1], [84.8, 77, 1], [89.5, 10, 1], [91.4, 27, 2], [91.4, 36, 2], [93.3, 36, 2], [93.3, 66, 1],
  [93.3, 75, 2], [95.3, 75, 2], [95.3, 12, 1], [95.3, 49, 1],
]

const GAME_SECONDS = 25
const TARGETS = 4
const BEST_KEY = 'autonomic-best'

type Target = { id: number; x: number; y: number } // x / y in % of the play area
type Phase = 'idle' | 'run'

const pad = (n: number) => String(n).padStart(3, '0')
const rand = (a: number, b: number) => a + Math.random() * (b - a)

const FooterGame = () => {
  const boxRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const pacRef = useRef<HTMLDivElement>(null)

  const [phase, setPhase] = useState<Phase>('idle')
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const [time, setTime] = useState(GAME_SECONDS)
  const [targets, setTargets] = useState<Target[]>([])

  // everything the frame loop touches lives in refs, so React does not re-render every frame
  const game = useRef({
    phase: 'idle' as Phase,
    x: 0,
    y: 0,
    dx: 1,
    dy: 0,
    face: 1, // 1 = facing right, -1 = left
    angle: 0,
    targets: [] as Target[],
    score: 0,
    left: GAME_SECONDS,
    visible: false,
    nextId: 1,
  })

  // the small pacman rests at the end of the logo while nobody is playing
  const parkPac = useCallback(() => {
    const box = boxRef.current
    const logo = logoRef.current
    const pac = pacRef.current
    if (!box || !logo || !pac) return
    const b = box.getBoundingClientRect()
    const l = logo.getBoundingClientRect()
    const g = game.current
    g.x = l.right - b.left + 20
    g.y = l.top - b.top + l.height / 2
    g.face = 1
    g.angle = 0
    pac.style.transform = `translate(${g.x - pac.offsetWidth / 2}px, ${g.y - pac.offsetHeight / 2}px) scale(0.26)`
  }, [])

  useEffect(() => {
    parkPac()
    // the saved best score only exists in the browser, so it is read after hydration
    const stored = Number(window.localStorage.getItem(BEST_KEY))
    const id = window.setTimeout(() => stored > 0 && setBest(stored), 0)
    window.addEventListener('resize', parkPac)
    return () => {
      window.clearTimeout(id)
      window.removeEventListener('resize', parkPac)
    }
  }, [parkPac])

  const spawn = useCallback((): Target => {
    const g = game.current
    return { id: g.nextId++, x: rand(5, 95), y: rand(14, 86) }
  }, [])

  const stop = useCallback(() => {
    const g = game.current
    if (g.phase !== 'run') return
    g.phase = 'idle'
    setPhase('idle')
    setTargets([])
    g.targets = []
    setBest((prev) => {
      const next = Math.max(prev, g.score)
      window.localStorage.setItem(BEST_KEY, String(next))
      return next
    })
    parkPac()
  }, [parkPac])

  const start = useCallback(() => {
    const g = game.current
    if (g.phase === 'run') return
    const box = boxRef.current
    if (!box) return
    g.phase = 'run'
    g.score = 0
    g.left = GAME_SECONDS
    g.dx = 1
    g.dy = 0
    g.targets = Array.from({ length: TARGETS }, spawn)
    setPhase('run')
    setScore(0)
    setTime(GAME_SECONDS)
    setTargets(g.targets)
  }, [spawn])

  // is the play area on screen? (keys only start the game while it is)
  useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const io = new IntersectionObserver(([e]) => (game.current.visible = e.intersectionRatio > 0.6), {
      threshold: [0, 0.6, 1],
    })
    io.observe(box)
    return () => io.disconnect()
  }, [])

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const g = game.current
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (e.metaKey || e.ctrlKey || e.altKey) return

      if (g.phase === 'idle') {
        if (g.visible && e.key !== 'Tab' && e.key !== 'Shift') {
          e.preventDefault()
          start()
        }
        return
      }
      const k = e.key.toLowerCase()
      const dirs: Record<string, [number, number]> = {
        arrowleft: [-1, 0], a: [-1, 0],
        arrowright: [1, 0], d: [1, 0],
        arrowup: [0, -1], w: [0, -1],
        arrowdown: [0, 1], s: [0, 1],
      }
      if (k === 'escape') return stop()
      const d = dirs[k]
      if (d) {
        e.preventDefault()
        g.dx = d[0]
        g.dy = d[1]
        if (d[0] !== 0) g.face = d[0]
        g.angle = d[0] !== 0 ? 0 : d[1] * 90 * g.face
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [start, stop])

  // frame loop
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    let secondTick = 0

    const frame = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000
      last = now
      const g = game.current
      const box = boxRef.current
      const pac = pacRef.current

      if (g.phase === 'run' && box && pac) {
        const w = box.clientWidth
        const h = box.clientHeight
        const size = pac.offsetWidth
        const speed = Math.max(w * 0.3, 280)

        // first frame of a run: start from the logo, then roam
        if (g.x === 0 && g.y === 0) {
          g.x = w * 0.5
          g.y = h * 0.5
        }

        // keyboard only: keeps going in the last direction pressed (arrow keys or WASD)
        g.x += g.dx * speed * dt
        g.y += g.dy * speed * dt
        g.x = Math.min(w - size / 2, Math.max(size / 2, g.x))
        g.y = Math.min(h - size / 2, Math.max(size / 2, g.y))

        pac.style.transform = `translate(${g.x - size / 2}px, ${g.y - size / 2}px) rotate(${g.angle}deg) scaleX(${g.face})`

        // eat
        let ate = false
        g.targets = g.targets.map((t) => {
          const tx = (t.x / 100) * w
          const ty = (t.y / 100) * h
          if (Math.hypot(tx - g.x, ty - g.y) < size * 0.55) {
            ate = true
            g.score += 1
            return spawn()
          }
          return t
        })
        if (ate) {
          setScore(g.score)
          setTargets(g.targets)
        }

        g.left -= dt
        secondTick += dt
        if (secondTick >= 1) {
          secondTick = 0
          setTime(Math.max(0, Math.ceil(g.left)))
        }
        if (g.left <= 0) stop()
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [spawn, stop])

  const running = phase === 'run'

  return (
    <div
      ref={boxRef}
      className={`${styles.brand} ${running ? styles.playing : ''}`}
    >
      <div className={styles.pixels} aria-hidden>
        {PIXELS.map(([x, y, tone], i) => (
          <span
            key={i}
            className={`${styles.px} ${tone === 2 ? styles.pxHi : ''}`}
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i * 0.37) % 4}s` }}
          />
        ))}
        {/* the orange pixel that waits for pacman when no game is running */}
        {!running && <span className={`${styles.px} ${styles.pxOrange}`} style={{ left: '74.5%', top: '14%' }} />}
        {targets.map((t) => (
          <span key={t.id} className={`${styles.px} ${styles.pxOrange}`} style={{ left: `${t.x}%`, top: `${t.y}%` }} />
        ))}
      </div>

      <div ref={logoRef} className={styles.logo}>
        <Image src="/images/logo-white.webp" alt="Autonomic" width={647} height={127} />
      </div>

      <div ref={pacRef} className={`${styles.pac} ${running ? styles.pacRun : ''}`} aria-hidden />
      {!running && <span className={styles.dots} aria-hidden />}

      <p className={styles.hudL}>Score {pad(score)}</p>
      {(best > 0 || running) && <p className={styles.hudR}>Best {pad(Math.max(best, score))}</p>}
      {running && <p className={styles.hudC}>Time {String(time).padStart(2, '0')}</p>}
      {!running && (
        <p className={styles.press}>
          ▶ Press any key · Arrows / WASD
        </p>
      )}
    </div>
  )
}

export default FooterGame
