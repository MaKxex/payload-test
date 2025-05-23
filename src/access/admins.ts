import type { Access, FieldAccess } from 'payload'
import { checkRole } from '@/collections/Users/hooks/checkRole'
import { User } from '@/payload-types'

// Функция для доступа к полям
export const fieldLevelAdmins: FieldAccess = ({ req }) => {
    return checkRole(['admin'], req.user ?? undefined)
}

// Функция для доступа к коллекции
export const admins: Access = ({ req }) => {
    return checkRole(['admin'], req.user ?? undefined)
}