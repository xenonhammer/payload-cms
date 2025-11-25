import { anyone } from '@/access/anyone'
import { superAdminOrTenantAdminAccess } from '@/access/superAdminOrTenantAdmin'
import { type CollectionConfig } from 'payload'
import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Headers: CollectionConfig = {
  slug: 'header',
  labels: {
    singular: 'Header (Tenant)',
    plural: 'Headers (Tenants)',
  },
  access: {
    create: superAdminOrTenantAdminAccess,
    read: anyone,
    delete: superAdminOrTenantAdminAccess,
    update: superAdminOrTenantAdminAccess,
  },
  admin: {
    description: 'Components for the header of this tenant.',
    group: 'Tenant Settings',
    useAsTitle: 'title',
  },
  fields: [
    {
      defaultValue: 'header',
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'navItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/collections/Headers/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
