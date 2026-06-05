import { useParams, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Package, Truck, CheckCircle } from 'lucide-react';
import OrderStatusBadge from '../components/OrderStatusBadge';

export default function OrderTrackingPage() {
  const { orderId } = useParams({ strict: false }) as { orderId: string };
  const navigate = useNavigate();

  // TODO: Fetch actual order data from backend
  const orderStatus = 'Shipped';

  const statusSteps = [
    { id: 'Pending', label: 'Order Placed', icon: Package, completed: true },
    { id: 'Packed', label: 'Packed', icon: Package, completed: true },
    { id: 'Shipped', label: 'Shipped', icon: Truck, completed: true },
    { id: 'Delivered', label: 'Delivered', icon: CheckCircle, completed: false },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => navigate({ to: '/orders' })} className="gap-2 mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Orders
      </Button>

      <div className="max-w-3xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Order #{orderId}</CardTitle>
              <OrderStatusBadge status={orderStatus} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {statusSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.id} className="flex items-start gap-4">
                    <div className="relative">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          step.completed
                            ? 'bg-green-600 text-white'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      {index < statusSteps.length - 1 && (
                        <div
                          className={`absolute left-6 top-12 w-0.5 h-12 ${
                            step.completed ? 'bg-green-600' : 'bg-muted'
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="font-semibold">{step.label}</h3>
                      <p className="text-sm text-muted-foreground">
                        {step.completed ? 'Completed' : 'Pending'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
