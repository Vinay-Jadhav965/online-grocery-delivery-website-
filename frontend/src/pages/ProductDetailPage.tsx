import { useParams, useNavigate } from '@tanstack/react-router';
import { useSearchProducts } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Heart, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { toast } from 'sonner';
import QuantitySelector from '../components/QuantitySelector';
import { useState } from 'react';
import StarRating from '../components/StarRating';
import ReviewsList from '../components/ReviewsList';
import ReviewForm from '../components/ReviewForm';
import ProductRecommendations from '../components/ProductRecommendations';
import LowStockBadge from '../components/LowStockBadge';

export default function ProductDetailPage() {
  const { productId } = useParams({ strict: false }) as { productId: string };
  const navigate = useNavigate();
  const { data: products = [] } = useSearchProducts(' ');
  const product = products.find((p) => p.id === productId);
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">Product not found</p>
        <Button onClick={() => navigate({ to: '/products' })} className="mt-4">
          Back to Products
        </Button>
      </div>
    );
  }

  const price = Number(product.price);
  const discount = Number(product.discount);
  const stock = Number(product.stock);
  const finalPrice = price - (price * discount) / 100;
  const inWishlist = isInWishlist(product.id);
  const imageUrl = product.image.getDirectURL();

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success(`Added ${quantity} item(s) to cart!`);
  };

  const handleToggleWishlist = () => {
    toggleItem(product);
    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      <Button variant="ghost" onClick={() => navigate({ to: '/products' })} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Button>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
          <img src={imageUrl} alt={product.name} className="w-full h-full object-cover" />
          {discount > 0 && (
            <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-600 text-lg px-4 py-2">
              {discount}% OFF
            </Badge>
          )}
          <div className="absolute bottom-4 left-4">
            <LowStockBadge stock={stock} />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <Badge variant="secondary" className="mb-2">
              {product.category}
            </Badge>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={4.5} readonly />
              <span className="text-sm text-muted-foreground">(24 reviews)</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <div className="text-3xl font-bold text-green-600">
              ${(finalPrice / 100).toFixed(2)}
            </div>
            {discount > 0 && (
              <div className="text-xl text-muted-foreground line-through">
                ${(price / 100).toFixed(2)}
              </div>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="font-medium">Quantity:</span>
              <QuantitySelector value={quantity} onChange={setQuantity} max={stock} />
            </div>

            <div className="flex gap-4">
              <Button size="lg" onClick={handleAddToCart} className="flex-1 gap-2">
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleToggleWishlist}
                className="gap-2"
              >
                <Heart className={`h-5 w-5 ${inWishlist ? 'fill-red-500 text-red-500' : ''}`} />
                {inWishlist ? 'Saved' : 'Save'}
              </Button>
            </div>
          </div>

          <div className="pt-6 border-t space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Stock:</span>
              <span className="font-medium">{stock} available</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery:</span>
              <span className="font-medium">Same day delivery available</span>
            </div>
          </div>
        </div>
      </div>

      <ProductRecommendations currentProductId={product.id} category={product.category} />

      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Customer Reviews</h2>
        <ReviewForm productId={product.id} />
        <ReviewsList productId={product.id} />
      </div>
    </div>
  );
}
