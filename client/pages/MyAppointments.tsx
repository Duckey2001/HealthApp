import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { PageHeader } from "@/components/PageHeader";
import { BackButton } from "@/components/BackButton";
import { BackToTop } from "@/components/BackToTop";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Calendar,
  Clock,
  Video,
  Users,
  Phone,
  MapPin,
  Star,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RefreshCw,
  MessageSquare,
  FileText,
  Download,
  Eye,
  Edit3,
  Trash2,
  Plus,
  Filter,
  Search,
  Activity,
  Heart,
  Timer,
  Bell,
} from "lucide-react";

interface Appointment {
  id: string;
  providerName: string;
  providerAddress: string;
  providerPhone: string;
  providerRating: number;
  service: string;
  date: string;
  time: string;
  duration: string;
  type: "in-person" | "video";
  status: "upcoming" | "completed" | "cancelled" | "no-show" | "rescheduled";
  bookingReference: string;
  estimatedFee: number;
  symptoms?: string;
  urgency: "normal" | "urgent" | "emergency";
  notes?: string;
  prescription?: string;
  followUpRequired?: boolean;
  countdownHours?: number;
  canReschedule: boolean;
  canCancel: boolean;
  reminderSent: boolean;
  createdAt: string;
}

export default function MyAppointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [activeTab, setActiveTab] = useState("upcoming");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Load appointments from localStorage and API
    const loadAppointments = () => {
      const storedBookings = JSON.parse(
        localStorage.getItem("healthconnect_bookings") || "[]",
      );

      // Mock additional appointments for demonstration
      const mockAppointments: Appointment[] = [
        {
          id: "APT-001",
          providerName: "Dr. Lerato Mohapi",
          providerAddress: "Old Europa, Maseru",
          providerPhone: "+266 2234 9876",
          providerRating: 4.9,
          service: "General Consultation",
          date: "2024-01-16",
          time: "10:30",
          duration: "30 min",
          type: "video",
          status: "upcoming",
          bookingReference: "HC-ABC123DEF",
          estimatedFee: 200,
          symptoms: "Regular checkup and blood pressure monitoring",
          urgency: "normal",
          countdownHours: 18,
          canReschedule: true,
          canCancel: true,
          reminderSent: false,
          createdAt: "2024-01-10",
        },
        {
          id: "APT-002",
          providerName: "Queen 'Mamohato Memorial Hospital",
          providerAddress: "Maseru, Lesotho",
          providerPhone: "+266 2232 3000",
          providerRating: 4.8,
          service: "Blood Test",
          date: "2024-01-18",
          time: "09:00",
          duration: "45 min",
          type: "in-person",
          status: "upcoming",
          bookingReference: "HC-XYZ789GHI",
          estimatedFee: 150,
          symptoms: "Routine blood work and cholesterol check",
          urgency: "normal",
          countdownHours: 66,
          canReschedule: true,
          canCancel: true,
          reminderSent: true,
          createdAt: "2024-01-12",
        },
        {
          id: "APT-003",
          providerName: "Ha Abia Health Centre",
          providerAddress: "Ha Abia, Maseru",
          providerPhone: "+266 2234 5678",
          providerRating: 4.3,
          service: "Follow-up Consultation",
          date: "2024-01-05",
          time: "14:30",
          duration: "20 min",
          type: "in-person",
          status: "completed",
          bookingReference: "HC-DEF456JKL",
          estimatedFee: 120,
          symptoms: "Follow-up for hypertension treatment",
          urgency: "normal",
          notes: "Blood pressure stable. Continue current medication.",
          prescription: "Lisinopril 10mg - Continue daily",
          followUpRequired: true,
          canReschedule: false,
          canCancel: false,
          reminderSent: true,
          createdAt: "2024-01-01",
        },
        {
          id: "APT-004",
          providerName: "Dr. Mpho Molefe Clinic",
          providerAddress: "Old Europa, Maseru",
          providerPhone: "+266 2234 9876",
          providerRating: 4.9,
          service: "Vaccination",
          date: "2023-12-15",
          time: "11:00",
          duration: "15 min",
          type: "in-person",
          status: "completed",
          bookingReference: "HC-MNO789PQR",
          estimatedFee: 80,
          symptoms: "Annual flu vaccination",
          urgency: "normal",
          notes: "Flu vaccine administered. No adverse reactions.",
          canReschedule: false,
          canCancel: false,
          reminderSent: true,
          createdAt: "2023-12-10",
        },
      ];

      // Combine stored bookings with mock data
      const combinedAppointments = [...storedBookings, ...mockAppointments];
      setAppointments(combinedAppointments);
    };

    loadAppointments();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-700";
      case "completed":
        return "bg-green-100 text-green-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      case "no-show":
        return "bg-gray-100 text-gray-700";
      case "rescheduled":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "upcoming":
        return Clock;
      case "completed":
        return CheckCircle2;
      case "cancelled":
        return XCircle;
      case "no-show":
        return AlertCircle;
      case "rescheduled":
        return RefreshCw;
      default:
        return Clock;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "emergency":
        return "bg-red-100 text-red-700 border-red-300";
      case "urgent":
        return "bg-orange-100 text-orange-700 border-orange-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getCountdownText = (hours?: number) => {
    if (!hours) return "";
    if (hours < 1) return "Starting soon";
    if (hours < 24) return `in ${hours} hours`;
    const days = Math.floor(hours / 24);
    return `in ${days} day${days > 1 ? "s" : ""}`;
  };

  const filterAppointments = (status: string) => {
    let filtered = appointments;

    if (status !== "all") {
      filtered = filtered.filter((apt) => apt.status === status);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (apt) =>
          apt.providerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          apt.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
          apt.bookingReference
            .toLowerCase()
            .includes(searchQuery.toLowerCase()),
      );
    }

    return filtered.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    );
  };

  const upcomingAppointments = filterAppointments("upcoming");
  const completedAppointments = filterAppointments("completed");
  const cancelledAppointments = filterAppointments("cancelled");

  const handleReschedule = (appointmentId: string) => {
    // In real app, this would open a rescheduling modal
    console.log("Reschedule appointment:", appointmentId);
  };

  const handleCancel = (appointmentId: string) => {
    // In real app, this would call the API
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === appointmentId
          ? {
              ...apt,
              status: "cancelled" as const,
              canReschedule: false,
              canCancel: false,
            }
          : apt,
      ),
    );
  };

  const handleJoinVideo = (appointmentId: string) => {
    // In real app, this would launch the video call
    console.log("Join video call for appointment:", appointmentId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light to-white">
      {/* Page Header with Navigation */}
      <PageHeader
        title="My Appointments"
        subtitle="Manage your healthcare visits and consultations"
        showBackButton={true}
        backTo="/app"
        backLabel="Dashboard"
        breadcrumbs={[
          { label: "Dashboard", href: "/app" },
          { label: "My Appointments", active: true }
        ]}
        actions={
          <div className="flex items-center space-x-2">
            <Button
              variant={activeTab === "upcoming" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming ({upcomingAppointments.length})
            </Button>
            <Button
              variant={activeTab === "completed" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("completed")}
            >
              Completed ({completedAppointments.length})
            </Button>
          </div>
        }
      />

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 mb-8">
          <div className="text-right">
            <div className="text-2xl font-bold text-health-text">
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-sm text-muted-foreground">Current Time</div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-2xl font-bold text-health-text">
                {currentTime.toLocaleTimeString()}
              </div>
              <div className="text-sm text-muted-foreground">
                {currentTime.toLocaleDateString()}
              </div>
            </div>
            <Button
              className="bg-gradient-to-r from-primary to-secondary"
              onClick={() => (window.location.href = "/app/book")}
            >
              <Plus className="w-4 h-4 mr-2" />
              Book New
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-health-text">
                {upcomingAppointments.length}
              </div>
              <div className="text-sm text-muted-foreground">Upcoming</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-health-text">
                {completedAppointments.length}
              </div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Video className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-health-text">
                {appointments.filter((apt) => apt.type === "video").length}
              </div>
              <div className="text-sm text-muted-foreground">Video Calls</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-health-text">
                M{appointments.reduce((sum, apt) => sum + apt.estimatedFee, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Spent</div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="mb-8 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search by provider, service, or booking reference..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </CardContent>
        </Card>

        {/* Appointments Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upcoming">
              Upcoming ({upcomingAppointments.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({completedAppointments.length})
            </TabsTrigger>
            <TabsTrigger value="cancelled">
              Cancelled ({cancelledAppointments.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            <AppointmentsList
              appointments={upcomingAppointments}
              onReschedule={handleReschedule}
              onCancel={handleCancel}
              onJoinVideo={handleJoinVideo}
              onViewDetails={setSelectedAppointment}
              type="upcoming"
              getStatusIcon={getStatusIcon}
              getStatusColor={getStatusColor}
              getUrgencyColor={getUrgencyColor}
              getCountdownText={getCountdownText}
            />
          </TabsContent>

          <TabsContent value="completed">
            <AppointmentsList
              appointments={completedAppointments}
              onReschedule={handleReschedule}
              onCancel={handleCancel}
              onJoinVideo={handleJoinVideo}
              onViewDetails={setSelectedAppointment}
              type="completed"
              getStatusIcon={getStatusIcon}
              getStatusColor={getStatusColor}
              getUrgencyColor={getUrgencyColor}
              getCountdownText={getCountdownText}
            />
          </TabsContent>

          <TabsContent value="cancelled">
            <AppointmentsList
              appointments={cancelledAppointments}
              onReschedule={handleReschedule}
              onCancel={handleCancel}
              onJoinVideo={handleJoinVideo}
              onViewDetails={setSelectedAppointment}
              type="cancelled"
              getStatusIcon={getStatusIcon}
              getStatusColor={getStatusColor}
              getUrgencyColor={getUrgencyColor}
              getCountdownText={getCountdownText}
            />
          </TabsContent>
        </Tabs>

        {/* Appointment Details Modal */}
        <Dialog
          open={!!selectedAppointment}
          onOpenChange={() => setSelectedAppointment(null)}
        >
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Appointment Details</DialogTitle>
              <DialogDescription>
                Booking Reference: {selectedAppointment?.bookingReference}
              </DialogDescription>
            </DialogHeader>

            {selectedAppointment && (
              <div className="space-y-6">
                {/* Provider & Appointment Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Provider
                    </label>
                    <p className="font-medium text-health-text">
                      {selectedAppointment.providerName}
                    </p>
                    <div className="flex items-center mt-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                      <span className="text-sm">
                        {selectedAppointment.providerRating}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Status
                    </label>
                    <div className="flex items-center space-x-2">
                      <Badge
                        className={getStatusColor(selectedAppointment.status)}
                      >
                        {selectedAppointment.status}
                      </Badge>
                      {selectedAppointment.countdownHours && (
                        <span className="text-sm text-primary font-medium">
                          {getCountdownText(selectedAppointment.countdownHours)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Date & Time
                    </label>
                    <p className="font-medium text-health-text">
                      {new Date(selectedAppointment.date).toLocaleDateString()}{" "}
                      at {selectedAppointment.time}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Duration & Fee
                    </label>
                    <p className="font-medium text-health-text">
                      {selectedAppointment.duration} • M
                      {selectedAppointment.estimatedFee}
                    </p>
                  </div>
                </div>

                {/* Service & Symptoms */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Service
                    </label>
                    <p className="font-medium text-health-text">
                      {selectedAppointment.service}
                    </p>
                  </div>
                  {selectedAppointment.symptoms && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">
                        Symptoms / Reason
                      </label>
                      <p className="font-medium text-health-text">
                        {selectedAppointment.symptoms}
                      </p>
                    </div>
                  )}
                  {selectedAppointment.notes && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">
                        Doctor's Notes
                      </label>
                      <p className="font-medium text-health-text">
                        {selectedAppointment.notes}
                      </p>
                    </div>
                  )}
                  {selectedAppointment.prescription && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">
                        Prescription
                      </label>
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="font-medium text-green-800">
                          {selectedAppointment.prescription}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Contact Info */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <label className="text-sm font-medium text-muted-foreground">
                    Contact Information
                  </label>
                  <div className="mt-2 space-y-2 text-sm">
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      {selectedAppointment.providerPhone}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {selectedAppointment.providerAddress}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3 pt-4 border-t">
                  {selectedAppointment.status === "upcoming" && (
                    <>
                      {selectedAppointment.type === "video" && (
                        <Button
                          className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600"
                          onClick={() =>
                            handleJoinVideo(selectedAppointment.id)
                          }
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Join Video Call
                        </Button>
                      )}
                      {selectedAppointment.canReschedule && (
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() =>
                            handleReschedule(selectedAppointment.id)
                          }
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Reschedule
                        </Button>
                      )}
                      {selectedAppointment.canCancel && (
                        <Button
                          variant="outline"
                          className="flex-1 text-red-600 border-red-300 hover:bg-red-50"
                          onClick={() => handleCancel(selectedAppointment.id)}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Cancel
                        </Button>
                      )}
                    </>
                  )}
                  {selectedAppointment.status === "completed" && (
                    <>
                      <Button variant="outline" className="flex-1">
                        <Download className="w-4 h-4 mr-2" />
                        Download Report
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Book Follow-up
                      </Button>
                    </>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

interface AppointmentsListProps {
  appointments: Appointment[];
  onReschedule: (id: string) => void;
  onCancel: (id: string) => void;
  onJoinVideo: (id: string) => void;
  onViewDetails: (appointment: Appointment) => void;
  type: "upcoming" | "completed" | "cancelled";
  getStatusIcon: (status: string) => any;
  getStatusColor: (status: string) => string;
  getUrgencyColor: (urgency: string) => string;
  getCountdownText: (hours?: number) => string;
}

function AppointmentsList({
  appointments,
  onReschedule,
  onCancel,
  onJoinVideo,
  onViewDetails,
  type,
  getStatusIcon,
  getStatusColor,
  getUrgencyColor,
  getCountdownText,
}: AppointmentsListProps) {
  if (appointments.length === 0) {
    return (
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-12 text-center">
          <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-health-text mb-2">
            No {type} appointments
          </h3>
          <p className="text-muted-foreground">
            {type === "upcoming"
              ? "You don't have any upcoming appointments. Book your next visit!"
              : `No ${type} appointments found.`}
          </p>
          {type === "upcoming" && (
            <Button
              className="mt-4 bg-gradient-to-r from-primary to-secondary"
              onClick={() => (window.location.href = "/app/book")}
            >
              <Plus className="w-4 h-4 mr-2" />
              Book Appointment
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {appointments.map((appointment) => {
        const StatusIcon = getStatusIcon(appointment.status);

        return (
          <Card
            key={appointment.id}
            className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300"
          >
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                {/* Status Icon & Type */}
                <div className="flex flex-col items-center space-y-2">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      appointment.type === "video"
                        ? "bg-purple-100 text-purple-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {appointment.type === "video" ? (
                      <Video className="w-6 h-6" />
                    ) : (
                      <Users className="w-6 h-6" />
                    )}
                  </div>
                  <Badge
                    className={`${getStatusColor(appointment.status)} text-xs`}
                  >
                    <StatusIcon className="w-3 h-3 mr-1" />
                    {appointment.status}
                  </Badge>
                </div>

                {/* Appointment Info */}
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold text-health-text text-lg">
                      {appointment.providerName}
                    </h3>
                    {appointment.urgency !== "normal" && (
                      <Badge
                        className={`${getUrgencyColor(appointment.urgency)} text-xs`}
                      >
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {appointment.urgency}
                      </Badge>
                    )}
                    {appointment.reminderSent && (
                      <Badge variant="outline" className="text-xs">
                        <Bell className="w-3 h-3 mr-1" />
                        Reminder sent
                      </Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Service:</p>
                      <p className="font-medium">{appointment.service}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Date & Time:</p>
                      <p className="font-medium">
                        {new Date(appointment.date).toLocaleDateString()} at{" "}
                        {appointment.time}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Duration & Fee:</p>
                      <p className="font-medium">
                        {appointment.duration} • M{appointment.estimatedFee}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Provider Rating:</p>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                        <span className="font-medium">
                          {appointment.providerRating}
                        </span>
                      </div>
                    </div>
                  </div>

                  {appointment.symptoms && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">
                        Reason for visit:
                      </p>
                      <p className="text-sm">{appointment.symptoms}</p>
                    </div>
                  )}
                </div>

                {/* Countdown & Actions */}
                <div className="text-right space-y-3">
                  {appointment.countdownHours && (
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">
                        {getCountdownText(appointment.countdownHours)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Ref: {appointment.bookingReference}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col space-y-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onViewDetails(appointment)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Details
                    </Button>

                    {appointment.status === "upcoming" && (
                      <>
                        {appointment.type === "video" && (
                          <Button
                            size="sm"
                            className="bg-gradient-to-r from-purple-500 to-purple-600"
                            onClick={() => onJoinVideo(appointment.id)}
                          >
                            <Video className="w-4 h-4 mr-1" />
                            Join
                          </Button>
                        )}

                        <div className="flex space-x-1">
                          {appointment.canReschedule && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => onReschedule(appointment.id)}
                            >
                              <RefreshCw className="w-4 h-4" />
                            </Button>
                          )}
                          {appointment.canCancel && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 border-red-300 hover:bg-red-50"
                              onClick={() => onCancel(appointment.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </>
                    )}

                    {appointment.status === "completed" && (
                      <div className="flex flex-col space-y-1">
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-1" />
                          Report
                        </Button>
                        {appointment.followUpRequired && (
                          <Button
                            size="sm"
                            className="bg-gradient-to-r from-primary to-secondary"
                          >
                            <Plus className="w-4 h-4 mr-1" />
                            Follow-up
                          </Button>
                        )}
                      </div>
                    )}

                    <Button size="sm" variant="outline">
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  );
}
