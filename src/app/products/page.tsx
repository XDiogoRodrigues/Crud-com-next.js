import { getAllProducts } from "@/actions/product-actions";

import Link from "next/link";

const PageProducts = async () => {

    const products = await getAllProducts()

  return (
    <section className="flex flex-wrap gap-5 justify-center">
        {products.length > 0 ? (
            products.map((product) => (
                <Link 
                href={`/products/${product.id}`} 
                className="border p-3 hover:bg-gray-300 transition duration-300 rounded mt-5" 
                key={product.id}>
                    <p className="mb-0.5 text-center">Produto: {product.name}</p>
                    <p className="text-center">Preço: R$ {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price.toNumber())}</p>
                </Link>
            ))

        ) : (
            <p className="text-center mt-5 text-xl font-semibold">Nenhum produto encontrado.</p>
        )}
       
    </section>
  )
}

export default PageProducts;