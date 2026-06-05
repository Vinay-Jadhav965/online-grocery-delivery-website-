import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLoyalty } from '../context/LoyaltyContext';

export default function PaymentSuccessPage() {
  const navigate = useNavigate();
  const { total, clearCart } = useCart();
  const { addPoints } = useLoyalty();

  useEffect(() => {
    // Award loyalty points (1 point per dollar spent)
    const points = Math.floor(total / 100);
    addPoints(points);
    
    // Clear cart after successful payment
    clearCart();
  }, []);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <img
          src="/assets/generated/order-success.dim_500x500.png"
          alt="Order Success"
          className="w-64 h-64 mx-auto"
        />
        <div className="space-y-4">
          <div className="flex justify-center">
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold">Payment Successful!</h1>
          <p className="text-xl text-muted-foreground">
            Thank you for your order. Your groceries will be delivered soon.
          </p>
          <p className="text-sm text-muted-foreground">
            You earned {Math.floor(total / 100)} loyalty points with this purchase!
          </p>
        </div>
        <div className="flex gap-4 justify-center">
          <Button size="lg" onClick={() => navigate({ to: '/orders' })}>
            View Orders
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate({ to: '/products' })}>
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}
