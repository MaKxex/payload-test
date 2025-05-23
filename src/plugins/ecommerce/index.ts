import type { Config } from 'payload';
import { Products } from './collections/Products';
import { Orders } from './collections/Orders';
import { Sizes } from './collections/Sizes';
import { Colors } from './collections/Colors';
import { ProductVariations } from './collections/ProductVariations';

export const ecommercePlugin =
    () =>
        (incomingConfig: Config): Config => {
            const config = { ...incomingConfig };

            // Add eCommerce collections
            config.collections = [
                ...(config.collections || []),
                Products,
                Orders,
                Colors,
                Sizes,
                ProductVariations,
            ];

            config.blocks = [
                ...(config.blocks || [])
            ];
            config.endpoints = [
                ...(config.endpoints || [])
            ];


            return config;
        };
