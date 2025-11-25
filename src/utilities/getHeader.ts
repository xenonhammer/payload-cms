import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { unstable_cache } from 'next/cache'
import { headers } from 'next/headers'
import { getTenantFromCookie } from '@payloadcms/plugin-multi-tenant/utilities'
import { getCollectionIDType } from '@/utilities/tenants/getCollectionIDType'

/**
 * Returns a cached function to get the header for the current tenant
 * Note: Cache key includes tenant ID, so each tenant gets its own cached header
 */
export const getCachedHeader = (depth = 0) => {
  // We need to get tenant ID first to create proper cache key
  // But we can't do that in unstable_cache, so we'll cache per request
  return async () => {
    const requestHeaders = await headers()
    const payload = await getPayload({ config: configPromise })

    // Try to get tenant from cookie first
    let tenantID = getTenantFromCookie(
      requestHeaders,
      getCollectionIDType({ payload, collectionSlug: 'tenants' }),
    )

    // If no tenant in cookie, try to find by domain (for public users)
    if (!tenantID) {
      const host = requestHeaders.get('host')
      if (host) {
        const tenantByDomain = await payload.find({
          collection: 'tenants',
          where: {
            domain: {
              equals: host,
            },
          },
          limit: 1,
        })
        if (tenantByDomain.docs.length > 0) {
          tenantID = tenantByDomain.docs[0].id
        }
      }
    }

    if (!tenantID) {
      return null
    }

    // Cache per tenant
    return unstable_cache(
      async () => {
        const result = await payload.find({
          collection: 'header',
          where: {
            tenant: {
              equals: tenantID,
            },
          },
          limit: 1,
          depth,
        })
        return result.docs[0] || null
      },
      [`header_${tenantID}_${depth}`],
      {
        tags: [`header_${tenantID}`],
      },
    )()
  }
}
