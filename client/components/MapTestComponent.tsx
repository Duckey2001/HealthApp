import { useState } from "react";
import { OpenStreetMap } from "./OpenStreetMap";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Heart, MapPin, Star } from "lucide-react";

// Test providers data for Maseru, Lesotho
const testProviders = [
  {
    id: 1,
    name: "Queen 'Mamohato Memorial Hospital",
    type: "Hospital",
    distance: "2.3 km",
    rating: 4.8,
    reviews: 156,
    services: [
      "Emergency Care",
      "Surgery",
      "Pediatrics",
      "Cardiology",
      "ICU",
      "Laboratory",
    ],
    openHours: "24/7",
    phone: "+266 2232 3000",
    address: "Maseru, Lesotho",
    status: "Open" as const,
    icon: Heart,
    coordinates: { x: 45, y: 35 },
    waitTime: "15 mins",
    specialties: ["Trauma", "Heart Surgery"],
    verified: true,
    isEmergency: true,
    is24x7: true,
    covidTesting: true,
    travelTimes: { walking: "28 min", cycling: "12 min", driving: "8 min" },
    priceRange: "$$$" as const,
    lastUpdated: "2 min ago",
    lat: -29.616,
    lng: 28.257,
  },
  {
    id: 2,
    name: "Maluti Adventist Hospital",
    type: "Hospital",
    distance: "4.1 km",
    rating: 4.6,
    reviews: 89,
    services: [
      "General Medicine",
      "Maternity",
      "X-Ray",
      "Laboratory",
      "Physiotherapy",
    ],
    openHours: "24/7",
    phone: "+266 2235 0000",
    address: "Mapoteng, Berea",
    status: "Open" as const,
    icon: Heart,
    coordinates: { x: 65, y: 25 },
    waitTime: "25 mins",
    specialties: ["Maternity", "General Medicine"],
    verified: true,
    isEmergency: true,
    is24x7: true,
    covidTesting: false,
    travelTimes: { walking: "45 min", cycling: "18 min", driving: "12 min" },
    priceRange: "$$" as const,
    lastUpdated: "5 min ago",
    lat: -29.636,
    lng: 28.267,
  },
  {
    id: 3,
    name: "Pioneer Pharmacy",
    type: "Pharmacy",
    distance: "0.9 km",
    rating: 4.7,
    reviews: 78,
    services: [
      "Prescription Drugs",
      "OTC Medicine",
      "Health Consultation",
      "Delivery",
    ],
    openHours: "8:00 AM - 8:00 PM",
    phone: "+266 2233 1234",
    address: "Pioneer Mall, Maseru",
    status: "Open" as const,
    icon: Heart,
    coordinates: { x: 55, y: 45 },
    waitTime: "5 mins",
    specialties: ["Pharmacy", "Home Delivery"],
    verified: true,
    isEmergency: false,
    is24x7: false,
    covidTesting: false,
    travelTimes: { walking: "11 min", cycling: "4 min", driving: "3 min" },
    priceRange: "$" as const,
    lastUpdated: "30 sec ago",
    lat: -29.606,
    lng: 28.237,
  },
  {
    id: 4,
    name: "Ha Abia Health Centre",
    type: "Clinic",
    distance: "1.8 km",
    rating: 4.3,
    reviews: 45,
    services: [
      "Family Medicine",
      "Vaccinations",
      "Basic Surgery",
      "Consultation",
    ],
    openHours: "8:00 AM - 5:00 PM",
    phone: "+266 2234 5678",
    address: "Ha Abia, Maseru",
    status: "Busy" as const,
    icon: Heart,
    coordinates: { x: 35, y: 55 },
    waitTime: "45 mins",
    specialties: ["Family Care"],
    verified: true,
    isEmergency: false,
    is24x7: false,
    covidTesting: true,
    travelTimes: { walking: "22 min", cycling: "8 min", driving: "6 min" },
    priceRange: "$" as const,
    lastUpdated: "1 min ago",
    lat: -29.596,
    lng: 28.217,
  },
];

export function MapTestComponent() {
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [testResults, setTestResults] = useState<string[]>([]);

  const addTestResult = (result: string) => {
    setTestResults((prev) => [
      ...prev,
      `${new Date().toLocaleTimeString()}: ${result}`,
    ]);
  };

  const testMapFunctionality = () => {
    setTestResults([]);
    addTestResult("🗺️ Starting map functionality tests...");

    // Test global functions
    if (typeof (window as any).bookHealthcareProvider === "function") {
      addTestResult("✅ Global booking function is available");
    } else {
      addTestResult("❌ Global booking function missing");
    }

    if (typeof (window as any).getDirectionsTo === "function") {
      addTestResult("✅ Global directions function is available");
    } else {
      addTestResult("❌ Global directions function missing");
    }

    if (typeof (window as any).callProvider === "function") {
      addTestResult("✅ Global call function is available");
    } else {
      addTestResult("❌ Global call function missing");
    }

    // Test Leaflet loading
    if ((window as any).L) {
      addTestResult("✅ Leaflet.js library loaded successfully");

      if ((window as any).L.Routing) {
        addTestResult("✅ Leaflet Routing Machine loaded");
      } else {
        addTestResult("❌ Leaflet Routing Machine not loaded");
      }
    } else {
      addTestResult("❌ Leaflet.js library not loaded");
    }

    addTestResult("🎯 Test complete! Check map for interactive features.");
  };

  const testBooking = () => {
    if ((window as any).bookHealthcareProvider) {
      (window as any).bookHealthcareProvider(1);
      addTestResult(
        "🏥 Triggered booking for Queen 'Mamohato Memorial Hospital",
      );
    }
  };

  const testDirections = () => {
    if ((window as any).getDirectionsTo) {
      (window as any).getDirectionsTo(-29.616, 28.257);
      addTestResult(
        "🧭 Triggered directions to Queen 'Mamohato Memorial Hospital",
      );
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="w-5 h-5 mr-2" />
            Leaflet.js OpenStreetMap Test - Maseru, Lesotho
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Button onClick={testMapFunctionality} variant="outline">
              🧪 Test All Functions
            </Button>
            <Button onClick={testBooking} variant="outline">
              🏥 Test Booking
            </Button>
            <Button onClick={testDirections} variant="outline">
              🧭 Test Directions
            </Button>
            <Button onClick={() => setTestResults([])} variant="outline">
              🗑️ Clear Results
            </Button>
          </div>

          {testResults.length > 0 && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-sm">Test Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {testResults.map((result, index) => (
                    <div
                      key={index}
                      className="text-xs font-mono bg-gray-50 p-2 rounded"
                    >
                      {result}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <OpenStreetMap
            providers={testProviders}
            onProviderSelect={setSelectedProvider}
            center={{ lat: -29.626, lng: 28.247 }}
            zoom={13}
            height="400px"
          />

          {selectedProvider && (
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-sm flex items-center">
                  <Star className="w-4 h-4 mr-2" />
                  Selected Provider
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{selectedProvider.name}</h3>
                    <p className="text-sm text-gray-600">
                      {selectedProvider.type}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant={
                        selectedProvider.status === "Open"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {selectedProvider.status}
                    </Badge>
                    <p className="text-sm text-gray-600 mt-1">
                      Rating: {selectedProvider.rating} ⭐
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
