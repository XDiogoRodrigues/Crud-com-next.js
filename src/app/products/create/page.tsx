import { allCategories } from "@/actions/category-actions"

import { create } from "@/actions/product-actions"

const CreateProductPage = async () => {

  const categories = await allCategories()

  console.log('Todas categorias: ', categories)

  return (
    <form action={create} className="flex flex-col items-center p-5">
        <fieldset className="w-full md:w-1/2 mx-auto">
            <legend className="text-center text-2xl font-semibold mb-5 mt-2">Cadastrar Produto</legend>

              <label className="flex flex-col gap-1 font-semibold" htmlFor="name">
                Nome
                <input
                type="text"
                name="name"
                id="name"
                className="border outline-none p-1 rounded"
                required
                />
            </label>

            <label className="flex flex-col gap-1 font-semibold mt-3" htmlFor="price">
                Preço
                <input
                type="number"
                name="price"
                step="0.01"
                id="price"
                className="border outline-none p-1 rounded"
                required
                />
            </label>

            <label className="flex flex-col gap-1 font-semibold mt-3" htmlFor="quantity">
                Quantidade
                <input
                type="number"
                name="quantity"
                id="quantity"
                className="border outline-none p-1 rounded"
                required
                />
            </label>

            <label className="flex flex-col gap-1 font-semibold mt-3" htmlFor="category">
              Categoria
              <select
                className="border w-full outline-none p-1 rounded" 
                name="category" 
                id="category">
                  {categories &&  categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
              </select>
            </label>    
        </fieldset>

        <button 
        type="submit"
        className="border mt-5 p-2 rounded cursor-pointer">
            Cadastrar
        </button>
    </form>
  )
}

export default CreateProductPage