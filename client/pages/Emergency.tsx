import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { PageHeader } from "@/components/PageHeader";
import { BackButton } from "@/components/BackButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  Phone,
  MapPin,
  Navigation,
  Clock,
  Heart,
  Users,
  Ambulance,
  Building,
  Star,
  Activity,
  Shield,
  Zap,
  MessageSquare,
  Video,
  Info,
  ChevronRight,
} from "lucide-react";

interface EmergencyContact {
  id: string;
  name: string;
  type: "hospital" | "ambulance" | "police" | "fire";
  phone: string;
  address: string;
  distance: string;
  availability: "24/7" | "limited";
  rating?: number;
  waitTime?: string;
  specialties?: string[];
}

interface EmergencyTip {
  title: string;
  description: string;
  icon: any;
  color: string;
}

export default function Emergency() {
  const { user } = useAuth();
  const [userLocation, setUserLocation] = useState("Maseru, Lesotho");
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const [nearestHospital, setNearestHospital] = useState<EmergencyContact | null>(null);

  // Mock emergency contacts
  const emergencyContacts: EmergencyContact[] = [
    {
      id: "EMG-001",
      name: "Queen 'Mamohato Memorial Hospital",
      type: "hospital",
      phone: "+266 2232 3000",
      address: "Maseru, Lesotho",
      distance: "2.3 km",
      availability: "24/7",
      rating: 4.8,
      waitTime: "15 min",
      specialties: ["Emergency Care", "Trauma", "Surgery", "ICU"],
    },
    {
      id: "EMG-002",
      name: "Lesotho Ambulance Service",
      type: "ambulance",
      phone: "112",
      address: "National Emergency Service",
      distance: "N/A",
      availability: "24/7",
    },
    {
      id: "EMG-003",
      name: "Maluti Adventist Hospital",
      type: "hospital",
      phone: "+266 2235 0000",
      address: "Mapoteng, Berea",
      distance: "4.1 km",
      availability: "24/7",
      rating: 4.6,
      waitTime: "25 min",
      specialties: ["Emergency Care", "Maternity", "General Medicine"],
    },
    {
      id: "EMG-004",
      name: "Lesotho Police Emergency",
      type: "police",
      phone: "123",
      address: "National Emergency Service",
      distance: "N/A",
      availability: "24/7",
    },
    {
      id: "EMG-005",
      name: "Fire Emergency Services",
      type: "fire",
      phone: "122",
      address: "National Emergency Service",
      distance: "N/A",
      availability: "24/7",
    },
  ];

  const emergencyTips: EmergencyTip[] = [
    {
      title: "Stay Calm",
      description: "Take deep breaths and assess the situation calmly",
      icon: Heart,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Call for Help",
      description: "Dial emergency numbers immediately for life-threatening situations",
      icon: Phone,
      color: "from-red-500 to-red-600",
    },
    {
      title: "Provide Location",
      description: "Share your exact location with emergency responders",
      icon: MapPin,
      color: "from-green-500 to-green-600",
    },
    {
      title: "Follow Instructions",
      description: "Listen carefully to emergency operator instructions",
      icon: Users,
      color: "from-purple-500 to-purple-600",
    },
  ];

  useEffect(() => {
    // Set the nearest hospital on component mount
    const nearest = emergencyContacts.find(contact => contact.type === "hospital" && contact.distance === "2.3 km");
    if (nearest) {
      setNearestHospital(nearest);
    }
  }, []);

  const getContactIcon = (type: string) => {
    switch (type) {
      case "hospital":
        return Building;
      case "ambulance":
        return Ambulance;
      case "police":
        return Shield;
      case "fire":
        return AlertTriangle;
      default:
        return Phone;
    }
  };

  const getContactColor = (type: string) => {
    switch (type) {
      case "hospital":
        return "from-blue-500 to-blue-600";
      case "ambulance":
        return "from-red-500 to-red-600";
      case "police":
        return "from-indigo-500 to-indigo-600";
      case "fire":
        return "from-orange-500 to-orange-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const handleEmergencyCall = (phone: string, name: string) => {
    if (confirm(`Call ${name} at ${phone}?`)) {
      window.location.href = `tel:${phone}`;
    }
  };

  const handleGetDirections = (address: string) => {
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
    window.open(googleMapsUrl, "_blank");
  };

  const requestLocation = () => {
    setIsLocationLoading(true);
    
    // Simulate location request with different possible locations
    const locations = [
      "Ha Abia, Maseru, Lesotho",
      "Thetsane, Maseru, Lesotho",
      "Mazenod, Maseru, Lesotho",
      "Berea, Lesotho"
    ];
    
    setTimeout(() => {
      const randomLocation = locations[Math.floor(Math.random() * locations.length)];
      setUserLocation(randomLocation);
      
      // Update nearest hospital based on new location
      const newNearest = emergencyContacts.find(contact => 
        contact.type === "hospital" && 
        (randomLocation.includes("Maseru") ? 
          contact.distance === "2.3 km" : 
          contact.distance === "4.1 km"
      );
      
      if (newNearest) {
        setNearestHospital(newNearest);
      }
      
      setIsLocationLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      {/* Emergency Page Header */}
      <PageHeader
        title="Emergency Services"
        subtitle="Quick access to emergency contacts and assistance"
        showBackButton={true}
        backTo="/app"
        backLabel="Dashboard"
        breadcrumbs={[
          { label: "Dashboard", href: "/app" },
          { label: "Emergency", active: true }
        ]}
        actions={
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              className="text-red-600 border-red-200 hover:bg-red-50"
              onClick={() => handleEmergencyCall("112", "Emergency Services")}
            >
              <Phone className="w-4 h-4 mr-2" />
              Call 112
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={requestLocation}
              disabled={isLocationLoading}
            >
              <MapPin className="w-4 h-4 mr-2" />
              {isLocationLoading ? "Locating..." : "My Location"}
            </Button>
          </div>
        }
        variant="solid"
        className="border-b border-red-100"
      />

      <div className="container mx-auto px-4 py-8">
        {/* Emergency Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center animate-pulse">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-red-600">
                Emergency Mode
              </h1>
              <p className="text-red-500 font-medium">
                Quick access to emergency services
              </p>
            </div>
          </div>

          <div className="bg-red-100 border border-red-300 rounded-lg p-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 text-red-800">
              <AlertTriangle className="w-5 h-5" />
              <span className="font-semibold">
                For life-threatening emergencies, call 112 immediately
              </span>
            </div>
          </div>
        </div>

        {/* User Location */}
        <Card className="mb-8 border-0 shadow-lg bg-white/90 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Your current location
                  </p>
                  <p className="font-semibold text-health-text">
                    {userLocation}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={requestLocation}
                disabled={isLocationLoading}
              >
                {isLocationLoading ? (
                  <Activity className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Navigation className="w-4 h-4 mr-2" />
                )}
                Update Location
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Emergency Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-xl bg-gradient-to-br from-red-500 to-red-600 text-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Ambulance className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Call Ambulance</h3>
              <p className="text-red-100 mb-4">Emergency medical response</p>
              <Button
                className="w-full bg-white text-red-600 hover:bg-red-50"
                onClick={() => handleEmergencyCall("112", "Emergency Ambulance")}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call 112
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Nearest Hospital</h3>
              <p className="text-blue-100 mb-4">
                {nearestHospital?.name || "Loading..."}
              </p>
              <Button
                className="w-full bg-white text-blue-600 hover:bg-blue-50"
                onClick={() => 
                  nearestHospital && 
                  handleEmergencyCall(nearestHospital.phone, nearestHospital.name)
                }
                disabled={!nearestHospital}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Hospital
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">AI Emergency Help</h3>
              <p className="text-purple-100 mb-4">Get immediate guidance</p>
              <Button
                className="w-full bg-white text-purple-600 hover:bg-purple-50"
                onClick={() => window.location.href = "/app/chat"}
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Chat Now
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Emergency Contacts */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-health-text">
                  <Phone className="w-5 h-5 mr-2" />
                  Emergency Contacts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emergencyContacts.map((contact) => {
                    const Icon = getContactIcon(contact.type);
                    const colorGradient = getContactColor(contact.type);

                    return (
                      <Card
                        key={contact.id}
                        className="border border-gray-200 hover:shadow-md transition-all"
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-4">
                            <div
                              className={`w-12 h-12 bg-gradient-to-br ${colorGradient} rounded-xl flex items-center justify-center`}
                            >
                              <Icon className="w-6 h-6 text-white" />
                            </div>

                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <h4 className="font-semibold text-health-text">
                                  {contact.name}
                                </h4>
                                <Badge className="bg-green-100 text-green-700 text-xs">
                                  {contact.availability}
                                </Badge>
                              </div>

                              <div className="text-sm text-muted-foreground space-y-1">
                                <div className="flex items-center">
                                  <Phone className="w-3 h-3 mr-1" />
                                  {contact.phone}
                                </div>
                                <div className="flex items-center">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  {contact.address}
                                  {contact.distance !== "N/A" && (
                                    <span className="ml-2 text-primary font-medium">
                                      ({contact.distance})
                                    </span>
                                  )}
                                </div>
                                {contact.rating && (
                                  <div className="flex items-center">
                                    <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
                                    {contact.rating} • Wait: {contact.waitTime}
                                  </div>
                                )}
                              </div>

                              {contact.specialties && (
                                <div className="mt-2">
                                  <div className="flex flex-wrap gap-1">
                                    {contact.specialties
                                      .slice(0, 2)
                                      .map((specialty, index) => (
                                        <Badge
                                          key={index}
                                          variant="outline"
                                          className="text-xs"
                                        >
                                          {specialty}
                                        </Badge>
                                      ))}
                                    {contact.specialties.length > 2 && (
                                      <Badge
                                        variant="outline"
                                        className="text-xs"
                                      >
                                        +{contact.specialties.length - 2} more
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="flex flex-col space-y-2">
                              <Button
                                size="sm"
                                className={`bg-gradient-to-r ${colorGradient}`}
                                onClick={() =>
                                  handleEmergencyCall(
                                    contact.phone,
                                    contact.name,
                                  )
                                }
                              >
                                <Phone className="w-4 h-4 mr-1" />
                                Call
                              </Button>

                              {contact.distance !== "N/A" && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    handleGetDirections(contact.address)
                                  }
                                >
                                  <Navigation className="w-4 h-4 mr-1" />
                                  Directions
                                </Button>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Emergency Tips & Resources */}
          <div className="space-y-6">
            {/* Emergency Tips */}
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-health-text">
                  <Info className="w-5 h-5 mr-2" />
                  Emergency Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emergencyTips.map((tip, index) => {
                    const Icon = tip.icon;
                    return (
                      <div key={index} className="flex items-start space-x-3">
                        <div
                          className={`w-8 h-8 bg-gradient-to-br ${tip.color} rounded-lg flex items-center justify-center flex-shrink-0`}
                        >
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-health-text">
                            {tip.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {tip.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Medical Information */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-800">
                  <Heart className="w-5 h-5 mr-2" />
                  Medical Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium text-blue-800">Patient:</span>
                    <span className="ml-2 text-blue-700">{user?.name || "Guest User"}</span>
                  </div>
                  <div>
                    <span className="font-medium text-blue-800">Phone:</span>
                    <span className="ml-2 text-blue-700">
                      {user?.phone || "Not provided"}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-blue-800">
                      Blood Type:
                    </span>
                    <span className="ml-2 text-blue-700">O+ (Mock)</span>
                  </div>
                  <div>
                    <span className="font-medium text-blue-800">
                      Allergies:
                    </span>
                    <span className="ml-2 text-blue-700">None known</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-4 border-blue-300 text-blue-700 hover:bg-blue-50"
                  onClick={() => window.location.href = "/app/profile"}
                >
                  <ChevronRight className="w-4 h-4 mr-2" />
                  Update Medical Info
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-health-text">
                  <Zap className="w-5 h-5 mr-2" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => (window.location.href = "/app/chat")}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Emergency AI Chat
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => (window.location.href = "/app/video")}
                >
                  <Video className="w-4 h-4 mr-2" />
                  Video Consultation
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => (window.location.href = "/app/find")}
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Find Nearest Clinic
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Emergency Disclaimer */}
        <Card className="mt-8 border-2 border-red-200 bg-red-50">
          <CardContent className="p-6 text-center">
            <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-3" />
            <h3 className="font-semibold text-red-800 mb-2">
              Important Notice
            </h3>
            <p className="text-red-700 text-sm leading-relaxed">
              This emergency feature is designed to help you quickly contact
              emergency services. For immediate life-threatening emergencies,
              always call 112 or your local emergency number directly.
              HealthConnect+ is not a substitute for professional emergency
              medical services.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
