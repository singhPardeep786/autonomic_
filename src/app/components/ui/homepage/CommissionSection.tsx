import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Button from '../../global/Button'
import styles from './commissionSection.module.scss'

const COMMISSIONS = [
  {
    tone: 'green',
    tag: 'Commission I · Ongoing',
    title: 'Ongoing content partner',
    text: 'For houses with a steady rhythm of launches, seasons and SKUs.',
    img: '/images/homepage_imgs/commission-ongoing.webp',
    size: [1363, 1733],
  },
  {
    tone: 'blue',
    tag: 'Commission II · Campaign',
    title: 'Campaign or brief',
    text: 'For a launch, a season or one hero moment.',
    img: '/images/homepage_imgs/commission-campaign.webp',
    size: [1580, 1656],
  },
  {
    tone: 'purple',
    tag: 'Commission III · Project',
    title: 'Single service',
    text: 'One deliverable, made to a director’s standard.',
    img: '/images/homepage_imgs/commission-project.webp',
    size: [1271, 1642],
  },
] as const

// pixel "expand window" icon
const Expand = () => (
  <svg className={styles.expand} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
    <rect width="12.53" height="12.5263" fill="white" />
    <path d="M0.330239 0.330239H12.1988V12.1961H0.330239V0.330239Z" strokeWidth="0.660478" stroke="#1E1E1E" />
    <path d="M3.09844 3.28008H8.9616V8.72569H3.09844V3.28008Z" strokeWidth="0.4" stroke="#1E1E1E" />
    <path d="M5.76328 5.83945H9.0124V8.67103H5.76328V5.83945Z" strokeWidth="0.3" stroke="#1E1E1E" />
  </svg>
)

const CommissionSection = () => {
  return (
    <section className={styles.commission}>
      <ul className={styles.cards}>
        {COMMISSIONS.map((c) => (
          <li key={c.tag} className={`${styles.card} ${styles[c.tone]}`}>
            <div className={styles.bar}>
              <span className={styles.dot} />
              <span>{c.tag}</span>
              <Expand />
            </div>

            <div className={styles.body}>
              <h3 className={styles.title}>{c.title}</h3>
              <p className={styles.text}>{c.text}</p>
              <Button href="/contact" size="sm" variant="primary" className={styles.btn}>
                Render next
              </Button>
              <Image src={c.img} alt="" width={c.size[0]} height={c.size[1]} sizes="260px" className={styles.art} />
            </div>
          </li>
        ))}
      </ul>

      <p className={styles.note}>
        Just want the tool? <Link href="/commerce-studio">Try Commerce Studio no setup, first pack in minutes →</Link>
      </p>
    </section>
  )
}

export default CommissionSection
