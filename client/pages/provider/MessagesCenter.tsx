import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

export default function MessagesCenter() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-health-text">Messages Center</h1>
        <p className="text-muted-foreground">
          Patient messages and communication
        </p>
      </div>

      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-12 text-center">
          <MessageSquare className="w-16 h-16 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-health-text mb-2">
            Secure Messaging
          </h3>
          <p className="text-muted-foreground">
            HIPAA-compliant patient communication system
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
