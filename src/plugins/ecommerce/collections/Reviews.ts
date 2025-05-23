import { anyone } from '@/access/anyone';
import { authenticated } from '@/access/authenticated';
import type { CollectionConfig } from 'payload';

const Reviews: CollectionConfig = {
    slug: 'reviews',
    access: {
        create: authenticated,
        delete: authenticated,
        read: anyone,
        update: authenticated,
    },
    fields: [
        {
            name: 'product',
            type: 'relationship',
            relationTo: 'products',
            required: true,
        },
        {
            name: 'user',
            type: 'relationship',
            relationTo: 'users',
            required: true,
            admin: {
                readOnly: true,
            },
        },
        {
            name: 'rating',
            type: 'number',
            min: 1,
            max: 5,
            required: true,
        },
        {
            name: 'comment',
            type: 'textarea',
        },
    ],
    hooks: {
        beforeChange: [
            ({ req, data, operation }) => {
                if (operation === 'create') {
                    if (req.user && req.user.id) {
                        data.user = req.user.id;
                    }
                }
                return data;
            },
        ],
    },
};

export default Reviews;