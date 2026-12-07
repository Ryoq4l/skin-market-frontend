import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CatalogPage from './pages/CatalogPage';
import InventoryPage from './pages/InventoryPage';
import ProductPage from './pages/ProductPage.tsx';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <Header />
      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/buy" element={<CatalogPage />} />
        <Route path="/buy/:id" element={<ProductPage />} />
        <Route path="/sell" element={<InventoryPage />} />
        <Route
          path="/faq"
          element={
            <div className="max-w-[1400px] mx-auto px-6 py-8">
              <h1 className="text-2xl font-bold text-white">FAQ</h1>
              <p className="text-zinc-500 mt-4">Page under construction</p>
            </div>
          }
        />
      </Routes>
    </div>
  );
}