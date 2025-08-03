import { useEffect, useRef, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Navigation,
  Loader2,
  AlertCircle,
  Star,
  Clock,
  Phone,
  Heart,
  Stethoscope,
  Building,
  Pill,
  Activity,
  Shield,
  AlertTriangle,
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
  // For Google Maps - lat/lng coordinates
  lat?: number;
  lng?: number;
}

interface GoogleMapProps {
  providers: Provider[];
  onProviderSelect?: (provider: Provider | null) => void;
  center?: { lat: number; lng: number };
  zoom?: number;
  height?: string;
}

// Default center to Maseru, Lesotho
const DEFAULT_CENTER = { lat: -29.3151, lng: 27.4869 };
const DEFAULT_ZOOM = 13;

// Convert mock coordinates to real lat/lng for demo
const convertMockToLatLng = (mockCoords: { x: number; y: number }) => {
  // Convert mock coordinates (0-100) to lat/lng around Maseru
  const lat = DEFAULT_CENTER.lat + (mockCoords.y - 50) * 0.01; // ~1km per unit
  const lng = DEFAULT_CENTER.lng + (mockCoords.x - 50) * 0.01;
  return { lat, lng };
};

declare global {
  interface Window {
    gm_authFailure?: () => void;
  }
}

export function GoogleMap({
  providers,
  onProviderSelect,
  center = DEFAULT_CENTER,
  zoom = DEFAULT_ZOOM,
  height = "600px",
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [markers, setMarkers] = useState<google.maps.Marker[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(
    null,
  );
  const [infoWindow, setInfoWindow] = useState<google.maps.InfoWindow | null>(
    null,
  );

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const isGoogleMapsEnabled =
    import.meta.env.VITE_ENABLE_GOOGLE_MAPS === "true";

  // Initialize Google Maps
  useEffect(() => {
    if (!mapRef.current) {
      setIsLoading(false);
      return;
    }

    // Check if Google Maps is enabled
    if (!isGoogleMapsEnabled) {
      setIsLoading(false);
      setError(
        "Google Maps is disabled. Enable VITE_ENABLE_GOOGLE_MAPS=true in environment variables.",
      );
      return;
    }

    // Validate API key
    if (
      !apiKey ||
      apiKey.trim() === "" ||
      apiKey.includes("demo") ||
      apiKey.includes("your_") ||
      apiKey.includes("replace") ||
      apiKey.length < 20
    ) {
      setIsLoading(false);
      setError(
        "Invalid Google Maps API key. Please configure a valid API key in your .env.local file.",
      );
      return;
    }

    // Add global error handler for Google Maps
    window.gm_authFailure = () => {
      setError(
        "Google Maps authentication failed. Please check your API key and billing settings.",
      );
      setIsLoading(false);
    };

    const loader = new Loader({
      apiKey: apiKey,
      version: "weekly",
      libraries: ["places"],
      retries: 3,
    });

    loader
      .load()
      .then(() => {
        try {
          const mapInstance = new google.maps.Map(mapRef.current!, {
            center: center,
            zoom: zoom,
            mapTypeControl: true,
            fullscreenControl: true,
            streetViewControl: true,
            zoomControl: true,
            styles: [
              {
                featureType: "poi.medical",
                elementType: "geometry",
                stylers: [{ color: "#ffeaa7" }],
              },
              {
                featureType: "poi.medical",
                elementType: "labels.text.fill",
                stylers: [{ color: "#d63031" }],
              },
            ],
          });

          // Test if map is working by adding a listener
          const testListener = google.maps.event.addListener(
            mapInstance,
            "tilesloaded",
            () => {
              google.maps.event.removeListener(testListener);
              setMap(mapInstance);
              setIsLoading(false);
              setError(null);

              // Initialize InfoWindow
              const infoWindowInstance = new google.maps.InfoWindow();
              setInfoWindow(infoWindowInstance);
            },
          );

          // Timeout fallback
          setTimeout(() => {
            if (isLoading) {
              setError(
                "Google Maps is taking too long to load. Please check your internet connection.",
              );
              setIsLoading(false);
            }
          }, 15000);
        } catch (mapError) {
          console.error("Error creating Google Map instance:", mapError);
          setError(
            "Failed to create map instance. Please check your API key permissions.",
          );
          setIsLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error loading Google Maps API:", error);

        // Provide specific error messages based on error type
        if (error.message.includes("InvalidKeyMapError")) {
          setError(
            "Invalid Google Maps API key. Please check your API key in the Google Cloud Console.",
          );
        } else if (error.message.includes("RefererNotAllowedMapError")) {
          setError(
            "API key domain restriction error. Please add your domain to the API key restrictions.",
          );
        } else if (error.message.includes("QuotaExceededError")) {
          setError(
            "Google Maps API quota exceeded. Please check your billing and usage limits.",
          );
        } else if (error.message.includes("RequestDeniedMapError")) {
          setError(
            "Google Maps API request denied. Please check that Maps JavaScript API is enabled.",
          );
        } else {
          setError(
            `Google Maps error: ${error.message}. Please check your API configuration.`,
          );
        }

        setIsLoading(false);
      });
    // Cleanup function
    return () => {
      if (window.gm_authFailure) {
        delete window.gm_authFailure;
      }
    };
  }, [apiKey, isGoogleMapsEnabled, center, zoom]);

  // Add markers for providers
  useEffect(() => {
    if (!map || !providers.length) return;

    // Clear existing markers
    markers.forEach((marker) => marker.setMap(null));
    setMarkers([]);

    const newMarkers: google.maps.Marker[] = [];

    providers.forEach((provider) => {
      // Convert mock coordinates to real lat/lng
      const position =
        provider.lat && provider.lng
          ? { lat: provider.lat, lng: provider.lng }
          : convertMockToLatLng(provider.coordinates);

      // Create custom marker icon based on provider type
      const getMarkerIcon = (provider: Provider) => {
        let color = "#3b82f6"; // default blue
        if (provider.isEmergency)
          color = "#ef4444"; // red for emergency
        else if (provider.type === "Hospital")
          color = "#059669"; // green for hospitals
        else if (provider.type === "Pharmacy")
          color = "#7c3aed"; // purple for pharmacies
        else if (provider.verified) color = "#0891b2"; // cyan for verified

        return {
          path: google.maps.SymbolPath.CIRCLE,
          fillColor: color,
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 2,
          scale: provider.isEmergency ? 12 : 8,
        };
      };

      const marker = new google.maps.Marker({
        position: position,
        map: map,
        title: provider.name,
        icon: getMarkerIcon(provider),
        animation: google.maps.Animation.DROP,
      });

      // Add click listener to marker
      marker.addListener("click", () => {
        setSelectedProvider(provider);
        onProviderSelect?.(provider);

        // Show info window
        if (infoWindow) {
          const content = createInfoWindowContent(provider);
          infoWindow.setContent(content);
          infoWindow.open(map, marker);
        }
      });

      newMarkers.push(marker);
    });

    setMarkers(newMarkers);
  }, [map, providers, infoWindow, onProviderSelect]);

  // Create info window content
  const createInfoWindowContent = (provider: Provider) => {
    const getIconHtml = (provider: Provider) => {
      if (provider.type === "Hospital") return "🏥";
      if (provider.type === "Pharmacy") return "💊";
      if (provider.type === "Clinic") return "🏥";
      return "❤️";
    };

    return `
      <div style="max-width: 300px; padding: 12px; font-family: system-ui;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
          <span style="font-size: 24px;">${getIconHtml(provider)}</span>
          <div>
            <h3 style="margin: 0; font-size: 16px; font-weight: 600; color: #1f2937;">
              ${provider.name}
              ${provider.verified ? '<span style="color: #059669; font-size: 12px;">✓</span>' : ""}
            </h3>
            <p style="margin: 0; font-size: 12px; color: #6b7280;">${provider.type}</p>
          </div>
        </div>
        
        <div style="display: flex; gap: 8px; margin-bottom: 8px; flex-wrap: wrap;">
          <span style="background: ${provider.status === "Open" ? "#dcfce7" : "#fee2e2"}; 
                       color: ${provider.status === "Open" ? "#166534" : "#991b1b"}; 
                       padding: 2px 6px; border-radius: 4px; font-size: 11px;">
            ${provider.status}
          </span>
          ${provider.is24x7 ? '<span style="background: #dbeafe; color: #1e40af; padding: 2px 6px; border-radius: 4px; font-size: 11px;">24/7</span>' : ""}
          ${provider.isEmergency ? '<span style="background: #fee2e2; color: #991b1b; padding: 2px 6px; border-radius: 4px; font-size: 11px;">Emergency</span>' : ""}
        </div>
        
        <div style="font-size: 12px; color: #6b7280; margin-bottom: 8px;">
          <div>⭐ ${provider.rating} (${provider.reviews} reviews)</div>
          <div>⏰ Wait: ${provider.waitTime}</div>
          <div>📞 ${provider.phone}</div>
          <div>📍 ${provider.address}</div>
        </div>
        
        <div style="font-size: 11px; color: #9ca3af; margin-bottom: 8px;">
          Services: ${provider.services.slice(0, 3).join(", ")}${provider.services.length > 3 ? "..." : ""}
        </div>
        
        <button onclick="window.openDirections('${provider.lat || convertMockToLatLng(provider.coordinates).lat}', '${provider.lng || convertMockToLatLng(provider.coordinates).lng}')" 
                style="background: #3b82f6; color: white; border: none; padding: 6px 12px; border-radius: 4px; font-size: 12px; cursor: pointer;">
          Get Directions
        </button>
      </div>
    `;
  };

  // Handle directions
  useEffect(() => {
    (window as any).openDirections = (lat: number, lng: number) => {
      const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
      window.open(url, "_blank");
    };
  }, []);

  // Fallback UI when Google Maps is not available
  if (!isGoogleMapsEnabled || error) {
    const isApiKeyIssue =
      error &&
      (error.includes("API key") ||
        error.includes("authentication") ||
        error.includes("Invalid"));

    return (
      <Card className="h-full min-h-[400px]">
        <CardContent className="flex flex-col items-center justify-center h-full p-8 text-center">
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
              isApiKeyIssue ? "bg-red-100" : "bg-gray-100"
            }`}
          >
            {isApiKeyIssue ? (
              <AlertCircle className="w-8 h-8 text-red-500" />
            ) : (
              <MapPin className="w-8 h-8 text-gray-400" />
            )}
          </div>
          <h3
            className={`text-lg font-semibold mb-2 ${
              isApiKeyIssue ? "text-red-900" : "text-gray-900"
            }`}
          >
            {isApiKeyIssue
              ? "Google Maps Configuration Error"
              : "Interactive Map Preview"}
          </h3>
          <p
            className={`mb-4 max-w-md ${
              isApiKeyIssue ? "text-red-600" : "text-gray-600"
            }`}
          >
            {error ||
              "Configure Google Maps API key to enable interactive map with real-time location data."}
          </p>

          {/* Show providers list instead */}
          <div className="w-full max-w-md space-y-2">
            <h4 className="font-medium text-gray-700 mb-3">
              Available Providers:
            </h4>
            {providers.slice(0, 3).map((provider) => (
              <div
                key={provider.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100"
                onClick={() => onProviderSelect?.(provider)}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Heart className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{provider.name}</p>
                    <p className="text-xs text-gray-500">
                      {provider.distance} away
                    </p>
                  </div>
                </div>
                <Badge
                  variant={provider.status === "Open" ? "default" : "secondary"}
                  className="text-xs"
                >
                  {provider.status}
                </Badge>
              </div>
            ))}
            {providers.length > 3 && (
              <p className="text-xs text-gray-500 text-center pt-2">
                +{providers.length - 3} more providers available
              </p>
            )}
          </div>

          <div
            className={`mt-6 p-4 rounded-lg ${
              isApiKeyIssue ? "bg-red-50 border border-red-200" : "bg-blue-50"
            }`}
          >
            <h5
              className={`font-medium mb-2 ${
                isApiKeyIssue ? "text-red-900" : "text-blue-900"
              }`}
            >
              {isApiKeyIssue ? "Fix Google Maps Setup" : "Enable Google Maps"}
            </h5>
            <p
              className={`text-sm mb-3 ${
                isApiKeyIssue ? "text-red-700" : "text-blue-700"
              }`}
            >
              {isApiKeyIssue
                ? "Follow these steps to fix the API key error:"
                : "To see providers on an interactive map:"}
            </p>
            <ol
              className={`text-xs space-y-1 text-left ${
                isApiKeyIssue ? "text-red-600" : "text-blue-600"
              }`}
            >
              <li>
                1. Go to{" "}
                <a
                  href="https://console.cloud.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Google Cloud Console
                </a>
              </li>
              <li>
                2. Create/select a project and enable "Maps JavaScript API"
              </li>
              <li>3. Create an API key with proper restrictions</li>
              <li>4. Add billing information (required for Maps API)</li>
              <li>
                5. Update your .env.local: VITE_GOOGLE_MAPS_API_KEY=your_key
              </li>
              <li>6. Set VITE_ENABLE_GOOGLE_MAPS=true</li>
              <li>7. Restart your development server</li>
            </ol>
            {isApiKeyIssue && (
              <div className="mt-3 p-2 bg-red-100 rounded text-xs text-red-800">
                <strong>Common issues:</strong> Invalid key format, API not
                enabled, billing not set up, domain restrictions
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        {isLoading && (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
              <p className="text-sm text-gray-600">
                Loading interactive map...
              </p>
            </div>
          </div>
        )}

        <div
          ref={mapRef}
          style={{
            height: height,
            width: "100%",
            display: isLoading ? "none" : "block",
          }}
        />

        {/* Map Controls */}
        {map && !isLoading && (
          <div className="absolute top-4 right-4 space-y-2">
            <Button
              size="sm"
              variant="secondary"
              className="bg-white/90 backdrop-blur-sm shadow-lg"
              onClick={() => {
                if (navigator.geolocation) {
                  navigator.geolocation.getCurrentPosition((position) => {
                    const userLocation = {
                      lat: position.coords.latitude,
                      lng: position.coords.longitude,
                    };
                    map.setCenter(userLocation);
                    map.setZoom(15);

                    // Add user location marker
                    new google.maps.Marker({
                      position: userLocation,
                      map: map,
                      title: "Your Location",
                      icon: {
                        path: google.maps.SymbolPath.CIRCLE,
                        fillColor: "#4285f4",
                        fillOpacity: 1,
                        strokeColor: "#ffffff",
                        strokeWeight: 2,
                        scale: 8,
                      },
                    });
                  });
                }
              }}
            >
              <Navigation className="w-4 h-4 mr-2" />
              My Location
            </Button>
          </div>
        )}

        {/* Legend */}
        {map && !isLoading && (
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <h4 className="font-medium text-sm mb-2">Map Legend</h4>
            <div className="space-y-1 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>Emergency Services</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                <span>Hospitals</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                <span>Pharmacies</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-cyan-600 rounded-full"></div>
                <span>Verified Providers</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default GoogleMap;
