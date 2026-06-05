import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import { useLoyalty } from '../context/LoyaltyContext';

export default function LoyaltyPointsDisplay() {
  const { points } = useLoyalty();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
          Loyalty Points
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-green-600">{points}</div>
        <p className="text-sm text-muted-foreground mt-1">
          Earn 1 point for every dollar spent
        </p>
      </CardContent>
    </Card>
  );
}
