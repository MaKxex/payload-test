'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React from 'react'
import { Media } from '@/components/Media'

type ProductVariant = {
    id: string,
    name: string
    price: number
}

type ProductImage = {
    id: string
    image: {
        id: number
        alt: string | null
        url: string
        updatedAt: string
        createdAt: string
        width?: number
        height?: number
        filename?: string
        mimeType?: string
    }
}

export type ProductData = {
    id: string
    name: string
    slug: string
    meta?: {
        image?: any
    }
    images?: ProductImage[]
    variations?: ProductVariant[]
}

export const ProductCard: React.FC<{
    className?: string
    product: ProductData
}> = (props) => {
    const { card, link } = useClickableCard({})
    const { className, product } = props

    const { name, slug, variations = [] } = product
    console.log(slug);

    // Находим минимальную цену среди вариантов
    const minPrice =
        variations.length > 0
            ? Math.min(...variations.map((variant) => variant.price))
            : null

    // Получаем изображение из первого изображения продукта
    const metaImage = product?.image?.[0]?.image

    return (
        <article
            className={cn(
                'group border border-border rounded-lg overflow-hidden bg-card hover:cursor-pointer transition-all duration-200 hover:shadow-md',
                className,
            )}
            ref={card.ref}
        >
            <div className="relative aspect-square overflow-hidden">
                {!metaImage && (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100">
                        Нет изображения
                    </div>
                )}
                {metaImage && (
                    <Media
                        resource={metaImage}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                )}
            </div>
            <div className="p-4">
                <h3 className="font-medium text-lg">
                    <Link
                        href={`/products/${slug}`}
                        ref={link.ref}
                        className="hover:text-primary"
                    >
                        {name}
                    </Link>
                </h3>
                {minPrice !== null && (
                    <div className="mt-2 text-lg font-semibold">от {minPrice} €</div>
                )}
            </div>
        </article>
    )
}
