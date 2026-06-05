import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useSearchProducts } from '../hooks/useQueries';
import { toast } from 'sonner';
import type { OrderItem } from '../backend';

type ReorderButtonProps = {
  orderId: string;
  items: OrderItem[];
};

export default function ReorderButton({ orderId, items }: ReorderButtonProps) {
  const { addItem } = useCart();
  const { data: products = [] } = useSearchProducts(' ');

  const handleReorder = () => {
    let addedCount = 0;

    items.forEach((orderItem) => {
      const product = products.find((p) => p.id === orderItem.productId);
      if (product) {
        addItem(product, Number(orderItem.quantity));
        addedCount++;
      }
    });

    if (addedCount > 0) {
      toast.success(`Added ${addedCount} item(s) to cart!`);
    } else {
      toast.error('Products from this order are no longer available');
    }
  };

  return (
    <Button size="sm" variant="outline" className="gap-2" onClick={handleReorder}>
      <RotateCcw className="h-4 w-4" />
      Reorder
    </Button>
  );
}
