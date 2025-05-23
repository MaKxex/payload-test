'use client'
import { ProductCard } from "../../components/ProductCard/ProductCard"
import { cn } from '@/utilities/ui'

type Props = {
    products: any[]
    title?: string
    columns?: '2' | '3' | '4'
}

export const ProductGridBlock: React.FC<Props> = ({ products, title, columns = '3' }) => {
    const gridCols = {
        '2': 'md:grid-cols-2',
        '3': 'md:grid-cols-3',
        '4': 'md:grid-cols-4',
    }

    return (
        <div className="container my-16">
            {title && (
                <h2 className="text-2xl font-semibold mb-6 text-center">{title}</h2>
            )}
            <div className={cn(
                'grid grid-cols-1 gap-6',
                gridCols[columns]
            )}>
                {products?.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}
