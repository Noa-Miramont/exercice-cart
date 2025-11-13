import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router"
import RootLayout from "./routes/__route"
import Home from "./routes/home"
import Catalogues from "./routes/catalogues"
import { ProductCategory } from "./routes/catalogue.$name"
import { ProductDetail } from "./routes/produit.$productId"

const rootRoute = createRootRoute({ component: RootLayout })

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home
})

const cataloguesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/catalogues",
  component: Catalogues
})

const catalogueNameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/catalogue/$name",
  component: ProductCategory
})

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/produit/$productId",
  component: ProductDetail
})

export const routeTree = rootRoute.addChildren([
  homeRoute,
  cataloguesRoute,
  catalogueNameRoute,
  productDetailRoute
])

export const router = createRouter({ routeTree })

export type AppRouter = typeof router