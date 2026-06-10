import prisma from "@/lib/prisma";

export const CategoryRepository = {
    getAll: async () => {
        return await prisma.category.findMany({
            select: {
                id: true,
                name: true,
            }
        })
    },

    create: async (name: string) => {
        return await prisma.category.create({
            data: {name}
        })
    }
}