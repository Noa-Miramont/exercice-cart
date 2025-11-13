import useCartStore from "../feature/useCartStore"

type CartLine = {
  id: number
  quantity: number
  name: string
  price: number
}

const Cart = () => {
  const cart = useCartStore((state) => state.cart)
  const products = useCartStore((state) => state.products)
  const addToCart = useCartStore((state) => state.addToCart)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const clearCart = useCartStore((state) => state.clearCart)
  const total = useCartStore((state) => state.total)

  const items = cart
    .map<CartLine | null>((item) => {
      const product = products.find((productItem) => productItem.id === item.id)
      if (!product) {
        return null
      }

      return {
        id: item.id,
        quantity: item.quantity,
        name: product.name,
        price: product.price
      }
    })
    .filter((item): item is CartLine => item !== null)

  if (items.length === 0) {
    return (
      <section className="space-y-4 rounded border border-dashed border-slate-300 p-4 text-sm text-slate-500">
        <header className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-700">Panier</h2>
          <span className="text-xs uppercase tracking-wide text-slate-400">Vide</span>
        </header>
        <p>Sélectionnez un produit pour commencer votre commande</p>
      </section>
    )
  }

  return (
    <section className="space-y-4 rounded border border-slate-200 bg-white p-4 shadow-sm">
      <header className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-700">Panier</h2>
        <button
          onClick={clearCart}
          className="text-sm font-medium text-slate-500 transition hover:text-slate-900"
        >
          Vider le panier
        </button>
      </header>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-4">
            <div>
              <p className="font-medium text-slate-800">{item.name}</p>
              <p className="text-xs text-slate-500">
                {item.quantity} × {item.price.toFixed(2)} € = {(item.price * item.quantity).toFixed(2)} €
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => removeFromCart(item.id)}
                className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-lg font-medium text-slate-600 transition hover:bg-slate-100"
                aria-label={`Retirer ${item.name}`}
              >
                -
              </button>
              <span className="w-6 text-center font-semibold text-slate-700">{item.quantity}</span>
              <button
                onClick={() => addToCart(item.id)}
                className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-lg font-medium text-slate-600 transition hover:bg-slate-100"
                aria-label={`Ajouter ${item.name}`}
              >
                +
              </button>
            </div>
          </li>
        ))}
      </ul>
      <footer className="flex items-center justify-between border-t border-slate-200 pt-3">
        <span className="text-sm font-medium text-slate-500">Total</span>
        <span className="text-lg font-semibold text-slate-800">{total().toFixed(2)} €</span>
      </footer>
    </section>
  )
}

export default Cart

