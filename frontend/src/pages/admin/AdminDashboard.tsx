import { useNavigate } from '@tanstack/react-router';
import { useIsAdmin } from '../../hooks/useUserProfile';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, ShoppingCart, BarChart3, Star, Tag, Settings } from 'lucide-react';
import AccessDeniedScreen from '../../components/AccessDeniedScreen';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { data: isAdmin, isLoading } = useIsAdmin();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return <AccessDeniedScreen />;
  }

  const menuItems = [
    {
      title: 'Product Management',
      description: 'Add, edit, and manage products',
      icon: Package,
      path: '/admin/products',
    },
    {
      title: 'Order Management',
      description: 'View and update order status',
      icon: ShoppingCart,
      path: '/admin/orders',
    },
    {
      title: 'Analytics',
      description: 'View sales and revenue reports',
      icon: BarChart3,
      path: '/admin/analytics',
    },
    {
      title: 'Review Moderation',
      description: 'Approve or reject customer reviews',
      icon: Star,
      path: '/admin/reviews',
    },
    {
      title: 'Coupon Management',
      description: 'Create and manage discount coupons',
      icon: Tag,
      path: '/admin/coupons',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.path}
              className="cursor-pointer hover:shadow-lg transition-all hover:scale-105"
              onClick={() => navigate({ to: item.path })}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
