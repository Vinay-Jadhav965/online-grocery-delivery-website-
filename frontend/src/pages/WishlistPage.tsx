import { useNavigate } from '@tanstack/react-router';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, ShoppingCart, Heart } from 'lucide-react';
import { toast } from 'sonner';

export default function WishlistPage() {
  const navigate = useNavigate();
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();

  const handleMoveToCart = (product: any) => {
    addItem(product);
    removeItem(product.id);
    toast.success('Moved to cart!');
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <Heart className="w-24 h-24 mx-auto text-muted-foreground" />
          <h2 className="text-2xl font-bold">Your wishlist is empty</h2>
          <p className="text-muted-foreground">Save products you love for later!</p>
          <Button onClick={() => navigate({ to: '/products' })}>
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Wishlist</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((product) => {
          const price = Number(product.price);
          const discount = Number(product.discount);
          const finalPrice = price - (price * discount) / 100;
          const imageUrl = product.image.getDirectURL();

          return (
            <Card key={product.id}>
              <CardContent className="p-6 space-y-4">
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="w-full aspect-square object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-semibold line-clamp-2">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                </div>
                <div className="text-lg font-bold text-green-600">
                  ${(finalPrice / 100).toFixed(2)}
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 gap-2"
                    onClick={() => handleMoveToCart(product)}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => removeItem(product.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
