import { Link, useParams } from "@tanstack/react-router"
import useCartStore from "../feature/useCartStore"
import Cart from "../components/Cart"

export function ProductCategory() {
  const params = useParams({ strict: false })
  const name = params.name as string
  const products = useCartStore((state) => state.products)

  // Filtrer les produits par catégorie
  const categoryProducts = products.filter(
    (product) => product.category.toLowerCase() === name.toLowerCase()
  )

  // Capitaliser le nom de la catégorie pour l'affichage
  const categoryDisplayName = name.charAt(0).toUpperCase() + name.slice(1)

  return (
    <div className="grid gap-8 p-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <section className="space-y-4">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold text-slate-900">
            Catégorie : {categoryDisplayName}
          </h1>
          <p className="text-sm text-slate-500">
            {categoryProducts.length} produit{categoryProducts.length > 1 ? "s" : ""} disponible{categoryProducts.length > 1 ? "s" : ""}
          </p>
        </header>

        {categoryProducts.length === 0 ? (
          <div className="rounded border border-dashed border-slate-300 p-4 text-sm text-slate-500">
            Aucun produit disponible dans cette catégorie
          </div>
        ) : (
          <div className="space-y-3">
            {categoryProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col gap-3 rounded border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-medium text-slate-900">{product.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">{product.description}</p>
                    <div className="mt-2 flex items-center gap-4 text-sm text-slate-600">
                      <span className="font-semibold">{product.price.toFixed(2)} €</span>
                      <span>⭐ {product.rating}</span>
                      <span>📍 {product.origin}</span>
                      <span>📦 Stock: {product.stock}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link
                    to="/produit/$productId"
                    params={{ productId: product.id.toString() }}
                    className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
                  >
                    Voir les détails
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <Cart />
    </div>
  )
}