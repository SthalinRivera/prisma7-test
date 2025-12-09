// server/prisma.ts
import pkg from '@prisma/client'  // importa todo como default
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../prisma/generated/client/client.js'


// Función para crear el singleton de Prisma
const prismaClientSingleton = () => {
    const adapter = new PrismaPg({
        connectionString: process.env.DATABASE_URL!,
    })
    return new PrismaClient({ adapter })
}

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>

// Creamos un global para mantener el singleton en desarrollo
const globalForPrisma = globalThis as unknown as {
    prisma?: PrismaClientSingleton
}

// Exportamos el singleton
export const prisma = globalForPrisma.prisma ?? prismaClientSingleton()

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma
}
