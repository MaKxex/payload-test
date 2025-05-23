import { authenticated } from '@/access/authenticated';
import type { CollectionConfig } from 'payload';
import { anyone } from '@/access/anyone';
export const Colors: CollectionConfig = {
    slug: 'colors',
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
            name: 'name',
            type: 'text',
            required: true,
            unique: true,
        },
        {
            name: 'hexCode',
            type: 'text',
            required: true,
            validate: (value: string | string[] | null | undefined) => {
                if (typeof value !== 'string') {
                    return 'Please enter a valid hex color code (e.g. #FF0000)';
                }
                if (!/^#[0-9A-F]{6}$/i.test(value)) {
                    return 'Please enter a valid hex color code (e.g. #FF0000)';
                }
                return true;
            },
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