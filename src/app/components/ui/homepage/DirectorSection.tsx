import React from 'react'
import Image from 'next/image'
import styles from './directorSection.module.scss'

const DirectorSection = () => {
  return (
    <section className={styles.director}>
      <div className={styles.shot}>
        <Image
          src="/images/homepage_imgs/director-ui.webp"
          alt="Director app: a brief for a cabin spinner, style set to render, channel PDP, brand locked"
          width={2072}
          height={1290}
          sizes="(max-width: 1200px) 92vw, 1080px"
        />
      </div>

      <p className={styles.caption}>
        A house needs a <em>thousand</em> frames.
        <br />
        A shoot gives it forty.
      </p>
    </section>
  )
}

export default DirectorSection
