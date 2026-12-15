import { useEffect } from 'react';
import ProductDetails from './ProductDetails';

interface ProductModalProps {
  id: string;
  onClose: () => void;
}

export default function ProductModal({ id, onClose }: ProductModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-black/75"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="flex min-h-full items-center justify-center p-4 sm:p-6"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="relative w-full max-w-[900px] rounded-xl bg-[#1A1A1D] border border-[#4E4E50]/50 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="flex items-center justify-between border-b border-[#4E4E50]/30 px-6 py-4">
            <span className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Item details
            </span>
            <button
              type="button"
              onClick={onClose}
              className="text-xs uppercase tracking-[0.1em] text-[#8C8C92] hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>

          <div className="p-6">
            <ProductDetails id={id} variant="modal" />
          </div>
        </div>
      </div>
    </div>
  );
}
