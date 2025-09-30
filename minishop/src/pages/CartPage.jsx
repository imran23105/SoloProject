import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

export default function CartPage() {
  const { cart, increment, decrement, removeFromCart, clearCart, totals } =
    useContext(CartContext);

  if (cart.length === 0) {
    return (
      <section>
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <p className="text-gray-600">Your cart is empty.</p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold mb-4">🛒 Your Cart</h1>

      <div className="bg-white rounded-xl shadow-sm border divide-y">
        {cart.map((item) => (
          <div
            key={item.id}
            className="p-4 flex items-center justify-between gap-4"
          >
            {/* Product Thumbnail */}
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-16 w-16 object-cover rounded"
            />

            {/* Product Info */}
            <div className="flex-1">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-600">${item.price}</p>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <button
                className="px-3 py-1 border rounded"
                onClick={() => decrement(item.id)}
              >
                -
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                className="px-3 py-1 border rounded"
                onClick={() => increment(item.id)}
              >
                +
              </button>
            </div>

            {/* Subtotal per product */}
            <div className="w-24 text-right font-semibold">
              ${(item.price * item.quantity).toFixed(2)}
            </div>

            {/* Remove Button */}
            <button
              className="text-red-600 hover:underline"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Totals Section */}
      <div className="flex items-center justify-between">
        <button
          className="text-gray-700 hover:underline"
          onClick={clearCart}
        >
          Clear cart
        </button>
        <div className="text-xl font-bold">
          Total: ${totals.subtotal.toFixed(2)}
        </div>
      </div>

      <button className="bg-yellow-600 text-white rounded-lg px-4 py-2 hover:bg-red-700">
        Checkout
      </button>
    </section>
  );
}
