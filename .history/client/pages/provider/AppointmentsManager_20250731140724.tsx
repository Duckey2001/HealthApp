import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Calendar,
  Clock,
  Users,
  Video,
  Phone,
  CheckCircle2,
  X,
  Search,
  Filter,
  Download,
  Eye,
  MessageSquare,
  MapPin,
  AlertCircle,
  CalendarPlus,
  Bell,
} from "lucide-react";

interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  date: string;
  time: string;
  service: string;
  type: "in-person" | "video";
  status: "pending" | "confirmed" | "completed" | "cancelled" | "no-show";
  duration: string;
  notes?: string;
  symptoms?: string;
  urgency: "normal" | "urgent" | "emergency";
  bookingReference: string;
  createdAt: string;
}

export default function AppointmentsManager() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [activeTab, setActiveTab] = useState("today");

  // Mock data - in real app, this would come from API
  const appointments: Appointment[] = [
    {
      id: "APT-001",
      patientName: "Mosa Tlali",
      patientEmail: "mosa.tlali@email.com",
      patientPhone: "+266 5678 1234",
      date: "2024-01-15",
      time: "09:00",
      service: "General Consultation",
      type: "in-person",
      status: "confirmed",
      duration: "30 min",
      symptoms: "Headache and fever for 3 days",
      urgency: "normal",
      bookingReference: "HC-ABC123",
      createdAt: "2024-01-10",
    },
    {
      id: "APT-002",
      patientName: "Thabo Mokoena",
      patientEmail: "thabo.mokoena@email.com",
      patientPhone: "+266 5678 5678",
      date: "2024-01-15",
      time: "10:30",
      service: "Follow-up Consultation",
      type: "video",
      status: "confirmed",
      duration: "15 min",
      symptoms: "Diabetes follow-up check",
      urgency: "normal",
      bookingReference: "HC-DEF456",
      createdAt: "2024-01-12",
    },
    {
      id: "APT-003",
      patientName: "Palesa Ramohi",
      patientEmail: "palesa.ramohi@email.com",
      patientPhone: "+266 5678 9012",
      date: "2024-01-15",
      time: "11:00",
      service: "Blood Pressure Check",
      type: "in-person",
      status: "pending",
      duration: "20 min",
      symptoms: "High blood pressure monitoring",
      urgency: "urgent",
      bookingReference: "HC-GHI789",
      createdAt: "2024-01-14",
    },
    {
      id: "APT-004",
      patientName: "Lerato Mohapi",
      patientEmail: "lerato.mohapi@email.com",
      patientPhone: "+266 5678 3456",
      date: "2024-01-15",
      time: "14:00",
      service: "Diabetes Consultation",
      type: "video",
      status: "confirmed",
      duration: "45 min",
      symptoms: "Blood sugar level consultation",
      urgency: "normal",
      bookingReference: "HC-JKL012",
      createdAt: "2024-01-13",
    },
    {
      id: "APT-005",
      patientName: "Khotso Molefe",
      patientEmail: "khotso.molefe@email.com",
      patientPhone: "+266 5678 7890",
      date: "2024-01-16",
      time: "09:30",
      service: "General Consultation",
      type: "in-person",
      status: "pending",
      duration: "30 min",
      symptoms: "Chest pain and breathing issues",
      urgency: "urgent",
      bookingReference: "HC-MNO345",
      createdAt: "2024-01-14",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "completed":
        return "bg-blue-100 text-blue-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      case "no-show":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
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

  const getTypeIcon = (type: string) => {
    return type === "video" ? Video : Users;
  };

  const handleStatusChange = (appointmentId: string, newStatus: string) => {
    // In real app, this would update the database
    console.log(
      `Updating appointment ${appointmentId} to status: ${newStatus}`,
    );
  };

  const filterAppointments = (appointments: Appointment[]) => {
    return appointments.filter((appointment) => {
      const matchesSearch =
        appointment.patientName
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        appointment.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
        appointment.bookingReference
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || appointment.status === statusFilter;
      const matchesType =
        typeFilter === "all" || appointment.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  };

  const getTodayAppointments = () => {
    const today = new Date().toISOString().split("T")[0];
    return filterAppointments(appointments.filter((apt) => apt.date === today));
  };

  const getUpcomingAppointments = () => {
    const today = new Date().toISOString().split("T")[0];
    return filterAppointments(appointments.filter((apt) => apt.date > today));
  };

  const getPastAppointments = () => {
    const today = new Date().toISOString().split("T")[0];
    return filterAppointments(appointments.filter((apt) => apt.date < today));
  };

  const exportToCalendar = () => {
    // In real app, this would generate calendar file
    console.log("Exporting appointments to calendar");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-health-text">
            Appointments Manager
          </h1>
          <p className="text-muted-foreground">
            Manage all your patient appointments
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={exportToCalendar}>
            <Download className="w-4 h-4 mr-2" />
            Export Calendar
          </Button>
          <Button className="bg-gradient-to-r from-primary to-secondary">
            <CalendarPlus className="w-4 h-4 mr-2" />
            New Appointment
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by patient name, service, or booking reference..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="no-show">No Show</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="in-person">In-Person</SelectItem>
                <SelectItem value="video">Video Call</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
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
          <TabsTrigger value="today">
            Today ({getTodayAppointments().length})
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming ({getUpcomingAppointments().length})
          </TabsTrigger>
          <TabsTrigger value="past">
            Past ({getPastAppointments().length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="today">
          <AppointmentsList
            appointments={getTodayAppointments()}
            onStatusChange={handleStatusChange}
            onViewDetails={setSelectedAppointment}
            getTypeIcon={getTypeIcon}
            getStatusColor={getStatusColor}
            getUrgencyColor={getUrgencyColor}
          />
        </TabsContent>

        <TabsContent value="upcoming">
          <AppointmentsList
            appointments={getUpcomingAppointments()}
            onStatusChange={handleStatusChange}
            onViewDetails={setSelectedAppointment}
            getTypeIcon={getTypeIcon}
            getStatusColor={getStatusColor}
            getUrgencyColor={getUrgencyColor}
          />
        </TabsContent>

        <TabsContent value="past">
          <AppointmentsList
            appointments={getPastAppointments()}
            onStatusChange={handleStatusChange}
            onViewDetails={setSelectedAppointment}
            getTypeIcon={getTypeIcon}
            getStatusColor={getStatusColor}
            getUrgencyColor={getUrgencyColor}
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
              {/* Patient Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Patient Name
                  </label>
                  <p className="font-medium text-health-text">
                    {selectedAppointment.patientName}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Phone
                  </label>
                  <p className="font-medium text-health-text">
                    {selectedAppointment.patientPhone}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Email
                  </label>
                  <p className="font-medium text-health-text">
                    {selectedAppointment.patientEmail}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Status
                  </label>
                  <Badge className={getStatusColor(selectedAppointment.status)}>
                    {selectedAppointment.status}
                  </Badge>
                </div>
              </div>

              {/* Appointment Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Date & Time
                  </label>
                  <p className="font-medium text-health-text">
                    {new Date(selectedAppointment.date).toLocaleDateString()} at{" "}
                    {selectedAppointment.time}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Duration
                  </label>
                  <p className="font-medium text-health-text">
                    {selectedAppointment.duration}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Service
                  </label>
                  <p className="font-medium text-health-text">
                    {selectedAppointment.service}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Type
                  </label>
                  <div className="flex items-center space-x-2">
                    {selectedAppointment.type === "video" ? (
                      <Video className="w-4 h-4" />
                    ) : (
                      <Users className="w-4 h-4" />
                    )}
                    <span className="font-medium text-health-text capitalize">
                      {selectedAppointment.type}
                    </span>
                  </div>
                </div>
              </div>

              {/* Symptoms */}
              {selectedAppointment.symptoms && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Symptoms / Reason
                  </label>
                  <p className="font-medium text-health-text mt-1">
                    {selectedAppointment.symptoms}
                  </p>
                </div>
              )}

              {/* Urgency */}
              {selectedAppointment.urgency !== "normal" && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Urgency Level
                  </label>
                  <Badge
                    className={getUrgencyColor(selectedAppointment.urgency)}
                  >
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {selectedAppointment.urgency}
                  </Badge>
                </div>
              )}

              {/* Actions */}
              <div className="flex space-x-3 pt-4 border-t">
                <Button
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  onClick={() =>
                    handleStatusChange(selectedAppointment.id, "confirmed")
                  }
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Confirm
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() =>
                    handleStatusChange(selectedAppointment.id, "completed")
                  }
                >
                  Mark Complete
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 text-red-600 border-red-300 hover:bg-red-50"
                  onClick={() =>
                    handleStatusChange(selectedAppointment.id, "cancelled")
                  }
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

interface AppointmentsListProps {
  appointments: Appointment[];
  onStatusChange: (id: string, status: string) => void;
  onViewDetails: (appointment: Appointment) => void;
  getTypeIcon: (type: string) => any;
  getStatusColor: (status: string) => string;
  getUrgencyColor: (urgency: string) => string;
}

function AppointmentsList({
  appointments,
  onStatusChange,
  onViewDetails,
  getTypeIcon,
  getStatusColor,
  getUrgencyColor,
}: AppointmentsListProps) {
  if (appointments.length === 0) {
    return (
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardContent className="p-12 text-center">
          <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-health-text mb-2">
            No appointments found
          </h3>
          <p className="text-muted-foreground">
            No appointments match your current filters.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {appointments.map((appointment) => {
        const TypeIcon = getTypeIcon(appointment.type);

        return (
          <Card
            key={appointment.id}
            className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300"
          >
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                {/* Type Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    appointment.type === "video"
                      ? "bg-purple-100 text-purple-600"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  <TypeIcon className="w-6 h-6" />
                </div>

                {/* Patient Info */}
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-1">
                    <h3 className="font-semibold text-health-text">
                      {appointment.patientName}
                    </h3>
                    <Badge
                      className={`${getStatusColor(appointment.status)} text-xs`}
                    >
                      {appointment.status}
                    </Badge>
                    {appointment.urgency !== "normal" && (
                      <Badge
                        className={`${getUrgencyColor(appointment.urgency)} text-xs`}
                      >
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {appointment.urgency}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {appointment.service} • {appointment.duration}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {appointment.symptoms}
                  </p>
                </div>

                {/* Time & Date */}
                <div className="text-right">
                  <p className="font-medium text-health-text">
                    {appointment.time}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(appointment.date).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {appointment.bookingReference}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col space-y-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onViewDetails(appointment)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Details
                  </Button>

                  {appointment.type === "video" &&
                    appointment.status === "confirmed" && (
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-purple-500 to-purple-600"
                      >
                        <Video className="w-4 h-4 mr-1" />
                        Join
                      </Button>
                    )}

                  <Button size="sm" variant="outline">
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
