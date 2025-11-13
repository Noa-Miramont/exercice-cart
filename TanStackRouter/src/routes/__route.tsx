import { Link, Outlet } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"

const RootLayout = () => (
  <>
    <div className="flex gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3">
      <Link to="/" className="[&.active]:font-semibold text-slate-600 hover:text-slate-900">
        catalogue
      </Link>
      <Link to="/catalogues" className="[&.active]:font-semibold text-slate-600 hover:text-slate-900">
        cart
      </Link>
    </div>
    <Outlet />
    <TanStackRouterDevtools />
  </>
)

export default RootLayout

