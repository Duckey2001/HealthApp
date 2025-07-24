import { useState, useEffect, useMemo } from "react";
import { PageHeader } from "@/components/PageHeader";
import { BackButton } from "@/components/BackButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { GoogleMap } from "@/components/GoogleMap";
import { OpenStreetMap } from "@/components/OpenStreetMap";
import { ApiStatus } from "@/components/ApiStatus";
import { BookingModal } from "@/components/BookingModal";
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
} from "@/components/ui/dialog";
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
  X,
  Car,
  Bike,
  Footprints,
  Shield,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  Video,
  Eye,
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
  status: "Open" | "Closed" | "Busy" | "Emergency Only";
  icon: any;
  coordinates: { x: number; y: number };
  waitTime: string;
  specialties?: string[];
  verified: boolean;
  isEmergency: boolean;
  is24x7: boolean;
  covidTesting: boolean;
  travelTimes: {
    walking: string;
    cycling: string;
    driving: string;
  };
  priceRange: "$" | "$$" | "$$$";
  lastUpdated: string;
}

const mockProviders: Provider[] = [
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
    status: "Open",
    icon: Building,
    coordinates: { x: 45, y: 35 },
    waitTime: "15 mins",
    specialties: ["Trauma", "Heart Surgery"],
    verified: true,
    isEmergency: true,
    is24x7: true,
    covidTesting: true,
    travelTimes: {
      walking: "28 min",
      cycling: "12 min",
      driving: "8 min",
    },
    priceRange: "$$$",
    lastUpdated: "2 min ago",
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
    status: "Open",
    icon: Building,
    coordinates: { x: 65, y: 25 },
    waitTime: "25 mins",
    specialties: ["Maternity", "General Medicine"],
    verified: true,
    isEmergency: true,
    is24x7: true,
    covidTesting: false,
    travelTimes: {
      walking: "45 min",
      cycling: "18 min",
      driving: "12 min",
    },
    priceRange: "$$",
    lastUpdated: "5 min ago",
  },
  {
    id: 3,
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
    status: "Open",
    icon: Heart,
    coordinates: { x: 35, y: 55 },
    waitTime: "10 mins",
    specialties: ["Family Care"],
    verified: true,
    isEmergency: false,
    is24x7: false,
    covidTesting: true,
    travelTimes: {
      walking: "22 min",
      cycling: "8 min",
      driving: "6 min",
    },
    priceRange: "$",
    lastUpdated: "1 min ago",
  },
  {
    id: 4,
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
    status: "Open",
    icon: Pill,
    coordinates: { x: 55, y: 45 },
    waitTime: "5 mins",
    specialties: ["Pharmacy", "Home Delivery"],
    verified: true,
    isEmergency: false,
    is24x7: false,
    covidTesting: false,
    travelTimes: {
      walking: "11 min",
      cycling: "4 min",
      driving: "3 min",
    },
    priceRange: "$",
    lastUpdated: "30 sec ago",
  },
  {
    id: 5,
    name: "Dr. Mpho Molefe Clinic",
    type: "Private Clinic",
    distance: "3.2 km",
    rating: 4.9,
    reviews: 124,
    services: [
      "General Practice",
      "Consultations",
      "Minor Procedures",
      "Health Screening",
    ],
    openHours: "9:00 AM - 6:00 PM",
    phone: "+266 2234 9876",
    address: "Old Europa, Maseru",
    status: "Busy",
    icon: Stethoscope,
    coordinates: { x: 25, y: 65 },
    waitTime: "45 mins",
    specialties: ["General Practice", "Preventive Care"],
    verified: true,
    isEmergency: false,
    is24x7: false,
    covidTesting: true,
    travelTimes: {
      walking: "38 min",
      cycling: "15 min",
      driving: "10 min",
    },
    priceRange: "$$",
    lastUpdated: "3 min ago",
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
    status: "Open",
    icon: Heart,
    coordinates: { x: 75, y: 55 },
    waitTime: "20 mins",
    specialties: ["Dental", "Eye Care"],
    verified: false,
    isEmergency: false,
    is24x7: false,
    covidTesting: false,
    travelTimes: {
      walking: "32 min",
      cycling: "13 min",
      driving: "8 min",
    },
    priceRange: "$",
    lastUpdated: "8 min ago",
  },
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
  "Butha-Buthe",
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
  "Vaccinations",
  "Dental Care",
  "Eye Care",
  "Physiotherapy",
  "Mental Health",
];

const sortOptions = [
  { value: "distance", label: "Nearest First" },
  { value: "rating", label: "Highest Rated" },
  { value: "waitTime", label: "Shortest Wait" },
  { value: "name", label: "Alphabetical" },
];

export default function FindHealthcare() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);
  const [selectedDistrict, setSelectedDistrict] = useState("All Districts");
  const [selectedService, setSelectedService] = useState("All Services");
  const [sortBy, setSortBy] = useState("distance");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(
    null,
  );
  const [providerToBook, setProviderToBook] = useState<Provider | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [only24x7, setOnly24x7] = useState(false);
  const [onlyEmergency, setOnlyEmergency] = useState(false);
  const [onlyCovidTesting, setOnlyCovidTesting] = useState(false);
  const [maxDistance, setMaxDistance] = useState("10");
  const [travelMode, setTravelMode] = useState<
    "walking" | "cycling" | "driving"
  >("driving");
  const [mapType, setMapType] = useState<"google" | "openstreet">("openstreet");

  // Real-time search with debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredAndSortedProviders = useMemo(() => {
    let filtered = mockProviders.filter((provider) => {
      const matchesSearch =
        provider.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        provider.services.some((service) =>
          service.toLowerCase().includes(debouncedSearch.toLowerCase()),
        ) ||
        provider.specialties?.some((specialty) =>
          specialty.toLowerCase().includes(debouncedSearch.toLowerCase()),
        );

      const matchesDistrict =
        selectedDistrict === "All Districts" ||
        provider.address.includes(selectedDistrict);

      const matchesService =
        selectedService === "All Services" ||
        provider.services.includes(selectedService);

      const matchesVerified = !onlyVerified || provider.verified;
      const matchesOpen = !onlyOpen || provider.status === "Open";
      const matches24x7 = !only24x7 || provider.is24x7;
      const matchesEmergency = !onlyEmergency || provider.isEmergency;
      const matchesCovidTesting = !onlyCovidTesting || provider.covidTesting;
      const matchesDistance =
        parseFloat(provider.distance) <= parseFloat(maxDistance);

      return (
        matchesSearch &&
        matchesDistrict &&
        matchesService &&
        matchesVerified &&
        matchesOpen &&
        matches24x7 &&
        matchesEmergency &&
        matchesCovidTesting &&
        matchesDistance
      );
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
  }, [
    debouncedSearch,
    selectedDistrict,
    selectedService,
    sortBy,
    onlyVerified,
    onlyOpen,
    only24x7,
    onlyEmergency,
    onlyCovidTesting,
    maxDistance,
  ]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedDistrict("All Districts");
    setSelectedService("All Services");
    setSortBy("distance");
    setOnlyVerified(false);
    setOnlyOpen(false);
    setOnly24x7(false);
    setOnlyEmergency(false);
    setOnlyCovidTesting(false);
    setMaxDistance("10");
  };

  const hasActiveFilters =
    searchQuery ||
    selectedDistrict !== "All Districts" ||
    selectedService !== "All Services" ||
    onlyVerified ||
    onlyOpen ||
    only24x7 ||
    onlyEmergency ||
    onlyCovidTesting ||
    maxDistance !== "10";

  const handleBookAppointment = (provider: Provider) => {
    setProviderToBook(provider);
    setBookingModalOpen(true);
  };

  const getTravelIcon = (mode: string) => {
    switch (mode) {
      case "walking":
        return Footprints;
      case "cycling":
        return Bike;
      case "driving":
        return Car;
      default:
        return Car;
    }
  };

  // Enhanced booking integration for map functionality
  useEffect(() => {
    (window as any).bookHealthcareProvider = (providerId: number) => {
      const provider = filteredAndSortedProviders.find(
        (p) => p.id === providerId,
      );
      if (provider) {
        setProviderToBook(provider);
        setBookingModalOpen(true);
        setSelectedProvider(provider);
      }
    };

    return () => {
      delete (window as any).bookHealthcareProvider;
    };
  }, [filteredAndSortedProviders]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-bg-light to-white">
      {/* Page Header with Navigation */}
      <PageHeader
        title="Find Healthcare"
        subtitle="Discover providers near you with real-time availability"
        showBackButton={true}
        backTo="/app"
        backLabel="Dashboard"
        breadcrumbs={[
          { label: "Dashboard", href: "/app" },
          { label: "Find Healthcare", active: true },
        ]}
        actions={
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              List
            </Button>
            <Button
              variant={viewMode === "map" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("map")}
            >
              Map
            </Button>
            {viewMode === "map" && (
              <div className="border-l pl-2 ml-2">
                <Button
                  variant={mapType === "openstreet" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMapType("openstreet")}
                  className="text-xs"
                >
                  OSM
                </Button>
                <Button
                  variant={mapType === "google" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMapType("google")}
                  className="text-xs ml-1"
                >
                  Google
                </Button>
              </div>
            )}
          </div>
        }
      />

      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-health-text">
              Live Healthcare Map
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover healthcare providers near you with real-time availability,
            wait times, and instant booking capabilities.
          </p>

          {/* Real-time Stats */}
          <div className="flex items-center justify-center space-x-6 mt-6 text-sm">
            <div className="flex items-center space-x-1">
              <Activity className="w-4 h-4 text-green-500 animate-pulse" />
              <span className="text-muted-foreground">
                {
                  filteredAndSortedProviders.filter((p) => p.status === "Open")
                    .length
                }{" "}
                Open Now
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <Award className="w-4 h-4 text-health-accent" />
              <span className="text-muted-foreground">
                {filteredAndSortedProviders.filter((p) => p.verified).length}{" "}
                Verified
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <span className="text-muted-foreground">
                {filteredAndSortedProviders.filter((p) => p.isEmergency).length}{" "}
                Emergency
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <Zap className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-muted-foreground">Live Updates</span>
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

            {/* Travel Mode Selection */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-muted-foreground">
                  Travel by:
                </span>
                <div className="flex space-x-2">
                  {(["walking", "cycling", "driving"] as const).map((mode) => {
                    const Icon = getTravelIcon(mode);
                    return (
                      <Button
                        key={mode}
                        variant={travelMode === mode ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTravelMode(mode)}
                        className="flex items-center space-x-1"
                      >
                        <Icon className="w-4 h-4" />
                        <span className="capitalize">{mode}</span>
                      </Button>
                    );
                  })}
                </div>
              </div>

              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2"
              >
                <Filter className="w-4 h-4" />
                <span>Smart Filters</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`}
                />
                {hasActiveFilters && (
                  <Badge variant="secondary" className="ml-2">
                    Active
                  </Badge>
                )}
              </Button>
            </div>

            {/* Expandable Smart Filters */}
            {showFilters && (
              <div className="mt-4 space-y-4 border-t pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Select
                    value={selectedDistrict}
                    onValueChange={setSelectedDistrict}
                  >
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

                  <Select
                    value={selectedService}
                    onValueChange={setSelectedService}
                  >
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

                  <Select value={maxDistance} onValueChange={setMaxDistance}>
                    <SelectTrigger>
                      <SelectValue placeholder="Max Distance" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Within 1 km</SelectItem>
                      <SelectItem value="5">Within 5 km</SelectItem>
                      <SelectItem value="10">Within 10 km</SelectItem>
                      <SelectItem value="20">Within 20 km</SelectItem>
                      <SelectItem value="50">Within 50 km</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Smart Filter Checkboxes */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="verified"
                      checked={onlyVerified}
                      onChange={(e) => setOnlyVerified(e.target.checked)}
                      className="rounded"
                    />
                    <label
                      htmlFor="verified"
                      className="text-sm font-medium flex items-center"
                    >
                      <Shield className="w-4 h-4 mr-1" />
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
                    <label
                      htmlFor="open"
                      className="text-sm font-medium flex items-center"
                    >
                      <CheckCircle2 className="w-4 h-4 mr-1" />
                      Open Now
                    </label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="24x7"
                      checked={only24x7}
                      onChange={(e) => setOnly24x7(e.target.checked)}
                      className="rounded"
                    />
                    <label
                      htmlFor="24x7"
                      className="text-sm font-medium flex items-center"
                    >
                      <Clock className="w-4 h-4 mr-1" />
                      24/7 Open
                    </label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="emergency"
                      checked={onlyEmergency}
                      onChange={(e) => setOnlyEmergency(e.target.checked)}
                      className="rounded"
                    />
                    <label
                      htmlFor="emergency"
                      className="text-sm font-medium flex items-center"
                    >
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      Emergency
                    </label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="covid"
                      checked={onlyCovidTesting}
                      onChange={(e) => setOnlyCovidTesting(e.target.checked)}
                      className="rounded"
                    />
                    <label
                      htmlFor="covid"
                      className="text-sm font-medium flex items-center"
                    >
                      <Activity className="w-4 h-4 mr-1" />
                      COVID Testing
                    </label>
                  </div>
                </div>

                {hasActiveFilters && (
                  <div className="flex justify-end">
                    <Button variant="ghost" onClick={clearFilters} size="sm">
                      <X className="w-4 h-4 mr-2" />
                      Clear All Filters
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Results List */}
          <div
            className={`${viewMode === "map" ? "lg:col-span-1" : "lg:col-span-2"} space-y-6`}
          >
            <div className="flex items-center justify-between">
              <p className="text-health-text font-medium flex items-center space-x-2">
                <span>Found {filteredAndSortedProviders.length} providers</span>
                {debouncedSearch && (
                  <Badge variant="outline" className="text-xs">
                    for "{debouncedSearch}"
                  </Badge>
                )}
              </p>
              <div className="text-sm text-muted-foreground flex items-center space-x-1">
                <Activity className="w-3 h-3 text-green-500 animate-pulse" />
                <span>Updated live</span>
              </div>
            </div>

            {filteredAndSortedProviders.map((provider, index) => {
              const Icon = provider.icon;
              const TravelIcon = getTravelIcon(travelMode);
              const isSelected = selectedProvider?.id === provider.id;

              return (
                <Card
                  key={provider.id}
                  className={`hover:shadow-lg transition-all border-0 bg-white/80 backdrop-blur-sm cursor-pointer transform hover:scale-[1.02] ${
                    isSelected ? "ring-2 ring-primary shadow-xl" : ""
                  }`}
                  onClick={() =>
                    setSelectedProvider(isSelected ? null : provider)
                  }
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
                                  <Badge
                                    variant="secondary"
                                    className="text-xs bg-green-100 text-green-700"
                                  >
                                    <Shield className="w-3 h-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                              </h3>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge variant="secondary" className="text-xs">
                                  {provider.type}
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className={`text-xs ${
                                    provider.status === "Open"
                                      ? "border-green-500 text-green-700 bg-green-50"
                                      : provider.status === "Busy"
                                        ? "border-orange-500 text-orange-700 bg-orange-50"
                                        : provider.status === "Emergency Only"
                                          ? "border-red-500 text-red-700 bg-red-50"
                                          : "border-red-500 text-red-700 bg-red-50"
                                  }`}
                                >
                                  <Activity className="w-3 h-3 mr-1" />
                                  {provider.status}
                                </Badge>
                                {provider.is24x7 && (
                                  <Badge
                                    variant="outline"
                                    className="text-xs bg-blue-50 text-blue-700"
                                  >
                                    24/7
                                  </Badge>
                                )}
                                {provider.isEmergency && (
                                  <Badge
                                    variant="outline"
                                    className="text-xs bg-red-50 text-red-700"
                                  >
                                    <AlertTriangle className="w-3 h-3 mr-1" />
                                    Emergency
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center text-primary font-semibold">
                              <TravelIcon className="w-4 h-4 mr-1" />
                              {provider.travelTimes[travelMode]}
                            </div>
                            <div className="flex items-center text-sm text-muted-foreground mt-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                              {provider.rating} ({provider.reviews})
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {provider.distance} away
                            </div>
                          </div>
                        </div>

                        {/* Real-time Info */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3 text-sm">
                          <div className="flex items-center text-muted-foreground">
                            <Clock className="w-4 h-4 mr-1" />
                            Wait: {provider.waitTime}
                          </div>
                          <Separator
                            orientation="vertical"
                            className="hidden sm:block h-4"
                          />
                          <div className="flex items-center text-muted-foreground">
                            <Phone className="w-4 h-4 mr-1" />
                            {provider.phone}
                          </div>
                          <Separator
                            orientation="vertical"
                            className="hidden sm:block h-4"
                          />
                          <div className="flex items-center text-muted-foreground">
                            <MapPin className="w-4 h-4 mr-1" />
                            {provider.address}
                          </div>
                        </div>

                        {/* Services */}
                        <div className="mb-4">
                          <p className="text-sm font-medium text-health-text mb-2">
                            Services:
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {provider.services
                              .slice(0, 4)
                              .map((service, serviceIndex) => (
                                <Badge
                                  key={serviceIndex}
                                  variant="outline"
                                  className="text-xs"
                                >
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

                        {/* Specialties & Features */}
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-1">
                            {provider.specialties?.map(
                              (specialty, specIndex) => (
                                <Badge
                                  key={specIndex}
                                  className="text-xs bg-primary/10 text-primary"
                                >
                                  {specialty}
                                </Badge>
                              ),
                            )}
                            {provider.covidTesting && (
                              <Badge className="text-xs bg-blue-100 text-blue-700">
                                <Activity className="w-3 h-3 mr-1" />
                                COVID Testing
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Real-time Update */}
                        <div className="text-xs text-muted-foreground mb-3">
                          <Activity className="w-3 h-3 inline mr-1 text-green-500" />
                          Updated {provider.lastUpdated}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-2">
                          <Button
                            className="flex-1 bg-gradient-to-r from-primary to-secondary"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleBookAppointment(provider);
                            }}
                          >
                            <Calendar className="w-4 h-4 mr-2" />
                            Book Now
                          </Button>
                          <Button variant="outline" className="flex-1">
                            <Phone className="w-4 h-4 mr-2" />
                            Call
                          </Button>
                          <Button variant="outline">
                            <Navigation className="w-4 h-4 mr-2" />
                            Directions
                          </Button>
                          <Button variant="outline">
                            <Eye className="w-4 h-4 mr-2" />
                            Profile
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
                  <h3 className="text-lg font-semibold text-health-text mb-2">
                    No providers found
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search criteria or clearing filters to
                    see more results.
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Enhanced Maps */}
          <div
            className={`${viewMode === "map" ? "lg:col-span-2" : "lg:col-span-1"}`}
          >
            <div className="sticky top-24">
              {mapType === "openstreet" ? (
                <OpenStreetMap
                  providers={filteredAndSortedProviders}
                  onProviderSelect={setSelectedProvider}
                  center={{ lat: -29.626, lng: 28.247 }} // Maseru, Lesotho from OpenStreetMap URL
                  zoom={12}
                  height={viewMode === "map" ? "700px" : "400px"}
                />
              ) : (
                <GoogleMap
                  providers={filteredAndSortedProviders}
                  onProviderSelect={setSelectedProvider}
                  center={{ lat: -29.626, lng: 28.247 }} // Maseru, Lesotho
                  zoom={12}
                  height={viewMode === "map" ? "700px" : "400px"}
                />
              )}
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

      {/* API Status for Debugging */}
      <ApiStatus />
    </div>
  );
}
