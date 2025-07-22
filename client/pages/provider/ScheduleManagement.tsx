import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Calendar } from "lucide-react";

export default function ScheduleManagement() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-health-text">
          Schedule & Working Hours
        </h1>
        <p className="text-muted-foreground">
          Manage your availability and working schedule
        </p>
      </div>

      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-12 text-center">
          <Clock className="w-16 h-16 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-health-text mb-2">
            Schedule Management
          </h3>
          <p className="text-muted-foreground">
            Configure working hours, holidays, and availability
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
