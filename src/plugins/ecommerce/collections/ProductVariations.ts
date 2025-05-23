import type { CollectionConfig } from 'payload';
import { authenticated } from '@/access/authenticated';
import { anyone } from '@/access/anyone';
import { updateStripeVariations } from '../hooks/products/updateStripeVariations ';

export const ProductVariations: CollectionConfig = {
    slug: 'product-variations',
    access: {
        create: authenticated,
        delete: authenticated,
        read: anyone,
        update: authenticated,
    },
    admin: {
        useAsTitle: 'name',
        group: 'Ecommerce',
    },
    fields: [
        {
            name: 'product',
            type: 'relationship',
            relationTo: 'products',
            maxDepth: 1,
            required: true,
        },
        {
            name: 'stripePriceId',
            type: 'text',
            required: false,
            unique: true,
            admin: {
                hidden: true,
            },
            label: 'Stripe Price ID',
        },
        {
            name: 'name',
            type: 'text',
            required: true,
        },
        {
            name: 'price',
            type: 'number',
            required: true,
        },
        {
            name: 'color',
            type: 'relationship',
            relationTo: "colors",
            required: true,
        },
        {
            name: 'size',
            type: 'relationship',
            relationTo: "sizes",
            required: true,
        },
        {
            name: 'image',
            type: 'upload',
            relationTo: 'media',
        },
        {
            name: 'quantity',
            type: 'number',
            required: true,
            defaultValue: 0,
        },
        {
            name: 'sku',
            type: 'text',
            required: false,
        }
    ],
    hooks: {
        beforeChange: [updateStripeVariations],
    },
}; 