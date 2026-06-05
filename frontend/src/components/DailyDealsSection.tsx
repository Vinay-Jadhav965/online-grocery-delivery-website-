import { useSearchProducts } from '../hooks/useQueries';
import ProductCard from './ProductCard';
import CountdownTimer from './CountdownTimer';

export default function DailyDealsSection() {
  const { data: products = [] } = useSearchProducts('');

  const dealsProducts = products.filter((p) => Number(p.discount) > 0).slice(0, 4);

  if (dealsProducts.length === 0) return null;

  return (
    <section className="container mx-auto px-4">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">Daily Deals</h2>
        <CountdownTimer targetDate={new Date(Date.now() + 24 * 60 * 60 * 1000)} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {dealsProducts.map((product) => (
          <ProductCard key={product.id} product={product} showDealBadge />
        ))}
      </div>
    </section>
  );
}
