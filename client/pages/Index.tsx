import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useRealTime } from "@/contexts/RealTimeContext";
import { RealTimeStatus } from "@/components/RealTimeStatus";
import { RealTimeNotifications } from "@/components/RealTimeNotifications";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Calendar,
  MessageCircle,
  Video,
  Heart,
  Activity,
  Clock,
  Bell,
  AlertTriangle,
  Plus,
  Star,
  TrendingUp,
  Users,
  Zap,
  Shield,
  Phone,
  Navigation,
  Thermometer,
  Pill,
  FileText,
  Smartphone,
  Search,
  Filter,
} from "lucide-react";

interface UpcomingAppointment {
  id: string;
  providerName: string;
  service: string;
  date: string;
  time: string;
  type: "in-person" | "video";
  status: "confirmed" | "pending";
  countdownHours: number;
}

interface HealthTip {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: any;
  color: string;
}

interface QuickAction {
  title: string;
  description: string;
  icon: any;
  href: string;
  color: string;
  badge?: string;
}

export default function Index() {
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [healthScore, setHealthScore] = useState(85);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % healthTips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Mock data - in real app, this would come from API
  const upcomingAppointments: UpcomingAppointment[] = [
    {
      id: "APT-001",
      providerName: "Dr. Lerato Mohapi",
      service: "General Consultation",
      date: "2024-01-16",
      time: "10:30 AM",
      type: "video",
      status: "confirmed",
      countdownHours: 18,
    },
    {
      id: "APT-002",
      providerName: "Queen 'Mamohato Memorial Hospital",
      service: "Blood Test",
      date: "2024-01-18",
      time: "09:00 AM",
      type: "in-person",
      status: "confirmed",
      countdownHours: 66,
    },
  ];

  const healthTips: HealthTip[] = [
    {
      id: "1",
      title: "Stay Hydrated",
      description:
        "Drink at least 8 glasses of water daily to maintain optimal health",
      category: "Wellness",
      icon: Activity,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "2",
      title: "Regular Exercise",
      description:
        "30 minutes of moderate exercise daily can improve cardiovascular health",
      category: "Fitness",
      icon: Heart,
      color: "from-red-500 to-red-600",
    },
    {
      id: "3",
      title: "Healthy Sleep",
      description:
        "Get 7-9 hours of quality sleep for better mental and physical health",
      category: "Sleep",
      icon: Clock,
      color: "from-purple-500 to-purple-600",
    },
    {
      id: "4",
      title: "Balanced Nutrition",
      description:
        "Eat 5 servings of fruits and vegetables daily for essential nutrients",
      category: "Nutrition",
      icon: Pill,
      color: "from-green-500 to-green-600",
    },
  ];

  const quickActions: QuickAction[] = [
    {
      title: "Find Healthcare",
      description: "Locate nearby clinics and hospitals",
      icon: MapPin,
      href: "/app/find-healthcare",
      color: "from-blue-500 to-blue-600",
      badge: "200+ locations",
    },
    {
      title: "Book Appointment",
      description: "Schedule with healthcare providers",
      icon: Calendar,
      href: "/app/book",
      color: "from-green-500 to-green-600",
      badge: "Available today",
    },
    {
      title: "AI Health Assistant",
      description: "Get instant medical guidance",
      icon: MessageCircle,
      href: "/app/ai-chat",
      color: "from-purple-500 to-purple-600",
      badge: "24/7 online",
    },
    {
      title: "Video Consultation",
      description: "Connect with doctors remotely",
      icon: Video,
      href: "/app/video-call",
      color: "from-orange-500 to-orange-600",
      badge: "HD quality",
    },
    {
      title: "Emergency Help",
      description: "Quick access to emergency services",
      icon: AlertTriangle,
      href: "/app/emergency",
      color: "from-red-500 to-red-600",
      badge: "Instant",
    },
    {
      title: "My Appointments",
      description: "Manage your healthcare visits",
      icon: FileText,
      href: "/app/my-appointments",
      color: "from-indigo-500 to-indigo-600",
      badge: `${upcomingAppointments.length} upcoming`,
    },
  ];

  const healthStats = [
    {
      label: "Health Score",
      value: `${healthScore}%`,
      icon: Heart,
      color: "text-green-600",
    },
    {
      label: "Last Checkup",
      value: "3 weeks ago",
      icon: Thermometer,
      color: "text-blue-600",
    },
    {
      label: "Active Prescriptions",
      value: "2",
      icon: Pill,
      color: "text-purple-600",
    },
    {
      label: "Upcoming Visits",
      value: upcomingAppointments.length.toString(),
      icon: Calendar,
      color: "text-orange-600",
    },
  ];

  const nearbyFacilities = [
    {
      name: "Ha Abia Health Centre",
      distance: "1.2 km",
      waitTime: "15 min",
      rating: 4.3,
      status: "Open",
    },
    {
      name: "Pioneer Pharmacy",
      distance: "0.8 km",
      waitTime: "5 min",
      rating: 4.7,
      status: "Open",
    },
    {
      name: "Dr. Mpho Molefe Clinic",
      distance: "2.1 km",
      waitTime: "25 min",
      rating: 4.9,
      status: "Open",
    },
  ];

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const getCountdownText = (hours: number) => {
    if (hours < 24) {
      return `in ${hours} hours`;
    }
    const days = Math.floor(hours / 24);
    return `in ${days} day${days > 1 ? "s" : ""}`;
  };

  const breadcrumbs = [
    { label: "Dashboard", active: true }
  ];

  return (
    <DashboardLayout breadcrumbs={breadcrumbs} showApiStatus={true}>
      <div className="p-6 space-y-8">
        {/* Real-time components */}
        <RealTimeStatus />
        <RealTimeNotifications />

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {getGreeting()}, {user?.name?.split(" ")[0]}!
            </h1>
            <p className="text-muted-foreground mt-1">
              Your health journey continues today •{" "}
              {currentTime.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-2 bg-green-50 rounded-full border border-green-200">
              <Activity className="w-4 h-4 text-green-500 animate-pulse" />
              <span className="text-sm text-green-700 font-medium">
                Healthy & Active
              </span>
            </div>
            <Button
              className="bg-gradient-to-r from-red-500 to-red-600 text-white"
              asChild
            >
              <Link to="/app/emergency">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Emergency
              </Link>
            </Button>
          </div>
        </div>

        {/* Health Overview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {healthStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center`}
                  >
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              Quick Actions
            </h2>
            <Badge className="bg-primary/10 text-primary">
              <Zap className="w-3 h-3 mr-1" />
              Smart Healthcare
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card
                  key={index}
                  className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer group"
                >
                  <Link to={action.href}>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold text-foreground">
                              {action.title}
                            </h3>
                            {action.badge && (
                              <Badge variant="secondary" className="text-xs">
                                {action.badge}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {action.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Appointments */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Upcoming Appointments
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/app/my-appointments">View All</Link>
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingAppointments.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingAppointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex items-center space-x-4 p-4 border border-gray-100 rounded-lg hover:shadow-md transition-all"
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            appointment.type === "video"
                              ? "bg-purple-100 text-purple-600"
                              : "bg-blue-100 text-blue-600"
                          }`}
                        >
                          {appointment.type === "video" ? (
                            <Video className="w-5 h-5" />
                          ) : (
                            <Users className="w-5 h-5" />
                          )}
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium text-foreground">
                              {appointment.providerName}
                            </h4>
                            <Badge
                              className={
                                appointment.status === "confirmed"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }
                            >
                              {appointment.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {appointment.service}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(appointment.date).toLocaleDateString()} at{" "}
                            {appointment.time}
                          </p>
                        </div>

                        <div className="text-right">
                          <div className="text-sm font-medium text-primary">
                            {getCountdownText(appointment.countdownHours)}
                          </div>
                          <div className="flex space-x-2 mt-2">
                            {appointment.type === "video" && (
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
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      No upcoming appointments
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Book your next healthcare visit
                    </p>
                    <Button
                      className="bg-gradient-to-r from-primary to-secondary"
                      asChild
                    >
                      <Link to="/app/book">
                        <Plus className="w-4 h-4 mr-2" />
                        Book Appointment
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Nearby Facilities */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    Nearby Healthcare
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/app/find-healthcare">
                      <Search className="w-4 h-4 mr-2" />
                      Find More
                    </Link>
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {nearbyFacilities.map((facility, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:shadow-md transition-all"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-foreground">
                            {facility.name}
                          </h4>
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            {facility.status}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Navigation className="w-3 h-3 mr-1" />
                            {facility.distance}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {facility.waitTime}
                          </div>
                          <div className="flex items-center">
                            <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
                            {facility.rating}
                          </div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <MapPin className="w-4 h-4 mr-1" />
                        Visit
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Health Tip of the Day */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardHeader>
                <CardTitle className="flex items-center text-foreground">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Daily Health Tip
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${healthTips[currentTipIndex].color} rounded-xl flex items-center justify-center mb-3`}
                  >
                    {(() => {
                      const Icon = healthTips[currentTipIndex].icon;
                      return <Icon className="w-6 h-6 text-white" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {healthTips[currentTipIndex].title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {healthTips[currentTipIndex].description}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {healthTips[currentTipIndex].category}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Health Score */}
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-foreground">
                  <Activity className="w-5 h-5 mr-2" />
                  Health Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="w-24 h-24 rounded-full border-8 border-gray-200"></div>
                    <div
                      className="absolute top-0 left-0 w-24 h-24 rounded-full border-8 border-green-500 border-t-transparent transform -rotate-90 transition-all duration-1000"
                      style={{
                        background: `conic-gradient(#10b981 ${healthScore * 3.6}deg, transparent 0deg)`,
                        borderRadius: "50%",
                        mask: "radial-gradient(circle at center, transparent 30px, black 30px)",
                      }}
                    ></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-green-600">
                        {healthScore}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Great job! Your health habits are paying off.
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick AI Assistant */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500/10 to-purple-600/10">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  AI Health Assistant
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get instant answers to health questions 24/7
                </p>
                <Button
                  className="w-full bg-gradient-to-r from-purple-500 to-purple-600"
                  asChild
                >
                  <Link to="/app/ai-chat">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Ask AI Doctor
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
