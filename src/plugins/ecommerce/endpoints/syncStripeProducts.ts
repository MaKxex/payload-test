import { Endpoint } from 'payload';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2022-08-01' });

export const syncStripeProducts: Endpoint = {
    path: '/sync-stripe-products',
    method: 'post',
    handler: async (req, res, next) => {
        try {
            // Получаем все продукты из Stripe
            const products = await stripe.products.list({ limit: 100 });
            for (const product of products.data) {
                // Импортируем или обновляем продукт в Payload
                await req.payload.update({
                    collection: 'products',
                    where: { stripeProductId: { equals: product.id } },
                    data: {
                        name: product.name,
                        description: product.description,
                        stripeProductId: product.id,
                    },
                    upsert: true,
                });
            }
            res.status(200).json({ message: 'Sync complete!' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
};