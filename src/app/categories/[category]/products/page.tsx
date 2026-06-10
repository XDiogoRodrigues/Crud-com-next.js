import { getProductsByCategory } from "@/actions/product-actions"
import Link from "next/link";


interface Params {
    params: Promise<{category: string}>
}

const page = async ({params}: Params) => {

    // await new Promise((a) => setTimeout(a, 2000))

    const {category} = await params;

    const decodedCategory = decodeURIComponent(category)

    const products = await getProductsByCategory(decodedCategory)

  return (
    <div className="text-center text-xl mt-5">
        <h1>Produtos da categoria: <span className="font-semibold text-2xl">{decodedCategory}</span></h1>

        <section className="flex justify-center mt-5 gap-5">
            {products?.length === 0 ? (
                    <p className="mt-5 font-bold">Nenhum produto encontrado!</p>

                ) : (
                    products?.map((product) => (
                        <Link
                        href={`/products/${product.id}`} 
                        className="border p-3 hover:bg-gray-300 transition duration-300 rounded mt-5" 
                        key={product.id}>
                            <p className="mb-0.5 text-center">Produto: {product.name}</p>
                            <p className="text-center">Preço: {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price.toNumber())} {product.categoryId === 6 ? "kg" : "unidade"}</p>
                        </Link>
                ))
            )}

        </section>

    </div>
  )
}

export default page