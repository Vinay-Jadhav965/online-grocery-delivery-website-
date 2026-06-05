import { useIsAdmin } from '../../hooks/useUserProfile';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AccessDeniedScreen from '../../components/AccessDeniedScreen';
import { DollarSign, ShoppingCart, TrendingUp } from 'lucide-react';

export default function AnalyticsPage() {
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

  // Mock data - TODO: Replace with backend data
  const stats = [
    { title: 'Total Revenue', value: '$0.00', icon: DollarSign, change: '+0%' },
    { title: 'Total Orders', value: '0', icon: ShoppingCart, change: '+0%' },
    { title: 'Average Order Value', value: '$0.00', icon: TrendingUp, change: '+0%' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Analytics & Reports</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change} from last month</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardContent className="pt-6">
          <p className="text-muted-foreground text-center">
            Detailed analytics and CSV export will be available once the backend implements analytics methods.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
