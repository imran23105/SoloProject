import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'


export default function ProductCard({ product }) {
const { addToCart } = useContext(CartContext)


return (
<div className="bg-white rounded-xl shadow-sm border p-4 flex flex-col">
<img src={product.thumbnail} alt={product.title} className="h-44 w-full object-cover rounded-lg" />
<h3 className="mt-3 font-semibold line-clamp-1">{product.title}</h3>
<p className="text-gray-600">${product.price}</p>
<button
onClick={() => addToCart(product)}
className="mt-3 rounded-lg bg-yellow-600 text-white py-2 hover:bg-red-700 transition"
>Add to Cart</button>
</div>
)
}