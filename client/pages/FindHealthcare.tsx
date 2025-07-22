import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Search,
  Filter,
  Star,
  Clock,
  Phone,
  Calendar,
  Navigation,
  Heart,
  Stethoscope,
  Building,
  Pill
} from "lucide-react";

const mockProviders = [
  {
    id: 1,
    name: "Queen 'Mamohato Memorial Hospital",
    type: "Hospital",
    distance: "2.3 km",
    rating: 4.8,
    reviews: 156,
    services: ["Emergency Care", "Surgery", "Pediatrics", "Cardiology"],
    openHours: "24/7",
    phone: "+266 2232 3000",
    address: "Maseru, Lesotho",
    status: "Open",
    icon: Building
  },
  {
    id: 2,
    name: "Maluti Adventist Hospital",
    type: "Hospital", 
    distance: "4.1 km",
    rating: 4.6,
    reviews: 89,
    services: ["General Medicine", "Maternity", "X-Ray", "Laboratory"],
    openHours: "24/7",
    phone: "+266 2235 0000",
    address: "Mapoteng, Berea",
    status: "Open",
    icon: Building
  },
  {
    id: 3,
    name: "Ha Abia Health Centre",
    type: "Clinic",
    distance: "1.8 km",
    rating: 4.3,
    reviews: 45,
    services: ["Family Medicine", "Vaccinations", "Basic Surgery"],
    openHours: "8:00 AM - 5:00 PM",
    phone: "+266 2234 5678",
    address: "Ha Abia, Maseru",
    status: "Open",
    icon: Heart
  },
  {
    id: 4,
    name: "Pioneer Pharmacy",
    type: "Pharmacy",
    distance: "0.9 km", 
    rating: 4.7,
    reviews: 78,
    services: ["Prescription Drugs", "OTC Medicine", "Health Consultation"],
    openHours: "8:00 AM - 8:00 PM",
    phone: "+266 2233 1234",
    address: "Pioneer Mall, Maseru",
    status: "Open",
    icon: Pill
  },
  {
    id: 5,
    name: "Dr. Mpho Molefe Clinic",
    type: "Private Clinic",
    distance: "3.2 km",
    rating: 4.9,
    reviews: 124,
    services: ["General Practice", "Consultations", "Minor Procedures"],
    openHours: "9:00 AM - 6:00 PM",
    phone: "+266 2234 9876",
    address: "Old Europa, Maseru",
    status: "Open",
    icon: Stethoscope
  }
];

const districts = [
  "All Districts",
  "Maseru",
  "Berea", 
  "Leribe",
  "Mafeteng",
  "Mohale's Hoek",
  "Quthing",
  "Qacha's Nek",
  "Mokhotlong",
  "Thaba-Tseka",
  "Butha-Buthe"
];

const serviceTypes = [
  "All Services",
  "Emergency Care",
  "General Medicine",
  "Surgery", 
  "Pediatrics",
  "Maternity",
  "Pharmacy",
  "Laboratory",
  "X-Ray",
  "Cardiology",
  "Vaccinations"
];

export default function FindHealthcare() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("All Districts");
  const [selectedService, setSelectedService] = useState("All Services");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const filteredProviders = mockProviders.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         provider.services.some(service => 
                           service.toLowerCase().includes(searchQuery.toLowerCase())
                         );
    const matchesDistrict = selectedDistrict === "All Districts" || 
                           provider.address.includes(selectedDistrict);
    const matchesService = selectedService === "All Services" ||
                          provider.services.includes(selectedService);
    
    return matchesSearch && matchesDistrict && matchesService;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-health-text mb-4">
            Find Healthcare Near You
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover quality healthcare providers across Lesotho with real-time locations, 
            services, and availability.
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8 shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              {/* Search Input */}
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by provider name, service, or condition..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>

              {/* District Filter */}
              <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                <SelectTrigger className="w-full lg:w-48 h-12">
                  <SelectValue placeholder="Select District" />
                </SelectTrigger>
                <SelectContent>
                  {districts.map((district) => (
                    <SelectItem key={district} value={district}>
                      {district}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Service Filter */}
              <Select value={selectedService} onValueChange={setSelectedService}>
                <SelectTrigger className="w-full lg:w-48 h-12">
                  <SelectValue placeholder="Select Service" />
                </SelectTrigger>
                <SelectContent>
                  {serviceTypes.map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* View Mode Toggle */}
              <div className="flex bg-muted rounded-lg p-1">
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="px-4"
                >
                  List
                </Button>
                <Button
                  variant={viewMode === "map" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("map")}
                  className="px-4"
                >
                  Map
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Results List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-health-text font-medium">
                Found {filteredProviders.length} providers
              </p>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>

            {filteredProviders.map((provider) => {
              const Icon = provider.icon;
              return (
                <Card key={provider.id} className="hover:shadow-lg transition-all border-0 bg-white/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-4">
                      {/* Provider Info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-health-text">
                                {provider.name}
                              </h3>
                              <div className="flex items-center space-x-2">
                                <Badge variant="secondary" className="text-xs">
                                  {provider.type}
                                </Badge>
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs ${provider.status === 'Open' ? 'border-green-500 text-green-700' : 'border-red-500 text-red-700'}`}
                                >
                                  {provider.status}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center text-primary font-semibold">
                              <Navigation className="w-4 h-4 mr-1" />
                              {provider.distance}
                            </div>
                            <div className="flex items-center text-sm text-muted-foreground mt-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                              {provider.rating} ({provider.reviews})
                            </div>
                          </div>
                        </div>

                        {/* Address and Contact */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {provider.address}
                          </div>
                          <Separator orientation="vertical" className="hidden sm:block h-4" />
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {provider.openHours}
                          </div>
                          <Separator orientation="vertical" className="hidden sm:block h-4" />
                          <div className="flex items-center">
                            <Phone className="w-4 h-4 mr-1" />
                            {provider.phone}
                          </div>
                        </div>

                        {/* Services */}
                        <div className="mb-4">
                          <p className="text-sm font-medium text-health-text mb-2">Services:</p>
                          <div className="flex flex-wrap gap-1">
                            {provider.services.map((service, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-2">
                          <Button className="flex-1 bg-gradient-to-r from-primary to-secondary">
                            <Calendar className="w-4 h-4 mr-2" />
                            Book Appointment
                          </Button>
                          <Button variant="outline" className="flex-1">
                            <Phone className="w-4 h-4 mr-2" />
                            Call Now
                          </Button>
                          <Button variant="outline">
                            <Navigation className="w-4 h-4 mr-2" />
                            Directions
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Map Section */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center text-health-text">
                  <MapPin className="w-5 h-5 mr-2" />
                  Map View
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto">
                      <MapPin className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-health-text mb-2">
                        Interactive Map Coming Soon
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Google Maps integration will show real-time locations of all healthcare providers.
                      </p>
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        🚧 Under Development
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
