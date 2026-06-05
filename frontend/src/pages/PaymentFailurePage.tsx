import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { XCircle } from 'lucide-react';

export default function PaymentFailurePage() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="flex justify-center">
          <XCircle className="h-24 w-24 text-red-500" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Payment Failed</h1>
          <p className="text-xl text-muted-foreground">
            We couldn't process your payment. Please try again or use a different payment method.
          </p>
        </div>
        <div className="flex gap-4 justify-center">
          <Button size="lg" onClick={() => navigate({ to: '/checkout' })}>
            Try Again
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate({ to: '/cart' })}>
            Back to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
