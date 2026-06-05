import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetOrdersByUser } from '../hooks/useQueries';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, Eye } from 'lucide-react';
import OrderStatusBadge from '../components/OrderStatusBadge';
import ReorderButton from '../components/ReorderButton';

export default function OrderHistoryPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const userPrincipal = identity?.getPrincipal().toString();
  const { data: orders = [], isLoading } = useGetOrdersByUser(userPrincipal);

  if (!identity) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground mb-4">Please log in to view your orders</p>
        <Button onClick={() => navigate({ to: '/' })}>Go to Home</Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">Loading orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <Package className="w-24 h-24 mx-auto text-muted-foreground" />
          <h2 className="text-2xl font-bold">No orders yet</h2>
          <p className="text-muted-foreground">Start shopping to see your orders here!</p>
          <Button onClick={() => navigate({ to: '/products' })}>
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Order History</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">Order #{order.id}</h3>
                  <p className="text-sm text-muted-foreground">
                    {order.items.length} item(s)
                  </p>
                </div>
                <OrderStatusBadge status="Delivered" />
              </div>

              <div className="space-y-2 mb-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Product ID: {item.productId} x {Number(item.quantity)}
                    </span>
                    <span className="font-medium">
                      ${(Number(item.price) / 100).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="text-lg font-bold">
                  Total: ${(Number(order.totalAmount) / 100).toFixed(2)}
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-2"
                    onClick={() =>
                      navigate({ to: '/order-tracking/$orderId', params: { orderId: order.id } })
                    }
                  >
                    <Eye className="h-4 w-4" />
                    View
                  </Button>
                  <ReorderButton orderId={order.id} items={order.items} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
