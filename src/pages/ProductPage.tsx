import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import ProductDetails, { type ProductDto } from '../components/ProductDetails';
import { getCatalogPage } from '../api/catalog';
import type { ListingCardProps } from '../types/listing';

const fetchRelated = async (): Promise<ListingCardProps[]> => {
  const data = await getCatalogPage(0, 8);
  return data.content.map((item) => ({
    id: item.id,
    title: item.skin.name,
    image: item.skin.image_url,
    rarity: item.skin.rarity,
    price: item.price,
    float: item.float_value,
  }));
};

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<ProductDto | null>(null);
  const [related, setRelated] = useState<ListingCardProps[]>([]);

  useEffect(() => {
    if (!id) {
      navigate('/buy');
      return;
    }
    setProduct(null);
    let active = true;
    fetchRelated()
      .then((r) => {
        if (active) setRelated(r);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [id, navigate]);

  if (!id) return null;

  return (
    <div className="max-w-[1800px] mx-auto px-6 py-8">
      <nav className="flex items-center gap-2 text-sm text-[#8C8C92] mb-6">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <span>›</span>
        <Link to="/buy" className="hover:text-white transition-colors">Buy Skins</Link>
        {product && (
          <>
            <span>›</span>
            <span className="text-[#F0F0F2]">{product.weapon}</span>
            <span>›</span>
            <span className="text-[#F0F0F2] truncate">{product.title}</span>
          </>
        )}
      </nav>

      <div className="mb-12">
        <ProductDetails id={id} onLoaded={setProduct} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">You might also like</h2>
          <div className="flex gap-2">
            <button className="w-8 h-8 bg-[#2A2A2E] hover:bg-[#4E4E50] text-white rounded transition-colors">←</button>
            <button className="w-8 h-8 bg-[#2A2A2E] hover:bg-[#4E4E50] text-white rounded transition-colors">→</button>
          </div>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {related.map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
