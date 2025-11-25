import type { CollectionAfterChangeHook } from 'payload'

import { revalidateTag } from 'next/cache'

export const revalidateFooter: CollectionAfterChangeHook = ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating footer for tenant ${doc.tenant}`)

    // Revalidate cache for this specific tenant's footer
    const tenantID = typeof doc.tenant === 'object' && doc.tenant?.id 
      ? doc.tenant.id 
      : doc.tenant
      
    if (tenantID) {
      revalidateTag(`footer_${tenantID}`)
    }
  }

  return doc
}

