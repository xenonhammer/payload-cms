import { CollectionConfig } from 'payload'
import { superAdminOrTenantAdminAccess } from '@/access/superAdminOrTenantAdmin'
import { anyone } from '@/access/anyone'
import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footers: CollectionConfig = {
  slug: 'footer',
  labels: {
    singular: 'Footer (Tenant)',
    plural: 'Footers (Tenants)',
  },
  access: {
    create: superAdminOrTenantAdminAccess,
    read: anyone,
    delete: superAdminOrTenantAdminAccess,
    update: superAdminOrTenantAdminAccess,
  },
  admin: {
    description: 'Components for the footer of this tenant.',
    group: 'Tenant Settings',
    useAsTitle: 'title',
  },
  fields: [
    {
      defaultValue: 'Footer',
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
          RowLabel: '@/collections/Footers/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
