import { Card, CardContent } from '@/components/ui/card';
import StarRating from './StarRating';

type Review = {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
};

// Mock reviews - TODO: Replace with backend data
const mockReviews: Review[] = [
  {
    id: '1',
    userName: 'John Doe',
    rating: 5,
    comment: 'Excellent quality! Fresh and delicious.',
    date: '2026-02-15',
  },
  {
    id: '2',
    userName: 'Jane Smith',
    rating: 4,
    comment: 'Good product, fast delivery.',
    date: '2026-02-10',
  },
];

type ReviewsListProps = {
  productId: string;
};

export default function ReviewsList({ productId }: ReviewsListProps) {
  // TODO: Fetch reviews from backend
  const reviews = mockReviews;

  if (reviews.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center text-muted-foreground">
          No reviews yet. Be the first to review this product!
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <Card key={review.id}>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-semibold">{review.userName}</div>
                <div className="text-sm text-muted-foreground">
                  {new Date(review.date).toLocaleDateString()}
                </div>
              </div>
              <StarRating rating={review.rating} readonly size="sm" />
            </div>
            <p className="text-muted-foreground">{review.comment}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
