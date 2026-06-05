import { useIsAdmin } from '../../hooks/useUserProfile';
import { Card, CardContent } from '@/components/ui/card';
import AccessDeniedScreen from '../../components/AccessDeniedScreen';

export default function ReviewModerationPage() {
  const { data: isAdmin, isLoading } = useIsAdmin();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return <AccessDeniedScreen />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Review Moderation</h1>
      <Card>
        <CardContent className="pt-6">
          <p className="text-muted-foreground text-center">
            Review moderation features will be available once the backend implements the review system.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
