import type { CollectionConfig } from 'payload';
import { customerAccess } from '@/access/customer';
export const Customer: CollectionConfig = {
    slug: 'Customer',
    admin: {
        useAsTitle: 'name',
        group: 'Ecommerce',
    },
    access: customerAccess,
    fields: [
        {
            name: 'firstName',
            type: 'text',
            required: true,
        },
        {
            name: 'lastName',
            type: 'text',
            required: true,
        },
        {
            name: 'email',
            type: 'email',
            required: true,
            unique: true,
        },
        {
            name: 'phone',
            type: 'text',
            required: true,
        },
        {
            name: 'address',
            type: 'array',
            fields: [
                {
                    name: 'address',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'city',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'state',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'zip',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'country',
                    type: 'text',
                    required: true,
                },
            ],
        }
    ],
    hooks: {
        beforeChange: [
            ({ req, operation, data }) => {
                if (operation === 'create' && req.user) {
                    data.user = req.user.id;
                }
                return data;
            },
        ],
    },
}; 