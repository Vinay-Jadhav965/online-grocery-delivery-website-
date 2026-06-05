import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function RefundPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold">Refund Policy</h1>

        <Card>
          <CardHeader>
            <CardTitle>Our Commitment to Quality</CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            <p>
              At FreshGrocer, we are committed to providing you with the freshest and highest quality
              groceries. If you're not completely satisfied with your purchase, we're here to help.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Refund Eligibility</CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            <ul>
              <li>Products must be reported within 24 hours of delivery</li>
              <li>Items must be in their original condition and packaging</li>
              <li>Perishable items must show clear signs of quality issues</li>
              <li>Photographic evidence may be required for damaged or spoiled items</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Refund Process</CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            <ol>
              <li>Contact our customer support team within 24 hours of delivery</li>
              <li>Provide your order number and details of the issue</li>
              <li>Our team will review your request within 1-2 business days</li>
              <li>Approved refunds will be processed within 5-7 business days</li>
              <li>Refunds will be issued to your original payment method</li>
            </ol>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Non-Refundable Items</CardTitle>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none">
            <ul>
              <li>Items consumed or used</li>
              <li>Products damaged due to customer mishandling</li>
              <li>Items not reported within the 24-hour window</li>
              <li>Special order or custom items (unless defective)</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              If you have any questions about our refund policy, please contact our customer support
              team. We're here to ensure your complete satisfaction.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
