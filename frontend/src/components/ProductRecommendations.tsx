import { useSearchProducts } from '../hooks/useQueries';
import ProductCard from './ProductCard';

type ProductRecommendationsProps = {
  currentProductId: string;
  category: string;
};

export default function ProductRecommendations({ currentProductId, category }: ProductRecommendationsProps) {
  const { data: products = [] } = useSearchProducts(' ');

  const recommendations = products
    .filter((p) => p.id !== currentProductId && p.category === category)
    .slice(0, 4);

  if (recommendations.length === 0) return null;

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">You May Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendations.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
