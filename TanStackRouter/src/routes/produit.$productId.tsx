import { Link, useParams, useNavigate } from "@tanstack/react-router"
import useCartStore from "../feature/useCartStore"

export function ProductDetail() {
  const params = useParams({ strict: false })
  const productId = params.productId as string
  const navigate = useNavigate()
  const products = useCartStore((state) => state.products)
  const addToCart = useCartStore((state) => state.addToCart)

  const product = products.find((p) => p.id === Number(productId))

  if (!product) {
    return (
      <div className="p-6">
        <div className="rounded border border-red-200 bg-red-50 p-4 text-red-800">
          Produit introuvable
        </div>
        <Link
          to="/"
          className="mt-4 inline-block text-slate-600 hover:text-slate-900"
        >
          ← Retour à l'accueil
        </Link>
      </div>
    )
  }

  return (
    <div className="p-6">
      <Link
        to="/catalogue/$name"
        params={{ name: product.category }}
        className="mb-4 inline-block text-slate-600 hover:text-slate-900"
      >
        ← Retour à la catégorie {product.category}
      </Link>

      <div className="mx-auto max-w-2xl space-y-6">
        <header className="space-y-2 border-b border-slate-200 pb-4">
          <h1 className="text-4xl font-semibold text-slate-900">{product.name}</h1>
          <p className="text-lg text-slate-600">{product.description}</p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-medium text-slate-500">Prix</h2>
              <p className="text-3xl font-bold text-slate-900">{product.price.toFixed(2)} €</p>
            </div>

            <div>
              <h2 className="text-sm font-medium text-slate-500">Note</h2>
              <p className="text-xl font-semibold text-slate-900">
                ⭐ {product.rating} / 5.0
              </p>
            </div>

            <div>
              <h2 className="text-sm font-medium text-slate-500">Origine</h2>
              <p className="text-lg text-slate-900">📍 {product.origin}</p>
            </div>

            <div>
              <h2 className="text-sm font-medium text-slate-500">Stock disponible</h2>
              <p className="text-lg text-slate-900">📦 {product.stock} unité{product.stock > 1 ? "s" : ""}</p>
            </div>

            <div>
              <h2 className="text-sm font-medium text-slate-500">Catégorie</h2>
              <Link
                to="/catalogue/$name"
                params={{ name: product.category }}
                className="text-lg text-slate-900 underline hover:text-slate-600"
              >
                {product.category}
              </Link>
            </div>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                addToCart(product.id)
                navigate({ to: "/catalogues" })
              }}
              className="w-full rounded bg-slate-900 px-6 py-3 text-lg font-medium text-white transition hover:bg-slate-700"
            >
              Ajouter au panier
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}