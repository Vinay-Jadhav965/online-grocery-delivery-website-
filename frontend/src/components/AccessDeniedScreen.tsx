import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ShieldAlert } from 'lucide-react';

export default function AccessDeniedScreen() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto text-center space-y-6">
        <ShieldAlert className="w-24 h-24 mx-auto text-destructive" />
        <h1 className="text-3xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground">
          You don't have permission to access this page. This area is restricted to administrators only.
        </p>
        <Button onClick={() => navigate({ to: '/' })}>
          Go to Home
        </Button>
      </div>
    </div>
  );
}
