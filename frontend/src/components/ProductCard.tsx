import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import type { Product } from '../backend';
import { toast } from 'sonner';
import LowStockBadge from './LowStockBadge';

type ProductCardProps = {
  product: Product;
  showDealBadge?: boolean;
};

export default function ProductCard({ product, showDealBadge }: ProductCardProps) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const price = Number(product.price);
  const discount = Number(product.discount);
  const stock = Number(product.stock);
  const finalPrice = price - (price * discount) / 100;
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
    toast.success('Added to cart!');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleItem(product);
    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const imageUrl = product.image.getDirectURL();

  return (
    <Card
      className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden"
      onClick={() => navigate({ to: '/products/$productId', params: { productId: product.id } })}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {discount > 0 && (
          <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
            {discount}% OFF
          </Badge>
        )}
        {showDealBadge && (
          <Badge className="absolute top-2 right-2 bg-orange-500 hover:bg-orange-600">
            Deal
          </Badge>
        )}
        <LowStockBadge stock={stock} />
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={handleToggleWishlist}
        >
          <Heart className={`h-4 w-4 ${inWishlist ? 'fill-red-500 text-red-500' : ''}`} />
        </Button>
      </div>
      <CardContent className="p-4 space-y-3">
        <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-1">{product.category}</p>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-bold text-green-600">
              ${(finalPrice / 100).toFixed(2)}
            </div>
            {discount > 0 && (
              <div className="text-sm text-muted-foreground line-through">
                ${(price / 100).toFixed(2)}
              </div>
            )}
          </div>
          <Button size="sm" onClick={handleAddToCart} className="gap-2">
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
