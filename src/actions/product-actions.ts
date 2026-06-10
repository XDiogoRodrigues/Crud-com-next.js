"use server";

import { ProductRepository } from "@/repositories/product-repository";

import { redirect } from "next/navigation";

export const getAllProducts = async () => {
    const products = await ProductRepository.getAll()
    
    return products;
}

export const create = async (formData: FormData) => {
    const nameValue = formData.get('name')?.toString() || ""

    const product = {
        name: nameValue,
        price: Number(formData.get('price')),
        quantity: Number(formData.get('quantity')),
        totalInStock: Number(formData.get('price')) * Number(formData.get('quantity')),
        categoryId: Number(formData.get('category'))
    }
    await ProductRepository.create(product)
}

export const getProductById = async (id: string) => {
    try {
        const idFormat = parseInt(id)

        if (isNaN(idFormat)) {
            throw new Error(`O ID fornecido ("${id}") não é um número válido para conversão.`);
        }   

        const product = await ProductRepository.getProductById(idFormat)

        return product;

    } catch(err) {
        console.log("Houve um erro: ", err)

        return null;
    }
    
    

}


export const getProductsByCategory = async (category: string) => {
    try {
        const products = await ProductRepository.getProductsByCategory(category)

        return products;

    } catch(err) {
        console.log("Houve um erro: ", err)
    }
}

export const deleteProduct = async (formData: FormData) => {
    let categoryName: string = ""

    try {
        const id = Number(formData.get('id'))
        const product = await ProductRepository.deleteProduct(id)
        categoryName = product.category.name.toLowerCase()
    } catch(err) {

    }

    redirect(`/categories/${categoryName}/products`)
}