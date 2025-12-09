import { prisma } from '../prisma'
export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    return prisma.post.create({
        data: {
            title: body.title,
            content: body.content,
            authorId: body.authorId
        }
    })
})
