import { Button } from '@/components/ui/button';
import { Smartphone } from 'lucide-react';

export default function AppDownloadSection() {
  return (
    <section className="container mx-auto px-4">
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 items-center p-8 md:p-12">
          <div className="text-white space-y-6">
            <h2 className="text-4xl font-bold">Download Our App</h2>
            <p className="text-lg text-green-50">
              Get exclusive deals and faster checkout. Available on iOS and Android.
            </p>
            <div className="flex gap-4">
              <Button size="lg" variant="secondary" className="gap-2">
                <Smartphone className="h-5 w-5" />
                App Store
              </Button>
              <Button size="lg" variant="secondary" className="gap-2">
                <Smartphone className="h-5 w-5" />
                Google Play
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="/assets/generated/app-download.dim_800x600.png"
              alt="Mobile App"
              className="max-w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
