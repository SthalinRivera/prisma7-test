import { prisma } from '../prisma'

export default defineEventHandler(async () => {
    return prisma.post.findMany({
        include: {
            author: true
        }
    })
})
