import { Link } from "@tanstack/react-router"
import useCartStore, { type Product } from "../feature/useCartStore"

type ProductListProps = {
  limit?: number
  title?: string
  showActions?: boolean
}

const ProductList = ({ limit, title = "Catalogue", showActions = true }: ProductListProps) => {
  const products = useCartStore((state) => state.products)
  const addToCart = useCartStore((state) => state.addToCart)

  const visibleProducts: Product[] =
    typeof limit === "number" ? products.slice(Math.max(products.length - limit, 0)) : products

  if (visibleProducts.length === 0) {
    return (
      <div className="rounded border border-dashed border-slate-300 p-4 text-sm text-slate-500">
        Aucun produit disponible pour le moment
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <header>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-sm text-slate-500">Choisissez vos produits préférés</p>
      </header>
      <div className="space-y-3">
        {visibleProducts.map((product) => (
          <article
            key={product.id}
            className="flex items-center justify-between gap-4 rounded border border-slate-200 bg-white p-3 shadow-sm"
          >
            <div className="flex-1">
              <h3 className="font-medium">{product.name}</h3>
              <p className="text-sm text-slate-500">{product.price.toFixed(2)} €</p>
            </div>
            <div className="flex gap-2">
              <Link
                to="/produit/$productId"
                params={{ productId: product.id.toString() }}
                className="rounded border border-slate-300 bg-white px-3 py-1 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Détails
              </Link>
              {showActions ? (
                <button
                  onClick={() => addToCart(product.id)}
                  className="rounded bg-slate-900 px-3 py-1 text-sm font-medium text-white transition hover:bg-slate-700"
                >
                  Ajouter au panier
                </button>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default ProductList

