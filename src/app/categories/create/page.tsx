import {create} from "@/actions/category-actions"

const CategoryCreatePage = () => {
  return (
    <form action={create} className="flex flex-col items-center p-5">
        <fieldset className="w-full md:w-1/2">
            <legend className="text-center text-2xl font-semibold mb-5">Criar Categoria</legend>

            <label className="flex flex-col gap-1 font-semibold" htmlFor="name">
                Nome
                <input
                type="text"
                name="name"
                id="name"
                className="border outline-none p-1 rounded"
                />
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

export default CategoryCreatePage