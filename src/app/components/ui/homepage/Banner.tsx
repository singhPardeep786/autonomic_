'use client'

import React from 'react'
import styles from './banner.module.scss'
import BannerAnimation from './BannerAnimation'

const Banner = () => {
  return (
    <section className={styles.banner}>
      <BannerAnimation />
    </section>
  )
}

export default Banner
