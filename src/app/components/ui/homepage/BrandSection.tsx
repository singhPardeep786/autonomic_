'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import styles from './brandSection.module.scss'

const QUESTIONS = [
  {
    q: 'Which bag suits a gifting campaign?',
    read: 'Read: 1,284 reviews',
    a: (
      <>
        Three <b>pain points</b> come up again and again. I&apos;ve turned each one into a claim for the{' '}
        <i>A+ module.</i>
      </>
    ),
  },
  {
    q: 'What do reviewers complain about?',
    read: 'Read: 932 reviews',
    a: (
      <>
        Strap comfort and zip quality lead the <b>complaints</b>. I&apos;ve flagged both so the next creative
        answers them head on.
      </>
    ),
  },
  {
    q: 'Where do rivals beat us?',
    read: 'Read: 46 rival PDPs',
    a: (
      <>
        Rivals win on <b>lifestyle imagery</b> and size charts. I&apos;ve drafted shots to close the gap in{' '}
        <i>the next batch.</i>
      </>
    ),
  },
]

// the right-hand picture swaps between the three brand-brain frames, no transition
const FRAMES = [
  '/images/homepage_imgs/brand-brain-1.webp',
  '/images/homepage_imgs/brand-brain-2.webp',
  '/images/homepage_imgs/brand-brain-3.webp',
]
const SWAP_MS = 2600

const BrandSection = () => {
  const [step, setStep] = useState(0)

  // autoplay: advance question + picture together; clicking a question restarts the timer
  useEffect(() => {
    const id = window.setTimeout(() => setStep((s) => s + 1), SWAP_MS)
    return () => window.clearTimeout(id)
  }, [step])

  const current = step % QUESTIONS.length
  const frame = step % FRAMES.length

  return (
    <section className={styles.brand}>
      <article className={styles.card}>
        <div className={styles.left}>
          <p className={styles.eyebrow}>Brand IQ</p>
          <h2 className={styles.title}>
            One brand brain behind <em>every</em> output.
          </h2>

          <div className={styles.chips}>
            {QUESTIONS.map((item, i) => (
              <button
                key={item.q}
                type="button"
                className={`${styles.chip} ${current === i ? styles.chipOn : ''}`}
                onClick={() => setStep(i)}
              >
                {item.q}
              </button>
            ))}
          </div>

          <div className={styles.answer}>
            <span className={styles.avatar} aria-hidden />
            <div>
              <p className={styles.read}>{QUESTIONS[current].read}</p>
              <p className={styles.text}>{QUESTIONS[current].a}</p>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          {FRAMES.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt="Brand brain sources: guidelines, personas, audience, reviews, products and past learnings"
              width={1350}
              height={1078}
              sizes="(max-width: 991px) 100vw, 560px"
              className={frame === i ? styles.frameOn : styles.frameOff}
            />
          ))}
        </div>
      </article>
    </section>
  )
}

export default BrandSection
