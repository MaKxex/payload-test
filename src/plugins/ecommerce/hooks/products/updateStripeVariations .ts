import Stripe from 'stripe';

const stripe = new Stripe(
    process.env.STRIPE_SECRET_KEY!,
    { apiVersion: '2022-08-01' }
);

export const updateStripeVariations = async (args: any) => {
    console.log('updateStripeVariations');
    const { data, originalDoc, req: { payload } } = args;
    console.log(data);

    const product = await payload.findByID({
        collection: 'products',
        id: data.product,
        depth: 0,
        req: { payload }
    });
    console.log(product);
    if (!data.stripePriceId) {
        // Create new price in Stripe
        const price = await stripe.prices.create({
            unit_amount: Math.round(data.price * 100),
            currency: 'eur',
            product: product.stripeProductId,
            metadata: data.metadata as Stripe.MetadataParam || {},
        });

        data.stripePriceId = price.id;
    } else {
        // Check if price has changed
        const originalVariation = originalDoc?.variations?.find(
            (v: any) => v.id === data.id
        );

        if (originalVariation && data.price !== originalVariation.price) {
            // Create new price in Stripe
            const newPrice = await stripe.prices.create({
                unit_amount: Math.round(data.price * 100),
                currency: 'eur',
                product: product.stripeProductId,
                metadata: data.metadata as Stripe.MetadataParam || {},
            });

            // Deactivate old price
            await stripe.prices.update(data.stripePriceId, { active: false });

            // Update variation with new Stripe price ID
            data.stripePriceId = newPrice.id;
        }
    }


    return data;
}; 