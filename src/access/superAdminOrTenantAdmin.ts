import { getUserTenantIDs } from '@/utilities/tenants/getUserTenantIDs'
import { isSuperAdmin } from './isSuperAdmin'
import { Access } from 'payload'

/**
 * Tenant admins and super admins can will be allowed access
 */
export const superAdminOrTenantAdminAccess: Access = ({ req }) => {
  if (!req.user) {
    return false
  }

  if (isSuperAdmin(req.user)) {
    return true
  }

  const adminTenantAccessIDs = getUserTenantIDs(req.user, 'tenant-admin')
  const requestedTenants = req?.data?.tenant

  if (requestedTenants && adminTenantAccessIDs.includes(requestedTenants)) {
    return true
  }

  return false
}
