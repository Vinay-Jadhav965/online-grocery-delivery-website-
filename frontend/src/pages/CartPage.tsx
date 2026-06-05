import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../context/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, ShoppingBag } from 'lucide-react';
import QuantitySelector from '../components/QuantitySelector';
import FreeDeliveryProgress from '../components/FreeDeliveryProgress';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function CartPage() {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, total } = useCart();
  const { identity } = useInternetIdentity();

  const deliveryFee = total >= 5000 ? 0 : 500;
  const finalTotal = total + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <img
            src="/assets/generated/empty-cart.dim_400x400.png"
            alt="Empty Cart"
            className="w-64 h-64 mx-auto"
          />
          <h2 className="text-2xl font-bold">Your cart is empty</h2>
          <p className="text-muted-foreground">Add some products to get started!</p>
          <Button onClick={() => navigate({ to: '/products' })} className="gap-2">
            <ShoppingBag className="h-5 w-5" />
            Start Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const price = Number(item.product.price);
            const discount = Number(item.product.discount);
            const finalPrice = price - (price * discount) / 100;
            const imageUrl = item.product.image.getDirectURL();

            return (
              <Card key={item.product.id}>
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <img
                      src={imageUrl}
                      alt={item.product.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1 space-y-3">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-semibold">{item.product.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.product.category}</p>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => removeItem(item.product.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <QuantitySelector
                          value={item.quantity}
                          onChange={(qty) => updateQuantity(item.product.id, qty)}
                          max={Number(item.product.stock)}
                        />
                        <div className="text-lg font-bold text-green-600">
                          ${((finalPrice * item.quantity) / 100).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardContent className="p-6 space-y-6">
              <h2 className="text-xl font-bold">Order Summary</h2>

              <FreeDeliveryProgress currentTotal={total} threshold={5000} />

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${(total / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className="font-medium">
                    {deliveryFee === 0 ? 'FREE' : `$${(deliveryFee / 100).toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-green-600">${(finalTotal / 100).toFixed(2)}</span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={() => {
                  if (!identity) {
                    navigate({ to: '/' });
                    return;
                  }
                  navigate({ to: '/checkout' });
                }}
              >
                {identity ? 'Proceed to Checkout' : 'Login to Checkout'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
