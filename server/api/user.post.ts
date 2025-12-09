import { prisma } from '../prisma'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    return prisma.user.create({
        data: {
            email: body.email,
            name: body.name,
        }
    })
})
