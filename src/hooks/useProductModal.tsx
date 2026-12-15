import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import ProductModal from '../components/ProductModal';

interface ProductModalContextValue {
  openProduct: (id: string) => void;
  closeProduct: () => void;
}

const ProductModalContext = createContext<ProductModalContextValue | null>(null);

export function ProductModalProvider({ children }: { children: ReactNode }) {
  const [productId, setProductId] = useState<string | null>(null);

  const openProduct = useCallback((id: string) => setProductId(id), []);
  const closeProduct = useCallback(() => setProductId(null), []);

  return (
    <ProductModalContext.Provider value={{ openProduct, closeProduct }}>
      {children}
      {productId && <ProductModal id={productId} onClose={closeProduct} />}
    </ProductModalContext.Provider>
  );
}

export function useProductModal() {
  const ctx = useContext(ProductModalContext);
  if (!ctx) {
    throw new Error('useProductModal must be used within ProductModalProvider');
  }
  return ctx;
}
