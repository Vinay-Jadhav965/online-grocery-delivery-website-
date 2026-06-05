import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HeroBanner() {
  const navigate = useNavigate();

  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      <img
        src="/assets/generated/hero-groceries.dim_1920x600.png"
        alt="Fresh Groceries"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Fresh Groceries
            <br />
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Delivered Daily
            </span>
          </h1>
          <p className="text-xl text-gray-200">
            Quality products at your doorstep. Shop from our wide selection of fresh fruits, vegetables, dairy, and more.
          </p>
          <div className="flex gap-4">
            <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white gap-2"
              onClick={() => navigate({ to: '/products' })}
            >
              Shop Now
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
