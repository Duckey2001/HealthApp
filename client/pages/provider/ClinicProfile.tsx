import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building } from "lucide-react";

export default function ClinicProfile() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-health-text">Clinic Profile</h1>
        <p className="text-muted-foreground">
          Manage your practice information
        </p>
      </div>

      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-12 text-center">
          <Building className="w-16 h-16 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-health-text mb-2">
            Practice Settings
          </h3>
          <p className="text-muted-foreground">
            Update clinic information, contact details, and location
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
