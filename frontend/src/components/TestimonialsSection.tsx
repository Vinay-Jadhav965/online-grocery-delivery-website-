import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    comment: 'Amazing service! Fresh products delivered right on time. Will definitely order again.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    comment: 'Best grocery delivery service I have used. Quality is top-notch and prices are reasonable.',
  },
  {
    id: 3,
    name: 'Emily Davis',
    rating: 5,
    comment: 'Love the variety of products available. The app is easy to use and delivery is always prompt.',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-8">What Our Customers Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src="/assets/generated/testimonial-avatar.dim_200x200.png"
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <div className="flex">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground">{testimonial.comment}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
