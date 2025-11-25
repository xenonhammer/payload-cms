import type { CollectionAfterChangeHook } from 'payload'

import { revalidateTag } from 'next/cache'

export const revalidateHeader: CollectionAfterChangeHook = ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating header for tenant ${doc.tenant}`)

    // Revalidate cache for this specific tenant's header
    const tenantID = typeof doc.tenant === 'object' && doc.tenant?.id 
      ? doc.tenant.id 
      : doc.tenant
      
    if (tenantID) {
      revalidateTag(`header_${tenantID}`)
    }
  }

  return doc
}

