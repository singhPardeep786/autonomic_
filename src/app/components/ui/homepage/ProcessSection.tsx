'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import styles from './processSection.module.scss'

const TABS = [
  {
    label: 'Analyse',
    meta: '2D · Sketch',
    img: '/images/homepage_imgs/tab-analyse.webp',
    caption: 'Scrape listing · map competitors · mine reviews · every source read before a pixel is drawn',
  },
  {
    label: 'Recreate',
    meta: '2.5D · Pixel',
    img: '/images/homepage_imgs/tab-recreate.webp',
    caption: 'Draft strategy · reco engine · copy matrix · the brief turns into a plan the whole team can edit',
  },
  {
    label: 'Create',
    meta: '3D · Render',
    img: '/images/homepage_imgs/tab-create.webp',
    caption:
      'Up to four variants render at once · resumable, with retry · delta-aware prompts · human gate before anything ships',
  },
] as const

const ProcessSection = () => {
  const [active, setActive] = useState(0)
  const [hover, setHover] = useState<number | null>(null)

  return (
    <section className={styles.process}>
      <h2 className={styles.title}>
        Sketch. Pixel. <em>Render.</em>
      </h2>

      <div className={styles.tabs} role="tablist" onMouseLeave={() => setHover(null)}>
        {/* sliding highlight that follows the hovered tab */}
        <span
          className={`${styles.hoverBox} ${hover !== null ? styles.hoverOn : ''}`}
          style={{ '--i': hover ?? active } as React.CSSProperties}
          aria-hidden
        />
        {/* sliding highlight of the active tab */}
        <span className={styles.activeBox} style={{ '--i': active } as React.CSSProperties} aria-hidden>
          <i key={active} className={styles.line} />
        </span>

        {TABS.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={active === i}
            className={`${styles.tab} ${active === i ? styles.tabActive : ''}`}
            onClick={() => setActive(i)}
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
          >
            <span className={styles.tabName}>{t.label}</span>
            <span className={styles.tabMeta}>{t.meta}</span>
          </button>
        ))}
      </div>

      {/* all three stay mounted so switching is instant */}
      <div className={styles.shot}>
        {TABS.map((t, i) => (
          <Image
            key={t.label}
            src={t.img}
            alt={`${t.label} step of the Commerce Studio workflow`}
            width={2408}
            height={1008}
            sizes="(max-width: 1200px) 100vw, 1100px"
            className={active === i ? styles.shotOn : styles.shotOff}
            loading="eager"
          />
        ))}
      </div>

      <p className={styles.caption}>{TABS[active].caption}</p>
    </section>
  )
}

export default ProcessSection
