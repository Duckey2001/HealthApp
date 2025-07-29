import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import {
  Users,
  Calendar,
  Video,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Activity,
  BarChart3,
  PieChart,
  ArrowUp,
  ArrowDown,
  Eye,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

interface Statistic {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  icon: any;
  color: string;
}

interface Appointment {
  id: string;
  patientName: string;
  time: string;
  service: string;
  type: "in-person" | "video";
  status: "confirmed" | "pending" | "completed";
  duration: string;
}

interface ChartData {
  name: string;
  value: number;
  color: string;
}

export default function ProviderHome() {
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock data - in real app, this would come from API
  const statistics: Statistic[] = [
    {
      title: "Total Patients",
      value: "1,247",
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Today's Appointments",
      value: "18",
      change: "+3",
      trend: "up",
      icon: Calendar,
      color: "from-green-500 to-green-600",
    },
    {
      title: "Video Consultations",
      value: "156",
      change: "+23%",
      trend: "up",
      icon: Video,
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Monthly Revenue",
      value: "M45,680",
      change: "+8.5%",
      trend: "up",
      icon: DollarSign,
      color: "from-orange-500 to-orange-600",
    },
  ];

  const todayAppointments: Appointment[] = [
    {
      id: "1",
      patientName: "Mosa Tlali",
      time: "09:00 AM",
      service: "General Consultation",
      type: "in-person",
      status: "confirmed",
      duration: "30 min",
    },
    {
      id: "2",
      patientName: "Thabo Mokoena",
      time: "10:30 AM",
      service: "Follow-up",
      type: "video",
      status: "confirmed",
      duration: "15 min",
    },
    {
      id: "3",
      patientName: "Palesa Ramohi",
      time: "11:00 AM",
      service: "Blood Pressure Check",
      type: "in-person",
      status: "pending",
      duration: "20 min",
    },
    {
      id: "4",
      patientName: "Lerato Mohapi",
      time: "02:00 PM",
      service: "Diabetes Consultation",
      type: "video",
      status: "confirmed",
      duration: "45 min",
    },
    {
      id: "5",
      patientName: "Khotso Molefe",
      time: "03:30 PM",
      service: "General Consultation",
      type: "in-person",
      status: "confirmed",
      duration: "30 min",
    },
  ];

  const commonConditions: ChartData[] = [
    { name: "Hypertension", value: 35, color: "#3b82f6" },
    { name: "Diabetes", value: 25, color: "#10b981" },
    { name: "Respiratory Issues", value: 20, color: "#8b5cf6" },
    { name: "General Check-up", value: 15, color: "#f59e0b" },
    { name: "Others", value: 5, color: "#ef4444" },
  ];

  const serviceStats: ChartData[] = [
    { name: "Consultations", value: 45, color: "#3b82f6" },
    { name: "Follow-ups", value: 25, color: "#10b981" },
    { name: "Emergency Care", value: 15, color: "#ef4444" },
    { name: "Health Screening", value: 10, color: "#f59e0b" },
    { name: "Vaccinations", value: 5, color: "#8b5cf6" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "completed":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getTypeIcon = (type: string) => {
    return type === "video" ? Video : Users;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-health-text">
            Good{" "}
            {currentTime.getHours() < 12
              ? "Morning"
              : currentTime.getHours() < 18
                ? "Afternoon"
                : "Evening"}
            , Dr. {user?.name?.split(" ")[1] || user?.name}
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's your practice overview for {currentTime.toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-health-text">
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-sm text-muted-foreground">
              {currentTime.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statistics.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon =
            stat.trend === "up"
              ? ArrowUp
              : stat.trend === "down"
                ? ArrowDown
                : Activity;

          return (
            <Card
              key={index}
              className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-health-text mt-1">
                      {stat.value}
                    </p>
                    <div
                      className={`flex items-center mt-2 text-sm ${
                        stat.trend === "up"
                          ? "text-green-600"
                          : stat.trend === "down"
                            ? "text-red-600"
                            : "text-gray-600"
                      }`}
                    >
                      <TrendIcon className="w-4 h-4 mr-1" />
                      {stat.change} from last month
                    </div>
                  </div>
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Appointments */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center text-health-text">
                  <Calendar className="w-5 h-5 mr-2" />
                  Today's Appointments
                </CardTitle>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/provider/appointments">
                    <Eye className="w-4 h-4 mr-2" />
                    View All
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todayAppointments.map((appointment) => {
                  const TypeIcon = getTypeIcon(appointment.type);

                  return (
                    <div
                      key={appointment.id}
                      className="flex items-center space-x-4 p-4 rounded-lg border border-gray-100 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex-shrink-0">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            appointment.type === "video"
                              ? "bg-purple-100 text-purple-600"
                              : "bg-blue-100 text-blue-600"
                          }`}
                        >
                          <TypeIcon className="w-5 h-5" />
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <p className="font-medium text-health-text">
                            {appointment.patientName}
                          </p>
                          <Badge className={getStatusColor(appointment.status)}>
                            {appointment.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {appointment.service} • {appointment.duration}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-medium text-health-text">
                          {appointment.time}
                        </p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {appointment.type}
                        </p>
                      </div>

                      <div className="flex space-x-2">
                        {appointment.type === "video" && (
                          <Button size="sm" variant="outline">
                            <Video className="w-4 h-4 mr-1" />
                            Join
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <Phone className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Stats */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center text-health-text">
                <Activity className="w-5 h-5 mr-2" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                className="w-full justify-start bg-gradient-to-r from-blue-500 to-blue-600"
                asChild
              >
                <Link to="/provider/appointments">
                  <Calendar className="w-4 h-4 mr-2" />
                  Manage Appointments
                </Link>
              </Button>
              <Button
                className="w-full justify-start bg-gradient-to-r from-green-500 to-green-600"
                asChild
              >
                <Link to="/provider/video">
                  <Video className="w-4 h-4 mr-2" />
                  Start Video Call
                </Link>
              </Button>
              <Button
                className="w-full justify-start bg-gradient-to-r from-purple-500 to-purple-600"
                asChild
              >
                <Link to="/provider/patients">
                  <Users className="w-4 h-4 mr-2" />
                  Patient Records
                </Link>
              </Button>
              <Button
                className="w-full justify-start bg-gradient-to-r from-orange-500 to-orange-600"
                asChild
              >
                <Link to="/provider/analytics">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Today's Summary */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center text-health-text">
                <Clock className="w-5 h-5 mr-2" />
                Today's Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Completed</span>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-green-600">12</span>
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Pending</span>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-yellow-600">6</span>
                  <Clock className="w-4 h-4 text-yellow-500" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">No Shows</span>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-red-600">2</span>
                  <AlertCircle className="w-4 h-4 text-red-500" />
                </div>
              </div>
              <div className="pt-3 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Total Revenue
                  </span>
                  <span className="font-bold text-primary">M2,340</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Common Conditions Chart */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center text-health-text">
              <PieChart className="w-5 h-5 mr-2" />
              Most Common Conditions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {commonConditions.map((condition, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: condition.color }}
                  ></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-health-text">
                        {condition.name}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {condition.value}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="h-2 rounded-full transition-all duration-500"
                        style={{
                          width: `${condition.value}%`,
                          backgroundColor: condition.color,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Services Distribution */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center text-health-text">
              <BarChart3 className="w-5 h-5 mr-2" />
              Services Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {serviceStats.map((service, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: service.color }}
                  ></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-health-text">
                        {service.name}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {service.value}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="h-2 rounded-full transition-all duration-500"
                        style={{
                          width: `${service.value}%`,
                          backgroundColor: service.color,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Visits Chart Placeholder */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center text-health-text">
            <TrendingUp className="w-5 h-5 mr-2" />
            Weekly Patient Visits
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg flex items-center justify-center">
            <div className="text-center space-y-2">
              <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">
                Interactive chart visualization
              </p>
              <p className="text-sm text-muted-foreground">
                Real-time data from Firestore
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
