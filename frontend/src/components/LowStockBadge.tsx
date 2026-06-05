import { Badge } from '@/components/ui/badge';
import { AlertTriangle } from 'lucide-react';

type LowStockBadgeProps = {
  stock: number;
  threshold?: number;
};

export default function LowStockBadge({ stock, threshold = 10 }: LowStockBadgeProps) {
  if (stock > threshold) return null;

  return (
    <Badge
      variant="destructive"
      className="absolute bottom-2 left-2 gap-1"
    >
      <AlertTriangle className="h-3 w-3" />
      Only {stock} left
    </Badge>
  );
}
