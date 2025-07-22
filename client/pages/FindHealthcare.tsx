import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { InteractiveMap } from "@/components/InteractiveMap";
import { BookingModal } from "@/components/BookingModal";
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
  Pill,
  Users,
  Award,
  Zap,
  Activity,
  BookOpen,
  ChevronDown,
  X
} from "lucide-react";

const mockProviders = [
  {
    id: 1,
    name: "Queen 'Mamohato Memorial Hospital",
    type: "Hospital",
    distance: "2.3 km",
    rating: 4.8,
    reviews: 156,
    services: ["Emergency Care", "Surgery", "Pediatrics", "Cardiology", "ICU", "Laboratory"],
    openHours: "24/7",
    phone: "+266 2232 3000",
    address: "Maseru, Lesotho",
    status: "Open",
    icon: Building,
    coordinates: { x: 45, y: 35 },
    waitTime: "15 mins",
    specialties: ["Trauma", "Heart Surgery"],
    verified: true
  },
  {
    id: 2,
    name: "Maluti Adventist Hospital",
    type: "Hospital", 
    distance: "4.1 km",
    rating: 4.6,
    reviews: 89,
    services: ["General Medicine", "Maternity", "X-Ray", "Laboratory", "Physiotherapy"],
    openHours: "24/7",
    phone: "+266 2235 0000",
    address: "Mapoteng, Berea",
    status: "Open",
    icon: Building,
    coordinates: { x: 65, y: 25 },
    waitTime: "25 mins",
    specialties: ["Maternity", "General Medicine"],
    verified: true
  },
  {
    id: 3,
    name: "Ha Abia Health Centre",
    type: "Clinic",
    distance: "1.8 km",
    rating: 4.3,
    reviews: 45,
    services: ["Family Medicine", "Vaccinations", "Basic Surgery", "Consultation"],
    openHours: "8:00 AM - 5:00 PM",
    phone: "+266 2234 5678",
    address: "Ha Abia, Maseru",
    status: "Open",
    icon: Heart,
    coordinates: { x: 35, y: 55 },
    waitTime: "10 mins",
    specialties: ["Family Care"],
    verified: true
  },
  {
    id: 4,
    name: "Pioneer Pharmacy",
    type: "Pharmacy",
    distance: "0.9 km", 
    rating: 4.7,
    reviews: 78,
    services: ["Prescription Drugs", "OTC Medicine", "Health Consultation", "Delivery"],
    openHours: "8:00 AM - 8:00 PM",
    phone: "+266 2233 1234",
    address: "Pioneer Mall, Maseru",
    status: "Open",
    icon: Pill,
    coordinates: { x: 55, y: 45 },
    waitTime: "5 mins",
    specialties: ["Pharmacy", "Home Delivery"],
    verified: true
  },
  {
    id: 5,
    name: "Dr. Mpho Molefe Clinic",
    type: "Private Clinic",
    distance: "3.2 km",
    rating: 4.9,
    reviews: 124,
    services: ["General Practice", "Consultations", "Minor Procedures", "Health Screening"],
    openHours: "9:00 AM - 6:00 PM",
    phone: "+266 2234 9876",
    address: "Old Europa, Maseru",
    status: "Open",
    icon: Stethoscope,
    coordinates: { x: 25, y: 65 },
    waitTime: "20 mins",
    specialties: ["General Practice", "Preventive Care"],
    verified: true
  },
  {
    id: 6,
    name: "Motebang Medical Centre",
    type: "Clinic",
    distance: "2.7 km",
    rating: 4.4,
    reviews: 67,
    services: ["Dental Care", "Eye Care", "General Medicine", "X-Ray"],
    openHours: "8:00 AM - 6:00 PM",
    phone: "+266 2234 5555",
    address: "Motebang, Maseru",
    status: "Busy",
    icon: Heart,
    coordinates: { x: 75, y: 55 },
    waitTime: "45 mins",
    specialties: ["Dental", "Eye Care"],
    verified: false
  }
];

const districts = [
  "All Districts", "Maseru", "Berea", "Leribe", "Mafeteng", "Mohale's Hoek",
  "Quthing", "Qacha's Nek", "Mokhotlong", "Thaba-Tseka", "Butha-Buthe"
];

const serviceTypes = [
  "All Services", "Emergency Care", "General Medicine", "Surgery", "Pediatrics",
  "Maternity", "Pharmacy", "Laboratory", "X-Ray", "Cardiology", "Vaccinations",
  "Dental Care", "Eye Care", "Physiotherapy", "Mental Health"
];

const sortOptions = [
  { value: "distance", label: "Nearest First" },
  { value: "rating", label: "Highest Rated" },
  { value: "waitTime", label: "Shortest Wait" },
  { value: "name", label: "Alphabetical" }
];

export default function FindHealthcare() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("All Districts");
  const [selectedService, setSelectedService] = useState("All Services");
  const [sortBy, setSortBy] = useState("distance");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [providerToBook, setProviderToBook] = useState<any>(null);

  // Real-time search with debouncing
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredAndSortedProviders = useMemo(() => {
    let filtered = mockProviders.filter(provider => {
      const matchesSearch = provider.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                           provider.services.some(service => 
                             service.toLowerCase().includes(debouncedSearch.toLowerCase())
                           ) ||
                           provider.specialties?.some(specialty =>
                             specialty.toLowerCase().includes(debouncedSearch.toLowerCase())
                           );
      
      const matchesDistrict = selectedDistrict === "All Districts" || 
                             provider.address.includes(selectedDistrict);
      
      const matchesService = selectedService === "All Services" ||
                            provider.services.includes(selectedService);
      
      const matchesVerified = !onlyVerified || provider.verified;
      const matchesOpen = !onlyOpen || provider.status === "Open";
      
      return matchesSearch && matchesDistrict && matchesService && matchesVerified && matchesOpen;
    });

    // Sort providers
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "waitTime":
          return parseInt(a.waitTime) - parseInt(b.waitTime);
        case "name":
          return a.name.localeCompare(b.name);
        case "distance":
        default:
          return parseFloat(a.distance) - parseFloat(b.distance);
      }
    });

    return filtered;
  }, [debouncedSearch, selectedDistrict, selectedService, sortBy, onlyVerified, onlyOpen]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedDistrict("All Districts");
    setSelectedService("All Services");
    setSortBy("distance");
    setOnlyVerified(false);
    setOnlyOpen(false);
  };

  const hasActiveFilters = searchQuery || selectedDistrict !== "All Districts" ||
                          selectedService !== "All Services" || onlyVerified || onlyOpen;

  const handleBookAppointment = (provider: any) => {
    setProviderToBook(provider);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-health-text">
              Find Healthcare Near You
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover quality healthcare providers across Lesotho with real-time locations, 
            services, and availability.
          </p>
          
          {/* Quick Stats */}
          <div className="flex items-center justify-center space-x-6 mt-6 text-sm">
            <div className="flex items-center space-x-1">
              <Activity className="w-4 h-4 text-green-500" />
              <span className="text-muted-foreground">{filteredAndSortedProviders.filter(p => p.status === 'Open').length} Open Now</span>
            </div>
            <div className="flex items-center space-x-1">
              <Award className="w-4 h-4 text-health-accent" />
              <span className="text-muted-foreground">{filteredAndSortedProviders.filter(p => p.verified).length} Verified</span>
            </div>
            <div className="flex items-center space-x-1">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Real-time Updates</span>
            </div>
          </div>
        </div>

        {/* Enhanced Search and Filters */}
        <Card className="mb-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            {/* Main Search Row */}
            <div className="flex flex-col lg:flex-row gap-4 items-center mb-4">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  placeholder="Search by provider name, service, or condition..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-base"
                />
                {searchQuery && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                    onClick={() => setSearchQuery("")}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full lg:w-48 h-12">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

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

            {/* Expandable Filters */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                {hasActiveFilters && (
                  <Badge variant="secondary" className="ml-2">
                    Active
                  </Badge>
                )}
              </Button>

              {hasActiveFilters && (
                <Button variant="ghost" onClick={clearFilters} size="sm">
                  <X className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              )}
            </div>

            {/* Filter Options */}
            {showFilters && (
              <div className="mt-4 space-y-4 border-t pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                    <SelectTrigger>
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

                  <Select value={selectedService} onValueChange={setSelectedService}>
                    <SelectTrigger>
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

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="verified"
                      checked={onlyVerified}
                      onChange={(e) => setOnlyVerified(e.target.checked)}
                      className="rounded"
                    />
                    <label htmlFor="verified" className="text-sm font-medium">
                      Verified Only
                    </label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="open"
                      checked={onlyOpen}
                      onChange={(e) => setOnlyOpen(e.target.checked)}
                      className="rounded"
                    />
                    <label htmlFor="open" className="text-sm font-medium">
                      Open Now
                    </label>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Results List */}
          <div className={`${viewMode === "map" ? "lg:col-span-1" : "lg:col-span-2"} space-y-6`}>
            <div className="flex items-center justify-between">
              <p className="text-health-text font-medium flex items-center space-x-2">
                <span>Found {filteredAndSortedProviders.length} providers</span>
                {debouncedSearch && (
                  <Badge variant="outline" className="text-xs">
                    for "{debouncedSearch}"
                  </Badge>
                )}
              </p>
              <div className="text-sm text-muted-foreground">
                Updated 2 min ago
              </div>
            </div>

            {filteredAndSortedProviders.map((provider, index) => {
              const Icon = provider.icon;
              const isSelected = selectedProvider?.id === provider.id;
              
              return (
                <Card 
                  key={provider.id} 
                  className={`hover:shadow-lg transition-all border-0 bg-white/80 backdrop-blur-sm cursor-pointer transform hover:scale-[1.02] ${
                    isSelected ? 'ring-2 ring-primary shadow-xl' : ''
                  }`}
                  onClick={() => setSelectedProvider(isSelected ? null : provider)}
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-4">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center relative">
                              <Icon className="w-6 h-6 text-white" />
                              {provider.verified && (
                                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                  <Award className="w-2.5 h-2.5 text-white" />
                                </div>
                              )}
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-health-text flex items-center space-x-2">
                                <span>{provider.name}</span>
                                {provider.verified && (
                                  <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                                    Verified
                                  </Badge>
                                )}
                              </h3>
                              <div className="flex items-center space-x-2">
                                <Badge variant="secondary" className="text-xs">
                                  {provider.type}
                                </Badge>
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs ${
                                    provider.status === 'Open' 
                                      ? 'border-green-500 text-green-700 bg-green-50' 
                                      : provider.status === 'Busy'
                                      ? 'border-orange-500 text-orange-700 bg-orange-50'
                                      : 'border-red-500 text-red-700 bg-red-50'
                                  }`}
                                >
                                  {provider.status}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {provider.waitTime}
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

                        {/* Contact Info */}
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
                            {provider.services.slice(0, 4).map((service, serviceIndex) => (
                              <Badge key={serviceIndex} variant="outline" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                            {provider.services.length > 4 && (
                              <Badge variant="outline" className="text-xs">
                                +{provider.services.length - 4} more
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Specialties */}
                        {provider.specialties && (
                          <div className="mb-4">
                            <p className="text-sm font-medium text-health-text mb-2">Specialties:</p>
                            <div className="flex flex-wrap gap-1">
                              {provider.specialties.map((specialty, specIndex) => (
                                <Badge key={specIndex} className="text-xs bg-primary/10 text-primary">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-2">
                          <Button
                            className="flex-1 bg-gradient-to-r from-primary to-secondary"
                            onClick={() => handleBookAppointment(provider)}
                          >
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

            {filteredAndSortedProviders.length === 0 && (
              <Card className="text-center py-12 border-0 bg-white/80 backdrop-blur-sm">
                <CardContent>
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-health-text mb-2">No providers found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search criteria or clearing filters to see more results.
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Interactive Map */}
          <div className={`${viewMode === "map" ? "lg:col-span-2" : "lg:col-span-1"}`}>
            <div className="sticky top-24">
              <InteractiveMap 
                providers={filteredAndSortedProviders} 
                onProviderSelect={setSelectedProvider}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        provider={providerToBook}
      />
    </div>
  );
}
