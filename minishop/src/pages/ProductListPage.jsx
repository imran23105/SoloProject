import { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from '../components/ProductCard.jsx'


export default function ProductListPage() {
const [products, setProducts] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')
const [query, setQuery] = useState('')


useEffect(() => {
let cancelled = false
async function load() {
setLoading(true)
setError('')
try {
const res = await axios.get('https://dummyjson.com/products')
if (!cancelled) setProducts(res.data.products || [])
} catch (e) {
if (!cancelled) setError('Failed to load products')
} finally {
if (!cancelled) setLoading(false)
}
}
load()
return () => { cancelled = true }
}, [])


const filtered = products.filter(p => p.title.toLowerCase().includes(query.toLowerCase()))


return (
<section>
<div className="flex items-center justify-between gap-3 mb-4">
<h1 className="text-2xl font-bold">Products</h1>
<input
value={query}
onChange={e => setQuery(e.target.value)}
placeholder="Search products..."
className="border rounded-lg px-3 py-2 w-64"
/>
</div>


{loading && <p className="text-gray-600">Loading products…</p>}
{error && <p className="text-red-600">{error}</p>}


{!loading && !error && (
<div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
{filtered.map(p => <ProductCard key={p.id} product={p} />)}
</div>
)}
</section>
)}