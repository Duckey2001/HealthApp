import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

export default function ReportsAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-health-text">
          Reports & Analytics
        </h1>
        <p className="text-muted-foreground">
          Practice insights and performance metrics
        </p>
      </div>

      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-12 text-center">
          <BarChart3 className="w-16 h-16 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-health-text mb-2">
            Advanced Analytics
          </h3>
          <p className="text-muted-foreground">
            Detailed reports and business intelligence
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
