'use server'

import Stripe from 'stripe';
const stripe = new Stripe(
    process.env.STRIPE_SECRET_KEY!,
    { apiVersion: '2022-08-01' }
);


export const updateStripeProduct = async ({ data, originalDoc }: { data: any, originalDoc?: any }) => {
    console.log('updateStripeProduct');
    console.log('data', data);
    if (!data.stripeProductId) {
        const product = await stripe.products.create({
            name: data.name,
            description: data.description
        });

        data.stripeProductId = product.id;

    } else {
        await stripe.products.update(data.stripeProductId, {
            name: data.name,
            description: data.description,
        });
    }
    return data;
};