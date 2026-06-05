import { Progress } from '@/components/ui/progress';
import { Truck } from 'lucide-react';

type FreeDeliveryProgressProps = {
  currentTotal: number;
  threshold: number;
};

export default function FreeDeliveryProgress({ currentTotal, threshold }: FreeDeliveryProgressProps) {
  const progress = Math.min((currentTotal / threshold) * 100, 100);
  const remaining = Math.max(threshold - currentTotal, 0);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <Truck className="h-4 w-4 text-green-600" />
          <span className="font-medium">Free Delivery</span>
        </div>
        {remaining > 0 ? (
          <span className="text-muted-foreground">
            ${(remaining / 100).toFixed(2)} away
          </span>
        ) : (
          <span className="text-green-600 font-medium">Unlocked!</span>
        )}
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
}
