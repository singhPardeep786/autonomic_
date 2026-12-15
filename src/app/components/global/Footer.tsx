import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import FooterGame from './FooterGame'
import styles from './footer.module.scss'

const COLUMNS = [
  {
    title: 'Studio',
    links: [
      { label: 'Commerce Studio', href: '/commerce-studio' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Agents',
    links: [
      { label: 'Brand Agent', href: '/agents/brand' },
      { label: 'Creative Agent', href: '/agents/creative' },
      { label: 'Product Agent', href: '/agents/product' },
      { label: 'Commerce Agent', href: '/agents/commerce' },
    ],
  },
  {
    title: 'Industry',
    links: [
      { label: 'Fashion', href: '/industry/fashion' },
      { label: 'FMCG', href: '/industry/fmcg' },
      { label: 'Electronics', href: '/industry/electronics' },
      { label: 'Home & Decor', href: '/industry/home-decor' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Support Centre', href: '/support' },
      { label: 'Enterprise', href: '/enterprise' },
    ],
  },
]

const AI = [
  { label: 'ChatGPT', href: 'https://chatgpt.com', icon: 'ai-chatgpt', w: 24, h: 24 },
  { label: 'Claude', href: 'https://claude.ai', icon: 'ai-claude', w: 24, h: 24 },
  { label: 'Grok', href: 'https://grok.com', icon: 'ai-grok', w: 24, h: 24 },
  { label: 'Fireworks AI', href: 'https://fireworks.ai', icon: 'ai-fireworks', w: 24, h: 24 },
]

const SOCIALS = [
  { label: 'Facebook', href: 'https://facebook.com', icon: 'social-facebook', w: 10, h: 19 },
  { label: 'Instagram', href: 'https://instagram.com', icon: 'social-instagram', w: 19, h: 18 },
  { label: 'X', href: 'https://x.com', icon: 'social-x', w: 19, h: 17 },
  { label: 'YouTube', href: 'https://youtube.com', icon: 'social-youtube', w: 23, h: 17 },
]

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.table}>
        {COLUMNS.map((col) => (
          <nav key={col.title} className={styles.col} aria-label={col.title}>
            <h3 className={styles.head}>{col.title}</h3>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} prefetch={false} className={styles.link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <FooterGame />

      <div className={styles.bar}>
        <div className={styles.group}>
          <span>Explore with AI:</span>
          {AI.map(({ label, href, icon, w, h }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={styles.icon}>
              <Image src={`/images/${icon}.svg`} alt="" width={w} height={h} unoptimized className={styles.ico} />
            </a>
          ))}
        </div>
        <p className={styles.copy}>© 2026 Autonomic</p>
        <div className={`${styles.group} ${styles.socials}`}>
          <span>Socials:</span>
          {SOCIALS.map(({ label, href, icon, w, h }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={styles.icon}>
              <Image src={`/images/${icon}.svg`} alt="" width={w} height={h} unoptimized className={styles.ico} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
