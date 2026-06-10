import prisma from "@/lib/prisma";

export const ProductRepository = {
    getAll: async () => {
        return prisma.product.findMany({
            select: {
                id: true,
                name: true,
                price: true,
                category: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
        })
    },

    create: async (product: {name: string, price: number, quantity: number, totalInStock: number, categoryId: number}) => {
        await prisma.product.create({
            data: {
                name: product.name,
                price: product.price,
                quantity: product.quantity,
                totalInStock: product.totalInStock,
                categoryId: product.categoryId
            }
        })
    },

    getProductById: async (id: number) => {
        const product = await prisma.product.findUnique({
            where: {id}
        })

        return product;
    },

    getProductsByCategory: async (category: string) => {
        const products = await prisma.product.findMany({
            where: {
                category: {
                    name: category
                }
            }
        })

        return products;
    },

    deleteProduct: async (id: number) => {
        const product = await prisma.product.delete({
            where: {id},
            select: {
                category: {
                    select: {
                        name: true
                    }
                }
            }
        })

        return product;
    }
}