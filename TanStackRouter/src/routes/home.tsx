import { Link } from "@tanstack/react-router"
import ProductList from "../components/ProductList"

const categories = [
  { name: "boissons", label: "Boissons" },
  { name: "gâteaux", label: "Gâteaux" },
  { name: "pâtisseries", label: "Pâtisseries" }
]

const Home = () => (
  <div className="space-y-6 p-6">
    <header className="space-y-2">
      <h1 className="text-3xl font-semibold text-slate-900">Derniers produits</h1>
      <p className="text-sm text-slate-500">
        Découvrez les nouveautés et ajoutez-les rapidement à votre panier
      </p>
    </header>
    <ProductList limit={3} title="Nouveautés" />

    <div className="space-y-4 border-t border-slate-200 pt-6">
      <h2 className="text-xl font-semibold text-slate-900">Parcourir par catégorie</h2>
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
  </div>
)

export default Home
