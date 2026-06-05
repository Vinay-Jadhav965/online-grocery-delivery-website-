import { useParams, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Package } from 'lucide-react';

export default function OrderConfirmationPage() {
  const { orderId } = useParams({ strict: false }) as { orderId: string };
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto" />
          <h1 className="text-4xl font-bold">Order Confirmed!</h1>
          <p className="text-xl text-muted-foreground">
            Your order has been placed successfully.
          </p>
        </div>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Order ID</span>
              <span className="font-mono font-semibold">{orderId}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Estimated Delivery</span>
              <span className="font-medium">Within 2-3 hours</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Status</span>
              <span className="font-medium text-green-600">Processing</span>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button
            size="lg"
            className="flex-1 gap-2"
            onClick={() => navigate({ to: '/order-tracking/$orderId', params: { orderId } })}
          >
            <Package className="h-5 w-5" />
            Track Order
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="flex-1"
            onClick={() => navigate({ to: '/products' })}
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}
