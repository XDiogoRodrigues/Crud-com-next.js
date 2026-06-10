import { allCategories } from "@/actions/category-actions"
import Link from "next/link";

export default async function Home() {

  const categories = await allCategories()

  return (
   <main>
    <h1 className="text-center mt-3 text-2xl font-semibold mb-5">Categorias dos Produtos</h1>
    <section className="flex justify-center gap-5">
      {categories && categories.map((category) => (
        <Link href={`/categories/${category.name.toLocaleLowerCase()}/products`} 
        key={category.id}
        className="border p-3 hover:bg-gray-300 transition duration-300 rounded font-semibold">
          <p>{category.name}</p>
        </Link>
      ))}

    </section>
   </main>
  );
}
