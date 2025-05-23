import { Product } from '@/payload-types'
import Image from 'next/image'
import { formatPrice } from '@/utilities/formatPrice'

interface ProductHeroProps {
    product: Product
}

export const ProductHero: React.FC<ProductHeroProps> = ({ product }) => {
    const firstImage = typeof product.image === 'object' && product.image !== null ? product.image : undefined

    return (
        <div className="container py-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {/* Product Image */}
                <div className="relative aspect-square">
                    {firstImage && typeof firstImage !== 'string' && (
                        <Image
                            src={firstImage.url || ''}
                            alt={product.name || ''}
                            fill
                            className="object-cover"
                            priority
                        />
                    )}
                </div>

                {/* Product Info */}
                <div className="flex flex-col gap-4">
                    <h1 className="text-4xl font-bold">{product.name}</h1>
                    <p className="text-lg text-gray-600">{product.description}</p>

                    {/* Variations */}
                    <div className="mt-6">
                        <h2 className="text-xl font-semibold mb-4">Варианты</h2>
                        <div className="grid grid-cols-1 gap-4">
                            {product.variations?.map((variation: any) => (
                                <div
                                    key={variation.id}
                                    className="flex items-center justify-between p-4 border rounded-lg"
                                >
                                    <div>
                                        <span className="font-medium">{variation.name}</span>
                                        <div className="text-sm text-gray-500">
                                            {variation.color && typeof variation.color !== 'string' && `Цвет: ${variation.color.title}`}
                                            {variation.size && typeof variation.size !== 'string' && ` | Размер: ${variation.size.title}`}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="font-semibold">
                                            {formatPrice(variation.price)}
                                        </span>
                                        <button
                                            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
                                            disabled={variation.quantity < 1}
                                        >
                                            {variation.quantity > 0 ? 'В корзину' : 'Нет в наличии'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
