import { Block } from 'payload'

export const ProductGrid: Block = {
    slug: 'productGrid',
    interfaceName: 'ProductGridBlock',
    labels: {
        singular: 'Product Grid',
        plural: 'Product Grids',
    },
    fields: [
        {
            name: 'products',
            type: 'relationship',
            relationTo: 'products',
            hasMany: true,
            required: true,
            maxDepth: 3,
            admin: {
                description: 'Выберите продукты для отображения в сетке'
            }
        },
        {
            name: 'title',
            type: 'text',
            label: 'Заголовок блока',
            admin: {
                description: 'Опциональный заголовок над сеткой продуктов'
            }
        },
        {
            name: 'columns',
            type: 'select',
            defaultValue: '3',
            options: [
                {
                    label: '2 колонки',
                    value: '2',
                },
                {
                    label: '3 колонки',
                    value: '3',
                },
                {
                    label: '4 колонки',
                    value: '4',
                },
            ],
            admin: {
                description: 'Выберите количество колонок в сетке'
            }
        }
    ]
}
