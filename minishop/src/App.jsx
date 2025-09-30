import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";   // ✅ import footer
import ProductListPage from "./pages/ProductListPage.jsx";
import CartPage from "./pages/CartPage.jsx";

export default function App() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <Navbar />
      <main className="container flex-1 py-6">
        <Routes>
          <Route path="/" element={<ProductListPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
      <Footer /> 
    </div>
  );
}
