import { useNavigate } from '@tanstack/react-router';
import { Card } from '@/components/ui/card';

const categories = [
  { id: 'fruits', name: 'Fruits', icon: '/assets/generated/category-fruits.dim_128x128.png' },
  { id: 'vegetables', name: 'Vegetables', icon: '/assets/generated/category-vegetables.dim_128x128.png' },
  { id: 'dairy', name: 'Dairy', icon: '/assets/generated/category-dairy.dim_128x128.png' },
  { id: 'meat', name: 'Meat & Seafood', icon: '/assets/generated/category-meat.dim_128x128.png' },
  { id: 'bakery', name: 'Bakery', icon: '/assets/generated/category-bakery.dim_128x128.png' },
];

export default function CategoriesSection() {
  const navigate = useNavigate();

  return (
    <section className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((category) => (
          <Card
            key={category.id}
            className="p-6 cursor-pointer hover:shadow-lg transition-all hover:scale-105 group"
            onClick={() => navigate({ to: '/products', search: { category: category.id } })}
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <img src={category.icon} alt={category.name} className="w-16 h-16 object-contain" />
              </div>
              <h3 className="font-semibold text-center">{category.name}</h3>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
