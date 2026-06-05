import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { CartItem } from '../context/CartContext';

type OrderSummaryProps = {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
};

export default function OrderSummary({ items, subtotal, deliveryFee, total }: OrderSummaryProps) {
  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {items.map((item) => {
            const price = Number(item.product.price);
            const discount = Number(item.product.discount);
            const finalPrice = price - (price * discount) / 100;

            return (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.product.name} x {item.quantity}
                </span>
                <span className="font-medium">
                  ${((finalPrice * item.quantity) / 100).toFixed(2)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">${(subtotal / 100).toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Delivery Fee</span>
            <span className="font-medium">
              {deliveryFee === 0 ? 'FREE' : `$${(deliveryFee / 100).toFixed(2)}`}
            </span>
          </div>
          <div className="border-t pt-2 flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-green-600">${(total / 100).toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
