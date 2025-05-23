
export const loginAfterCreate = async ({
    doc,
    req,
    req: { payload, body = {}, res },
    operation,
}: {
    doc: any,
    req: any,
    operation: string
}) => {
    if (operation === 'create' && !req.user) {
        const { email, password } = body

        if (email && password) {
            const { user, token } = await payload.login({
                collection: 'users',
                data: { email, password },
                req,
                res,
            })

            return {
                ...doc,
                token,
                user,
            }
        }
    }

    return doc
}