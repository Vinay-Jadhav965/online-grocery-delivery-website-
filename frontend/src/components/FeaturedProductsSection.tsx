import { useSearchProducts } from '../hooks/useQueries';
import ProductCard from './ProductCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function FeaturedProductsSection() {
  const { data: products = [], isLoading } = useSearchProducts('');

  const featuredProducts = products.slice(0, 8);

  return (
    <section className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-48 w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          : featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
      {!isLoading && featuredProducts.length === 0 && (
        <p className="text-center text-muted-foreground">No products available yet.</p>
      )}
    </section>
  );
}
