import { anyone } from '@/access/anyone';
import type { CollectionConfig } from 'payload';
import { authenticated } from '@/access/authenticated';
export const Sizes: CollectionConfig = {
    slug: 'sizes',
    admin: {
        useAsTitle: 'name',
        group: 'Ecommerce',
    },
    access: {
        create: authenticated,
        delete: authenticated,
        read: anyone,
        update: authenticated,
    },
    fields: [
        {
            name: 'name',
            type: 'text',
            required: true,
            unique: true,
        },
        {
            name: 'value',
            type: 'text',
            required: true,
        },
        {
            name: 'slug',
            type: 'text',
            required: true,
            unique: true,
            admin: {
                position: 'sidebar',
            },
        },
    ],
}; 