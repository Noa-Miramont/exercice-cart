import { Link } from "@tanstack/react-router"
import Cart from "../components/Cart"
import ProductList from "../components/ProductList"

const categories = [
  { name: "boissons", label: "Boissons" },
  { name: "gâteaux", label: "Gâteaux" },
  { name: "pâtisseries", label: "Pâtisseries" }
]

const Catalogues = () => (
  <div className="grid gap-8 p-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-slate-900">Catalogue</h1>
        <p className="text-sm text-slate-500">
          Parcourez la liste complète des produits et remplissez votre panier
        </p>
      </header>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Catégories</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              to="/catalogue/$name"
              params={{ name: category.name }}
              className="rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:border-slate-400"
            >
              {category.label}
            </Link>
          ))}
        </div>
      </div>

      <ProductList />
    </section>
    <Cart />
  </div>
)

export default Catalogues
