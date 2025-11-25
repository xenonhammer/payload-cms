import { HeaderClient } from './Component.client'
import { getCachedHeader } from '@/utilities/getHeader'
import React from 'react'

import type { Header } from '@/payload-types'

export async function Header() {
  const headerData = await getCachedHeader(1)()

  if (!headerData) {
    // Return empty header if no header found for current tenant
    return null
  }

  return <HeaderClient data={headerData as Header} />
}

