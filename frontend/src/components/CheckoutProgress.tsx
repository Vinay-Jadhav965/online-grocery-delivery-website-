import { Check } from 'lucide-react';

type CheckoutProgressProps = {
  currentStep: 'address' | 'payment';
};

const steps = [
  { id: 'address', label: 'Address' },
  { id: 'payment', label: 'Payment' },
  { id: 'confirmation', label: 'Confirmation' },
];

export default function CheckoutProgress({ currentStep }: CheckoutProgressProps) {
  const currentIndex = steps.findIndex((s) => s.id === currentStep);

  return (
    <div className="flex items-center justify-center">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                index <= currentIndex
                  ? 'bg-green-600 border-green-600 text-white'
                  : 'border-muted-foreground text-muted-foreground'
              }`}
            >
              {index < currentIndex ? (
                <Check className="h-5 w-5" />
              ) : (
                <span>{index + 1}</span>
              )}
            </div>
            <span className="text-sm mt-2 font-medium">{step.label}</span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`w-24 h-0.5 mx-4 transition-colors ${
                index < currentIndex ? 'bg-green-600' : 'bg-muted'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
