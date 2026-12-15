import React from 'react'
import Image from 'next/image'
import Button from '../../global/Button'
import styles from './caseSection.module.scss'

type Ticket = {
  tone: 'orange' | 'blue' | 'dark' | 'green'
  label: string
  value: React.ReactNode
  note: string
  // BRIEF -> FINAL ticket has a two-part label
  labelEnd?: string
}

const TICKETS: Ticket[] = [
  {
    tone: 'orange',
    label: 'Time',
    value: (
      <>
        1/10<sup>th</sup>
      </>
    ),
    note: 'of the time a shoot takes',
  },
  {
    tone: 'blue',
    label: 'Efficiency',
    value: (
      <>
        5<small>x</small>
      </>
    ),
    note: 'output per team',
  },
  {
    tone: 'dark',
    label: 'Cost',
    value: (
      <>
        1/3<sup>rd</sup>
      </>
    ),
    note: 'output per team',
  },
  {
    tone: 'green',
    label: 'Brief',
    labelEnd: 'Final',
    value: (
      <>
        25<small>min</small>
      </>
    ),
    note: 'not 2.5 days',
  },
]

const Arrow = () => (
  <svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true">
    <path d="M0 5h10M6 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
)

const CaseSection = () => {
  return (
    <section className={styles.cases}>
      <article className={styles.card}>
        <header className={styles.bar}>
          <i className={styles.dot} aria-hidden="true" />
          <span>Director.app - untitled_brief_01</span>
          <i className={styles.expand} aria-hidden="true" />
        </header>

        <div className={styles.body}>
          <div className={styles.copy}>
            <h2>Approved client quote, two to three lines, result inside.</h2>
            <p className={styles.meta}>[Client name] · [Category]</p>
            <Button href="/our-work" size="lg" variant="primary" className={styles.read}>
              Read case
            </Button>
          </div>

          {/* sprite of 8 frames, stepped with CSS so it moves smoothly without any fading */}
          <div className={styles.visual} role="img" aria-label="Animated gradient">
            <div className={styles.frames} />
            <Image className={styles.mark} src="/images/logo.webp" alt="" width={69} height={61} />
          </div>
        </div>
      </article>

      <ul className={styles.tickets}>
        {TICKETS.map((t) => (
          <li key={t.label} className={`${styles.ticket} ${styles[t.tone]}`}>
            <div className={styles.ticketBody}>
              <p className={styles.ticketLabel}>
                <span>{t.label}</span>
                {t.labelEnd && (
                  <>
                    <Arrow />
                    <span>{t.labelEnd}</span>
                  </>
                )}
              </p>
              <p className={styles.ticketValue}>{t.value}</p>
              <p className={styles.ticketNote}>{t.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CaseSection
