import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import PageBackground from './components/PageBackground';
import CatalogPage from './pages/CatalogPage';
import InventoryPage from './pages/InventoryPage';
import ProductPage from './pages/ProductPage.tsx';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';
import { AuthProvider } from './hooks/useAuth';
import { CartProvider } from './hooks/useCart';
import { ProductModalProvider } from './hooks/useProductModal';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ProductModalProvider>
          <div className="relative min-h-screen bg-[#1A1A1D] flex flex-col">
            <PageBackground />
            <Header />
            <main className="relative z-10 flex-1">
              <Routes>
                <Route path="/" element={<CatalogPage />} />
                <Route path="/buy" element={<CatalogPage />} />
                <Route path="/buy/:id" element={<ProductPage />} />
                <Route path="/sell" element={<InventoryPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/faq" element={<Navigate to="/about" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </ProductModalProvider>
      </CartProvider>
    </AuthProvider>
  );
}
