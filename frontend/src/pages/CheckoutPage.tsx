import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../context/CartContext';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useUserProfile';
import { useCreateCheckoutSession } from '../hooks/useCheckout';
import { useIsStripeConfigured } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CheckoutProgress from '../components/CheckoutProgress';
import AddressForm from '../components/AddressForm';
import OrderSummary from '../components/OrderSummary';
import StripeSetup from '../components/StripeSetup';
import { toast } from 'sonner';
import type { ShoppingItem } from '../backend';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: isStripeConfigured } = useIsStripeConfigured();
  const { items, total, clearCart } = useCart();
  const createCheckoutSession = useCreateCheckoutSession();
  const [selectedAddress, setSelectedAddress] = useState('');
  const [step, setStep] = useState<'address' | 'payment'>('address');

  if (!identity) {
    navigate({ to: '/' });
    return null;
  }

  if (items.length === 0) {
    navigate({ to: '/cart' });
    return null;
  }

  if (!isStripeConfigured) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Payment Setup Required</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Payment processing is not yet configured. Please contact the administrator.
            </p>
            <StripeSetup />
          </CardContent>
        </Card>
      </div>
    );
  }

  const deliveryFee = total >= 5000 ? 0 : 500;
  const finalTotal = total + deliveryFee;

  const handleProceedToPayment = () => {
    if (!selectedAddress) {
      toast.error('Please select a delivery address');
      return;
    }
    setStep('payment');
  };

  const handlePayment = async () => {
    try {
      const shoppingItems: ShoppingItem[] = items.map((item) => {
        const price = Number(item.product.price);
        const discount = Number(item.product.discount);
        const finalPrice = price - (price * discount) / 100;

        return {
          productName: item.product.name,
          productDescription: item.product.description,
          priceInCents: BigInt(finalPrice),
          quantity: BigInt(item.quantity),
          currency: 'usd',
        };
      });

      const session = await createCheckoutSession.mutateAsync(shoppingItems);
      if (!session?.url) {
        throw new Error('Stripe session missing url');
      }
      window.location.href = session.url;
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to create checkout session');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <CheckoutProgress currentStep={step} />

      <div className="grid lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2 space-y-6">
          {step === 'address' && (
            <Card>
              <CardHeader>
                <CardTitle>Delivery Address</CardTitle>
              </CardHeader>
              <CardContent>
                <AddressForm
                  addresses={userProfile?.addresses || []}
                  selectedAddress={selectedAddress}
                  onSelectAddress={setSelectedAddress}
                />
                <Button
                  size="lg"
                  className="w-full mt-6"
                  onClick={handleProceedToPayment}
                  disabled={!selectedAddress}
                >
                  Continue to Payment
                </Button>
              </CardContent>
            </Card>
          )}

          {step === 'payment' && (
            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  You will be redirected to Stripe to complete your payment securely.
                </p>
                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => setStep('address')}>
                    Back
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1"
                    onClick={handlePayment}
                    disabled={createCheckoutSession.isPending}
                  >
                    {createCheckoutSession.isPending ? 'Processing...' : 'Pay Now'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="lg:col-span-1">
          <OrderSummary
            items={items}
            subtotal={total}
            deliveryFee={deliveryFee}
            total={finalTotal}
          />
        </div>
      </div>
    </div>
  );
}
