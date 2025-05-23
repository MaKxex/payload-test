
export const resolveDuplicatePurchases = async ({ value, operation }: { value: any, operation: any }) => {
    if ((operation === 'create' || operation === 'update') && value) {
        return Array.from(
            new Set(
                value?.map((purchase: any) => (typeof purchase === 'string' ? purchase : purchase.id)) || [],
            ),
        )
    }

    return
}