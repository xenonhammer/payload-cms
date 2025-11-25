'use client'

import React from 'react'

import type { Page } from '@/payload-types'

interface HighImpactSBOHeroProps extends Omit<Page['hero'], 'richText'> {
  richText?: Page['hero']['richText']
}

export const HighImpactSBOHero: React.FC<HighImpactSBOHeroProps> = () => {
  return (
    <div
      className="relative -mt-[10.4rem] flex items-center justify-center text-white"
      data-theme="dark"
    >
      <div className="container mb-8 z-10 relative flex items-center justify-center"></div>
    </div>
  )
}
