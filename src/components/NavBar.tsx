import Link from "next/link"

const NavBar = () => {
  return (
    <header className="bg-blue-500 px-10 py-8">
        <nav>
            <ul className="flex justify-between ">
                <div className="flex gap-5">
                    <li className="text-lg hover:text-black transition duration-500 text-white font-semibold">
                        <Link href="/">Home</Link>     
                    </li>
                    
                    <li className="text-lg hover:text-black transition duration-500 text-white font-semibold">
                        <Link href="/products">Todos os Produtos</Link>      
                    </li>
                </div>
                
                <div className="flex gap-5">
                    <li className="text-lg hover:text-black transition duration-500 text-white font-semibold">
                        <Link href="/categories/create">Cadastrar Categoria</Link>
                    </li>
                    <li className="text-lg hover:text-black transition duration-500 text-white font-semibold">
                        <Link href="/products/create">Cadastrar Produto</Link>
                    </li>
                </div>
            </ul>
        </nav>
    </header>
  )
}

export default NavBar