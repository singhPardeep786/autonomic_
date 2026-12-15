"use client"

import React, { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Button from './Button'

type NavChild = { label: string; href: string }
type NavItem = { label: string; href: string; children?: NavChild[] }

const NAV: NavItem[] = [
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      { label: 'Brand IQ', href: '/solutions/brand-iq' },
      { label: 'Media AD Library', href: '/solutions/media-ad-library' },
      { label: 'Organic Social', href: '/solutions/organic-social' },
      { label: 'Influencer + UGC', href: '/solutions/influencer-ugc' },
      { label: 'Design Agent', href: '/solutions/design-agent' },
    ],
  },
  {
    label: 'Platform',
    href: '/platform',
    children: [
      { label: 'Canvas', href: '/platform/canvas' },
      { label: 'Director App', href: '/platform/director' },
      { label: 'Creative Agent', href: '/platform/creative-agent' },
    ],
  },
  { label: 'Our Work', href: '/our-work' },
  { label: 'About', href: '/about' },
]

const MOBILE_BREAKPOINT = 991

const Chevron = () => (
  <svg className="hdr-chevron" width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [desktopDrop, setDesktopDrop] = useState<string | null>(null)
  const [mobileDrop, setMobileDrop] = useState<string | null>(null)
  const [hidden, setHidden] = useState(false)

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    setMobileDrop(null)
  }, [])

  // slide the bar up while scrolling down, bring it back on scroll up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y < 80) setHidden(false)
      else if (y > last + 4) setHidden(true)
      else if (y < last - 4) setHidden(false)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Esc closes everything, growing past the breakpoint resets the mobile menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu()
        setDesktopDrop(null)
      }
    }
    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) closeMenu()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [closeMenu])

  return (
    <header className={`hdr${menuOpen ? ' is-open' : ''}${hidden && !menuOpen && !desktopDrop ? ' is-hidden' : ''}`}>
      <div className="hdr-bar">
        <nav className="hdr-nav" aria-label="Primary">
          <Link href="/" className="hdr-cell hdr-logo" onClick={closeMenu}>
            <Image src="/images/logo.webp" alt="" width={69} height={61} priority />
            <span>Autonomic</span>
          </Link>

          <ul className="hdr-list">
            {NAV.map((item) => {
              const isDrop = Boolean(item.children)
              const isShown = desktopDrop === item.label
              return (
                <li
                  key={item.label}
                  className={`hdr-item${isShown ? ' is-shown' : ''}`}
                  onMouseEnter={() => isDrop && setDesktopDrop(item.label)}
                  onMouseLeave={() => setDesktopDrop(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setDesktopDrop(null)
                  }}
                >
                  {isDrop ? (
                    <>
                      <button
                        type="button"
                        className="hdr-cell hdr-link"
                        aria-haspopup="true"
                        aria-expanded={isShown}
                        onClick={() => setDesktopDrop(isShown ? null : item.label)}
                      >
                        {item.label}
                        <Chevron />
                      </button>
                      <div className="hdr-drop">
                        <div className="hdr-drop-in">
                          <ul>
                            {item.children!.map((child) => (
                              <li key={child.label}>
                                <Link href={child.href} prefetch={false} onClick={() => setDesktopDrop(null)}>
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link href={item.href} prefetch={false} className="hdr-cell hdr-link">
                      {item.label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hdr-actions">
          <Button href="/sign-in" size="sm">Sign in</Button>
          <Button href="/contact" size="sm" variant="primary">Let&rsquo;s talk</Button>
        </div>

        <button
          type="button"
          className="hdr-group hdr-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
        >
          <span className="hdr-burger" aria-hidden="true">
            <i /><i /><i />
          </span>
        </button>
      </div>

      <div className="hdr-overlay" onClick={closeMenu} aria-hidden="true" />

      <aside id="mobile-menu" className="hdr-panel" aria-hidden={!menuOpen} inert={!menuOpen}>
        <ul className="hdr-panel-list">
          {NAV.map((item) => {
            const open = mobileDrop === item.label
            return (
              <li key={item.label} className={`hdr-panel-item${open ? ' is-open' : ''}`}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="hdr-panel-link"
                      aria-expanded={open}
                      onClick={() => setMobileDrop(open ? null : item.label)}
                    >
                      {item.label}
                      <Chevron />
                    </button>
                    <div className="hdr-panel-sub">
                      <ul>
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link href={child.href} prefetch={false} onClick={closeMenu}>
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link href={item.href} prefetch={false} className="hdr-panel-link" onClick={closeMenu}>
                    {item.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>

        <div className="hdr-panel-actions">
          <Button href="/sign-in" block onClick={closeMenu}>Sign in</Button>
          <Button href="/contact" block variant="primary" onClick={closeMenu}>Let&rsquo;s talk</Button>
        </div>
      </aside>
    </header>
  )
}

export default Header
