// server/api/users.get.ts
import { defineEventHandler } from 'h3'
import { prisma } from '../prisma'

export default defineEventHandler(async () => {
    try {
        const users = await prisma.user.findMany()
        return { success: true, data: users }
    } catch (error) {
        return { success: false, error: (error as Error).message }
    }
})