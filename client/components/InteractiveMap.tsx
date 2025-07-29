import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Navigation,
  Star,
  Phone,
  Clock,
  Zap,
  Building,
  Heart,
  Stethoscope,
  Pill,
} from "lucide-react";

interface Provider {
  id: number;
  name: string;
  type: string;
  distance: string;
  rating: number;
  reviews: number;
  services: string[];
  openHours: string;
  phone: string;
  address: string;
  status: string;
  icon: any;
  coordinates: { x: number; y: number };
}

interface InteractiveMapProps {
  providers: Provider[];
  onProviderSelect?: (provider: Provider) => void;
}

export function InteractiveMap({
  providers,
  onProviderSelect,
}: InteractiveMapProps) {
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(
    null,
  );
  const [userLocation, setUserLocation] = useState({ x: 50, y: 60 });
  const [mapView, setMapView] = useState<"street" | "satellite">("street");
  const [showDirections, setShowDirections] = useState(false);
  const [pulse, setPulse] = useState(true);

  // Simulate user location updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(!pulse);
    }, 2000);
    return () => clearInterval(interval);
  }, [pulse]);

  const handleProviderClick = (provider: Provider) => {
    setSelectedProvider(provider);
    onProviderSelect?.(provider);
  };

  const getProviderIcon = (type: string) => {
    switch (type) {
      case "Hospital":
        return Building;
      case "Clinic":
      case "Private Clinic":
        return Heart;
      case "Pharmacy":
        return Pill;
      default:
        return Stethoscope;
    }
  };

  const getProviderColor = (type: string) => {
    switch (type) {
      case "Hospital":
        return "text-blue-600";
      case "Clinic":
      case "Private Clinic":
        return "text-green-600";
      case "Pharmacy":
        return "text-purple-600";
      default:
        return "text-orange-600";
    }
  };

  return (
    <Card className="h-full shadow-lg border-0">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-health-text">
            <MapPin className="w-5 h-5 mr-2" />
            Interactive Map
          </CardTitle>
          <div className="flex space-x-2">
            <Button
              variant={mapView === "street" ? "default" : "outline"}
              size="sm"
              onClick={() => setMapView("street")}
            >
              Street
            </Button>
            <Button
              variant={mapView === "satellite" ? "default" : "outline"}
              size="sm"
              onClick={() => setMapView("satellite")}
            >
              Satellite
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative h-96 overflow-hidden">
          {/* Map Background */}
          <div
            className={`absolute inset-0 transition-all duration-500 ${
              mapView === "street"
                ? "bg-gradient-to-br from-green-100 via-blue-50 to-gray-100"
                : "bg-gradient-to-br from-gray-300 via-green-200 to-blue-200"
            }`}
          >
            {/* Simulated Map Roads */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
            >
              <defs>
                <pattern
                  id="grid"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 10 0 L 0 0 0 10"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />

              {/* Roads */}
              <path
                d="M 0 30 L 100 30"
                stroke="#6b7280"
                strokeWidth="1"
                opacity="0.7"
              />
              <path
                d="M 0 60 L 100 60"
                stroke="#6b7280"
                strokeWidth="1"
                opacity="0.7"
              />
              <path
                d="M 25 0 L 25 100"
                stroke="#6b7280"
                strokeWidth="1"
                opacity="0.7"
              />
              <path
                d="M 75 0 L 75 100"
                stroke="#6b7280"
                strokeWidth="1"
                opacity="0.7"
              />

              {/* Main Road */}
              <path
                d="M 0 50 L 100 50"
                stroke="#4b5563"
                strokeWidth="2"
                opacity="0.8"
              />
              <path
                d="M 50 0 L 50 100"
                stroke="#4b5563"
                strokeWidth="2"
                opacity="0.8"
              />
            </svg>

            {/* User Location */}
            <div
              className={`absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ${pulse ? "scale-125" : "scale-100"}`}
              style={{ left: `${userLocation.x}%`, top: `${userLocation.y}%` }}
            >
              <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75"></div>
            </div>

            {/* Provider Markers */}
            {providers.map((provider, index) => {
              const Icon = getProviderIcon(provider.type);
              const isSelected = selectedProvider?.id === provider.id;

              return (
                <div
                  key={provider.id}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${
                    isSelected ? "scale-125 z-20" : "hover:scale-110 z-10"
                  }`}
                  style={{
                    left: `${20 + ((index * 15) % 60)}%`,
                    top: `${20 + ((index * 12) % 60)}%`,
                  }}
                  onClick={() => handleProviderClick(provider)}
                >
                  <div
                    className={`w-8 h-8 rounded-full shadow-lg flex items-center justify-center border-2 border-white ${
                      isSelected
                        ? "bg-primary text-white"
                        : "bg-white text-primary hover:bg-primary hover:text-white"
                    } transition-colors`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Provider Info Popup */}
                  {isSelected && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-white rounded-lg shadow-xl border p-3 animate-fade-in">
                      <div className="text-sm">
                        <div className="font-semibold text-health-text mb-1">
                          {provider.name}
                        </div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="secondary" className="text-xs">
                            {provider.type}
                          </Badge>
                          <div className="flex items-center text-xs">
                            <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
                            {provider.rating}
                          </div>
                        </div>
                        <div className="flex items-center text-xs text-muted-foreground mb-2">
                          <Navigation className="w-3 h-3 mr-1" />
                          {provider.distance}
                        </div>
                        <div className="flex space-x-1">
                          <Button
                            size="sm"
                            className="text-xs h-6 bg-gradient-to-r from-primary to-secondary"
                            onClick={(e) => {
                              e.stopPropagation();
                              // Handle booking
                            }}
                          >
                            Book
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-xs h-6"
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowDirections(!showDirections);
                            }}
                          >
                            Route
                          </Button>
                        </div>
                      </div>
                      {/* Arrow */}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-white"></div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Directions Path */}
            {showDirections && selectedProvider && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path
                  d={`M ${userLocation.x} ${userLocation.y} Q ${(userLocation.x + 30) / 1} ${(userLocation.y + 20) / 1} ${20 + ((providers.findIndex((p) => p.id === selectedProvider.id) * 15) % 60)} ${20 + ((providers.findIndex((p) => p.id === selectedProvider.id) * 12) % 60)}`}
                  stroke="#3b82f6"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray="5,5"
                  className="animate-pulse"
                />
              </svg>
            )}
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/90 backdrop-blur-sm"
              onClick={() => {
                // Simulate location refresh
                setUserLocation({
                  x: 45 + Math.random() * 10,
                  y: 55 + Math.random() * 10,
                });
              }}
            >
              <Navigation className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-white/90 backdrop-blur-sm"
              onClick={() => setSelectedProvider(null)}
            >
              <Zap className="w-4 h-4" />
            </Button>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-xs">
            <div className="font-semibold mb-2">Legend</div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span>Your Location</span>
              </div>
              <div className="flex items-center space-x-2">
                <Building className="w-3 h-3 text-blue-600" />
                <span>Hospitals</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-3 h-3 text-green-600" />
                <span>Clinics</span>
              </div>
              <div className="flex items-center space-x-2">
                <Pill className="w-3 h-3 text-purple-600" />
                <span>Pharmacies</span>
              </div>
            </div>
          </div>
        </div>

        {/* Map Footer */}
        <div className="p-4 border-t bg-gradient-to-r from-primary/5 to-secondary/5">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>Real-time location tracking</span>
            </div>
            <Badge className="bg-primary/10 text-primary border-primary/20">
              {providers.length} providers nearby
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
