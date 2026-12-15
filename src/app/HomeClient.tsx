"use client"

import React from 'react'
import Banner from './components/ui/homepage/Banner'
import DirectorSection from './components/ui/homepage/DirectorSection'
import CaseSection from './components/ui/homepage/CaseSection'
import ProcessSection from './components/ui/homepage/ProcessSection'
import BrandSection from './components/ui/homepage/BrandSection'
import GallerySection from './components/ui/homepage/GallerySection'
import CommissionSection from './components/ui/homepage/CommissionSection'
import ScatterSection from './components/ui/homepage/ScatterSection'

const HomeClient = () => {
  return (
    <>
        <Banner />
        <DirectorSection />
        <CaseSection />
        <ProcessSection />
        <BrandSection />
        <GallerySection />
        <CommissionSection />
        <ScatterSection />
    </>
  )
}

export default HomeClient