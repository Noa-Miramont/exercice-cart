import { create } from "zustand"
import { persist } from "zustand/middleware"

type Product = {
  id: number
  name: string
  price: number
  category: string
  description: string
  rating: number
  stock: number
  origin: string
}

type CartItem = {
  id: number
  quantity: number
}

type CartStore = {
  products: Product[]
  cart: CartItem[]
  addToCart: (productId: number) => void
  removeFromCart: (productId: number) => void
  clearCart: () => void
  total: () => number
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Café Arabica",
    price: 3.5,
    category: "boissons",
    description: "Un café 100% Arabica torréfié lentement pour un goût doux et équilibré.",
    rating: 4.6,
    stock: 24,
    origin: "Colombie"
  },
  {
    id: 2,
    name: "Thé Vert Matcha",
    price: 2.8,
    category: "boissons",
    description: "Thé vert matcha premium avec une légère amertume et des notes végétales.",
    rating: 4.2,
    stock: 15,
    origin: "Japon"
  },
  {
    id: 3,
    name: "Chocolat Noir 80%",
    price: 4.2,
    category: "gâteaux",
    description: "Tablette de chocolat noir intense (80%) à la texture fondante.",
    rating: 4.7,
    stock: 40,
    origin: "Belgique"
  },
  {
    id: 4,
    name: "Croissant Beurre AOP",
    price: 1.9,
    category: "pâtisseries",
    description: "Croissant pur beurre AOP croustillant et doré, fait chaque matin.",
    rating: 4.5,
    stock: 32,
    origin: "France"
  },
  {
    id: 5,
    name: "Cookie Double Chocolat",
    price: 2.2,
    category: "pâtisseries",
    description: "Cookie moelleux au chocolat noir et lait, pépites généreuses.",
    rating: 4.8,
    stock: 18,
    origin: "États-Unis"
  },
  {
    id: 6,
    name: "Jus d'Orange Pressé",
    price: 3.0,
    category: "boissons",
    description: "Jus d'orange pressé à froid, riche en vitamines, sans sucre ajouté.",
    rating: 4.4,
    stock: 12,
    origin: "Espagne"
  }
]

const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      products: initialProducts,
      cart: [],
      addToCart: (productId) => {
        const productExists = get().products.some((item) => item.id === productId)
        if (!productExists) {
          return
        }

        set((state) => {
          const existingItem = state.cart.find((item) => item.id === productId)
          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
              )
            }
          }

          return {
            cart: [...state.cart, { id: productId, quantity: 1 }]
          }
        })
      },
      removeFromCart: (productId) => {
        set((state) => {
          const existingItem = state.cart.find((item) => item.id === productId)
          if (!existingItem) {
            return state
          }

          if (existingItem.quantity > 1) {
            return {
              cart: state.cart.map((item) =>
                item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
              )
            }
          }

          return {
            cart: state.cart.filter((item) => item.id !== productId)
          }
        })
      },
      clearCart: () => set({ cart: [] }),
      total: () => {
        const { cart, products } = get()
        return cart.reduce((acc, item) => {
          const product = products.find((productItem) => productItem.id === item.id)
          if (!product) {
            return acc
          }

          return acc + product.price * item.quantity
        }, 0)
      }
    }),
    {
      name: "cart-storage",
      partialize: (state) => ({ cart: state.cart })
    }
  )
)

export type { Product, CartItem, CartStore }

export default useCartStore

