import { getProductById, deleteProduct } from "@/actions/product-actions"

import { notFound } from "next/navigation";

interface Params {
    params: Promise<{id: string}>
}

const ProductPageDetail = async ({params}: Params) => {

    const {id} = await params;

    const product = await getProductById(id)

    if(!product) return notFound();

  return (
    <article className="w-1/3 mx-auto p-5 text-center text-xl border rounded mt-5">
      <p>Produto: <span className="font-semibold mb-5 pb-5">{product.name}</span></p>
      <p>
        Preço: 
        <span 
        className="font-semibold mb-5">
          R$ {new Intl.NumberFormat('pt-BR').format(product.price.toNumber())} {product.categoryId === 6 && "kg"}
        </span>
      </p>
      <p>Quantidade em Estoque: <span className="font-semibold">{product.quantity}</span></p>
      <p>Está em estoque: <span className="font-semibold">{product.isStock ? "Sim": "Não"}</span></p>
      <p>Total em Estoque: <span className="font-semibold">R$ {new Intl.NumberFormat('pt-BR').format(product.totalInStock.toNumber())}</span></p>
      
      <div className="flex justify-center mt-5 gap-5">
        <button className="border p-1.5 rounded">Editar</button>

        <form action={deleteProduct}>
          <input type="hidden" name="id" value={product.id} />
          <button className="border p-1.5 rounded cursor-pointer">Excluir</button>
        </form>
       
      </div>

    </article>
  )
}

export default ProductPageDetail