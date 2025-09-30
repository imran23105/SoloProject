import { Link, NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'


export default function Navbar() {
const { totals } = useContext(CartContext)


return (
<header className="bg-yellow-600 text-white">
<nav className="container flex items-center justify-between py-4">
<Link to="/" className="text-xl font-bold tracking-tight">MiniShop</Link>
<div className="flex items-center gap-6">
<NavLink to="/" className={({isActive}) => `hover:underline ${isActive ? 'font-semibold' : ''}`}>Products</NavLink>
<NavLink to="/cart" className={({isActive}) => `relative hover:underline ${isActive ? 'font-semibold' : ''}`}>
<span role="img" aria-label="cart">🛒</span> Cart
{totals.quantity > 0 && (
<span className="absolute -top-2 -right-3 bg-red-500 text-xs rounded-full px-2 py-0.5">
{totals.quantity}
</span>
)}
</NavLink>
</div>
</nav>
</header>
)
}