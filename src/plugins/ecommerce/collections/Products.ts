import type { CollectionConfig } from 'payload';
import { updateStripeProduct } from '../hooks/products/updateStripeProduct';
import { authenticated } from '@/access/authenticated';
import { anyone } from '@/access/anyone';


export const Products: CollectionConfig = {
    slug: 'products',
    access: {
        create: authenticated,
        delete: authenticated,
        read: anyone,
        update: authenticated,
    },
    versions: {
        drafts: {
            autosave: true,
            schedulePublish: true,
            validate: true,
        },
    },
    admin: {
        useAsTitle: 'name',
        components: {
        },
        group: 'Ecommerce',
    },
    fields: [
        {
            type: 'tabs',
            tabs: [
                {
                    label: 'Product',
                    fields: [
                        {
                            name: 'stripeProductId',
                            type: 'text',
                            required: true,
                            unique: true,
                            label: 'Stripe Product ID',
                            admin: {
                                hidden: true,
                            },
                        },
                        {
                            name: 'name',
                            type: 'text',
                            required: true,
                            localized: true,
                        },
                        {
                            name: 'description',
                            type: 'textarea',
                            localized: true,
                        },
                        {
                            name: 'slug',
                            type: 'text',
                            required: true,
                            unique: true,
                            hooks: {
                                beforeValidate: [
                                    ({ value, originalDoc, data }) => {
                                        if (typeof value === 'string') {
                                            return value.toLowerCase()
                                        }
                                        const nameToSlugify = data?.name || originalDoc?.name
                                        if (nameToSlugify) {
                                            return nameToSlugify
                                                .toLowerCase()
                                                .replace(/[^a-z0-9]/g, '-')
                                                .replace(/-+/g, '-')
                                                .replace(/^-|-$/g, '')
                                        }
                                        return value
                                    },
                                ],
                            },
                        },
                        {
                            name: 'image',
                            type: 'relationship',
                            relationTo: 'media',
                            hasMany: false,
                        },
                        {
                            name: 'variations',
                            type: 'relationship',
                            relationTo: 'product-variations',
                            maxDepth: 3,
                            hasMany: true,
                        },
                    ],
                },
            ],
        },
    ],
    hooks: {
        beforeChange: [updateStripeProduct],
    },
};