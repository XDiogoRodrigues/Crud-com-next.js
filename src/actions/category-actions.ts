"use server";

import { CategoryRepository } from "@/repositories/category-repository";

export const create = async (formData: FormData) => {
    const name = formData.get('name') as string;
    await CategoryRepository.create(name)
}

export const allCategories = async () => {
    const categories = await CategoryRepository.getAll()
    return categories;
}
