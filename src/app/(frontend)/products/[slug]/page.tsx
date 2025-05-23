import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { ProductHero } from '@/components/ProductHero'
import { Metadata } from 'next'
import type { Product } from '@/payload-types'
import configPromise from '@payload-config'

interface Props {
    params: Promise<{
        slug: string
    }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const payload = await getPayload({ config: configPromise })
    const product = await payload.find({
        collection: 'products',
        where: {
            'slug': {
                equals: slug
            }
        },
        depth: 3,
    })

    if (!product.docs[0]) {
        return {
            title: 'Product Not Found',
        }
    }

    return {
        title: `${product.docs[0].name} | Your Store Name`,
        description: product.docs[0].description,
    }
}

export default async function Product({ params }: Props) {
    const { slug } = await params
    const payload = await getPayload({ config: configPromise })

    const product = await payload.find({
        collection: 'products',
        where: {
            'slug': {
                equals: slug
            }
        },
        depth: 2,
    })

    if (!product.docs[0]) {
        return notFound()
    }

    const productData = product.docs[0] as Product

    return (
        <main className="flex-1">
            <ProductHero product={productData} />
        </main>
    )
}
