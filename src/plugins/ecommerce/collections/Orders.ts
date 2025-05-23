import { authenticated } from '@/access/authenticated';
import { anyone } from '@/access/anyone';
import type { CollectionConfig } from 'payload';
import payload from 'payload';

export const Orders: CollectionConfig = {
    slug: 'orders',
    access: {
        create: authenticated,
        delete: authenticated,
        read: anyone,
        update: authenticated,
    },
    admin: {
        useAsTitle: 'id',
        group: 'Ecommerce',
    },
    fields: [
        {
            name: 'stripeCustomerId',
            type: 'text',
            required: false,
            admin: {
                hidden: true,
            },
        },
        {
            name: 'items',
            type: 'array',
            required: true,
            admin: {
                description: 'Add items to the order',
            },
            fields: [
                {
                    name: 'product',
                    type: 'relationship',
                    relationTo: 'products',
                    hasMany: false,
                    required: true,
                    admin: {
                        description: 'Select a product',
                    },
                },
                {
                    name: 'variation',
                    type: 'relationship',
                    relationTo: 'product-variations',
                    hasMany: false,
                    required: true,
                    admin: {
                        description: 'Select a variation',
                    },
                },
                {
                    name: 'stripeVariationId',
                    type: 'text',
                    required: true,
                    admin: {
                        hidden: true,
                    },
                },
                {
                    name: 'quantity',
                    type: 'number',
                    required: true,
                    min: 1,
                }
            ],
        },
        {
            name: 'amount',
            type: 'number',
            required: true,
        },
        {
            name: 'status',
            type: 'select',
            options: [
                { label: 'Pending', value: 'pending' },
                { label: 'Paid', value: 'paid' },
                { label: 'Cancelled', value: 'cancelled' },
            ],
            defaultValue: 'pending',
            required: true,
        },
    ],
    hooks: {
        beforeChange: [
            async ({ data }) => {
                // Calculate total amount based on items
                if (data.items) {
                    let total = 0;
                    for (const item of data.items) {
                        if (item.variation && item.quantity) {
                            const variation = await payload.findByID({
                                collection: 'product-variations',
                                id: item.variation,
                            });

                            if (variation) {
                                total += variation.price * item.quantity;
                                item.stripeVariationId = variation.stripePriceId;
                            }
                        }
                    }
                    data.amount = total;
                }
                return data;
            },
        ],
    },
}; 