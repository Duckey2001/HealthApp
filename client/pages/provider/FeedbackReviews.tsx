import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function FeedbackReviews() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-health-text">
          Feedback & Reviews
        </h1>
        <p className="text-muted-foreground">Patient feedback and ratings</p>
      </div>

      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-12 text-center">
          <Star className="w-16 h-16 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-health-text mb-2">
            Patient Reviews
          </h3>
          <p className="text-muted-foreground">
            View and respond to patient feedback
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
