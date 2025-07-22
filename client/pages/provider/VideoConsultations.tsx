import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Video, Calendar, Users, Clock, Play, Phone } from "lucide-react";

export default function VideoConsultations() {
  const scheduledSessions = [
    {
      id: 1,
      patientName: "Thabo Mokoena",
      time: "10:30 AM",
      date: "Today",
      duration: "15 min",
      status: "scheduled",
    },
    {
      id: 2,
      patientName: "Lerato Mohapi",
      time: "02:00 PM",
      date: "Today",
      duration: "45 min",
      status: "scheduled",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-health-text">
          Video Consultations
        </h1>
        <p className="text-muted-foreground">
          Manage your telemedicine sessions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Video className="w-5 h-5 mr-2" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full bg-gradient-to-r from-purple-500 to-purple-600">
              <Video className="w-4 h-4 mr-2" />
              Start Instant Consultation
            </Button>
            <Button variant="outline" className="w-full">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Video Session
            </Button>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Today's Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduledSessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{session.patientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {session.time} • {session.duration}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-purple-500 to-purple-600"
                  >
                    <Play className="w-4 h-4 mr-1" />
                    Join
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-12 text-center">
          <Video className="w-16 h-16 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-health-text mb-2">
            Advanced Video Platform
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Secure, HIPAA-compliant video consultations with real-time
            note-taking, screen sharing, and integrated patient records.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
