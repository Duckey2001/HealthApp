import { useEffect, useRef, useState, useCallback } from "react";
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
  Maximize2,
  Minimize2,
  Layers,
  Target,
  Route,
  Calendar,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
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
  lat?: number;
  lng?: number;
}

interface OpenStreetMapProps {
  providers: Provider[];
  onProviderSelect?: (provider: Provider | null) => void;
  center?: { lat: number; lng: number };
  zoom?: number;
  height?: string;
}

// Default center to Maseru, Lesotho
const DEFAULT_CENTER = { lat: -29.626, lng: 28.247 };
const DEFAULT_ZOOM = 12;

// Convert mock coordinates to real lat/lng around Maseru
const convertMockToLatLng = (mockCoords: { x: number; y: number }) => {
  const lat = DEFAULT_CENTER.lat + (mockCoords.y - 50) * 0.008;
  const lng = DEFAULT_CENTER.lng + (mockCoords.x - 50) * 0.012;
  return { lat, lng };
};

export function OpenStreetMap({
  providers,
  onProviderSelect,
  center = DEFAULT_CENTER,
  zoom = DEFAULT_ZOOM,
  height = "600px",
}: OpenStreetMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);
  const [L, setL] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [markers, setMarkers] = useState<any[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(
    null,
  );
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [userMarker, setUserMarker] = useState<any>(null);
  const [routeControl, setRouteControl] = useState<any>(null);
  const [currentLayer, setCurrentLayer] = useState<"osm" | "satellite">("osm");
  const [baseLayers, setBaseLayers] = useState<{ [key: string]: any }>({});

  // Initialize Leaflet and OpenStreetMap
  useEffect(() => {
    if (!mapRef.current) {
      setIsLoading(false);
      return;
    }

    const loadLeaflet = async () => {
      try {
        setIsLoading(true);

        // Add Leaflet CSS if not already present
        if (!document.getElementById("leaflet-css")) {
          const link = document.createElement("link");
          link.id = "leaflet-css";
          link.rel = "stylesheet";
          link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
          link.integrity =
            "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
          link.crossOrigin = "";
          document.head.appendChild(link);
        }

        // Load Leaflet Routing Machine CSS
        if (!document.getElementById("leaflet-routing-css")) {
          const routingLink = document.createElement("link");
          routingLink.id = "leaflet-routing-css";
          routingLink.rel = "stylesheet";
          routingLink.href =
            "https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.css";
          document.head.appendChild(routingLink);
        }

        // Load Leaflet JavaScript
        if (!(window as any).L) {
          await new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
            script.integrity =
              "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
            script.crossOrigin = "";
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }

        // Load Leaflet Routing Machine
        if (!(window as any).L.Routing) {
          await new Promise((resolve, reject) => {
            const routingScript = document.createElement("script");
            routingScript.src =
              "https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.js";
            routingScript.onload = resolve;
            routingScript.onerror = reject;
            document.head.appendChild(routingScript);
          });
        }

        const LeafletLib = (window as any).L;
        setL(LeafletLib);

        // Initialize map
        const mapInstance = LeafletLib.map(mapRef.current, {
          center: [center.lat, center.lng],
          zoom: zoom,
          zoomControl: false, // We'll add custom controls
          attributionControl: true,
          preferCanvas: true,
        });

        // Add base layers
        const osmLayer = LeafletLib.tileLayer(
          "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18,
            id: "osm",
          },
        );

        const satelliteLayer = LeafletLib.tileLayer(
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          {
            attribution:
              "Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community",
            maxZoom: 18,
            id: "satellite",
          },
        );

        const layers = {
          OpenStreetMap: osmLayer,
          Satellite: satelliteLayer,
        };

        setBaseLayers(layers);
        osmLayer.addTo(mapInstance);

        // Add layer control
        LeafletLib.control.layers(layers).addTo(mapInstance);

        // Add custom zoom control
        LeafletLib.control
          .zoom({
            position: "bottomright",
          })
          .addTo(mapInstance);

        // Add scale control
        LeafletLib.control
          .scale({
            position: "bottomleft",
          })
          .addTo(mapInstance);

        // Add custom styles for healthcare focus
        const style = document.createElement("style");
        style.id = "leaflet-healthcare-styles";
        if (!document.getElementById("leaflet-healthcare-styles")) {
          style.textContent = `
            .leaflet-popup-content-wrapper {
              border-radius: 12px;
              box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
              background: white;
            }
            .leaflet-popup-content {
              margin: 16px;
              font-family: system-ui, -apple-system, sans-serif;
              line-height: 1.4;
            }
            .leaflet-popup-tip {
              background: white;
              border: none;
              box-shadow: 0 3px 14px rgba(0, 0, 0, 0.15);
            }
            .healthcare-marker {
              border-radius: 50%;
              border: 3px solid white;
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
              transition: all 0.3s ease;
              cursor: pointer;
            }
            .healthcare-marker:hover {
              transform: scale(1.1);
              box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
            }
            .user-location-marker {
              border-radius: 50%;
              animation: pulse 2s infinite;
            }
            @keyframes pulse {
              0% { 
                transform: scale(1);
                box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
              }
              70% {
                transform: scale(1.05);
                box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
              }
              100% {
                transform: scale(1);
                box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
              }
            }
            .leaflet-control-layers {
              background: rgba(255, 255, 255, 0.95);
              backdrop-filter: blur(8px);
              border-radius: 8px;
              border: none;
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
            .leaflet-control-zoom {
              background: rgba(255, 255, 255, 0.95);
              backdrop-filter: blur(8px);
              border-radius: 8px;
              border: none;
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
            .leaflet-control-zoom a {
              background: transparent;
              border: none;
              color: #374151;
              font-weight: bold;
            }
            .leaflet-control-zoom a:hover {
              background: rgba(59, 130, 246, 0.1);
              color: #3b82f6;
            }
          `;
          document.head.appendChild(style);
        }

        setMap(mapInstance);
        setIsLoading(false);
        setError(null);
      } catch (err) {
        console.error("Error loading Leaflet:", err);
        setError("Failed to load map. Please check your internet connection.");
        setIsLoading(false);
      }
    };

    loadLeaflet();

    return () => {
      if (map) {
        map.remove();
      }
    };
  }, [center.lat, center.lng, zoom]);

  // Create custom markers
  const createCustomMarker = useCallback(
    (provider: Provider) => {
      if (!L) return null;

      const getMarkerColor = (provider: Provider) => {
        if (provider.isEmergency) return "#ef4444";
        if (provider.type === "Hospital") return "#059669";
        if (provider.type === "Pharmacy") return "#7c3aed";
        if (provider.verified) return "#0891b2";
        return "#3b82f6";
      };

      const getProviderEmoji = (provider: Provider) => {
        switch (provider.type) {
          case "Hospital":
            return "🏥";
          case "Pharmacy":
            return "💊";
          case "Clinic":
            return "🏥";
          default:
            return "❤️";
        }
      };

      const color = getMarkerColor(provider);
      const size = provider.isEmergency ? 24 : 20;
      const emoji = getProviderEmoji(provider);

      return L.divIcon({
        className: "healthcare-marker",
        html: `
        <div style="
          width: ${size}px;
          height: ${size}px;
          background-color: ${color};
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: ${size * 0.6}px;
          position: relative;
        ">
          ${emoji}
          ${provider.verified ? '<div style="position: absolute; top: -2px; right: -2px; width: 8px; height: 8px; background: #10b981; border: 2px solid white; border-radius: 50%;"></div>' : ""}
        </div>
      `,
        iconSize: [size + 6, size + 6],
        iconAnchor: [(size + 6) / 2, (size + 6) / 2],
        popupAnchor: [0, -(size + 6) / 2],
      });
    },
    [L],
  );

  // Create popup content
  const createPopupContent = useCallback((provider: Provider) => {
    return `
      <div style="max-width: 300px; font-size: 14px; font-family: system-ui;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
          <span style="font-size: 24px;">${
            provider.type === "Hospital"
              ? "🏥"
              : provider.type === "Pharmacy"
                ? "💊"
                : provider.type === "Clinic"
                  ? "🏥"
                  : "❤️"
          }</span>
          <div style="flex: 1;">
            <h3 style="margin: 0; font-size: 18px; font-weight: 700; color: #1f2937; line-height: 1.2;">
              ${provider.name}
              ${provider.verified ? '<span style="color: #10b981; font-size: 14px; margin-left: 4px;">✓</span>' : ""}
            </h3>
            <p style="margin: 0; font-size: 13px; color: #6b7280; font-weight: 500;">${provider.type}</p>
          </div>
        </div>
        
        <div style="display: flex; gap: 8px; margin-bottom: 12px; flex-wrap: wrap;">
          <span style="background: ${provider.status === "Open" ? "#dcfce7" : provider.status === "Busy" ? "#fef3c7" : "#fee2e2"}; 
                       color: ${provider.status === "Open" ? "#166534" : provider.status === "Busy" ? "#92400e" : "#991b1b"}; 
                       padding: 4px 8px; border-radius: 6px; font-size: 12px; font-weight: 600;">
            ${provider.status}
          </span>
          ${provider.is24x7 ? '<span style="background: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 6px; font-size: 12px; font-weight: 600;">24/7</span>' : ""}
          ${provider.isEmergency ? '<span style="background: #fee2e2; color: #991b1b; padding: 4px 8px; border-radius: 6px; font-size: 12px; font-weight: 600;">Emergency</span>' : ""}
          ${provider.covidTesting ? '<span style="background: #f0f9ff; color: #0369a1; padding: 4px 8px; border-radius: 6px; font-size: 12px; font-weight: 600;">COVID-19</span>' : ""}
        </div>
        
        <div style="background: #f9fafb; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 13px;">
            <div style="display: flex; align-items: center; color: #374151;">
              <span style="margin-right: 6px;">⭐</span>
              <strong>${provider.rating}</strong> (${provider.reviews})
            </div>
            <div style="display: flex; align-items: center; color: #374151;">
              <span style="margin-right: 6px;">⏰</span>
              ${provider.waitTime}
            </div>
            <div style="display: flex; align-items: center; color: #374151;">
              <span style="margin-right: 6px;">📞</span>
              ${provider.phone}
            </div>
            <div style="display: flex; align-items: center; color: #374151;">
              <span style="margin-right: 6px;">📍</span>
              ${provider.distance}
            </div>
          </div>
        </div>
        
        <div style="margin-bottom: 12px;">
          <p style="font-size: 12px; color: #6b7280; margin: 0 0 6px 0; font-weight: 600;">Services:</p>
          <div style="font-size: 12px; color: #374151; line-height: 1.4;">
            ${provider.services.slice(0, 4).join(" • ")}${provider.services.length > 4 ? " • +" + (provider.services.length - 4) + " more" : ""}
          </div>
        </div>
        
        <div style="display: flex; gap: 8px; margin-bottom: 8px;">
          <button onclick="window.bookHealthcareProvider && window.bookHealthcareProvider(${provider.id})" 
                  style="background: linear-gradient(135deg, #3b82f6, #1d4ed8); color: white; border: none; padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; flex: 1; transition: all 0.2s;">
            📅 Book Now
          </button>
          <button onclick="window.callProvider && window.callProvider('${provider.phone}')" 
                  style="background: #10b981; color: white; border: none; padding: 8px 12px; border-radius: 8px; font-size: 13px; cursor: pointer;">
            📞
          </button>
          <button onclick="window.getDirectionsTo && window.getDirectionsTo(${provider.lat || convertMockToLatLng(provider.coordinates).lat}, ${provider.lng || convertMockToLatLng(provider.coordinates).lng})" 
                  style="background: #f59e0b; color: white; border: none; padding: 8px 12px; border-radius: 8px; font-size: 13px; cursor: pointer;">
            🧭
          </button>
        </div>
        
        <div style="font-size: 11px; color: #9ca3af; text-align: center; border-top: 1px solid #e5e7eb; padding-top: 8px;">
          Last updated ${provider.lastUpdated}
        </div>
      </div>
    `;
  }, []);

  // Add markers for providers
  useEffect(() => {
    if (!map || !L || !providers.length) return;

    // Clear existing markers
    markers.forEach((marker) => map.removeLayer(marker));
    setMarkers([]);

    const newMarkers: any[] = [];

    providers.forEach((provider) => {
      const position =
        provider.lat && provider.lng
          ? [provider.lat, provider.lng]
          : (() => {
              const coords = convertMockToLatLng(provider.coordinates);
              return [coords.lat, coords.lng];
            })();

      const marker = L.marker(position, {
        icon: createCustomMarker(provider),
        title: provider.name,
        riseOnHover: true,
      }).addTo(map);

      const popupContent = createPopupContent(provider);

      marker.bindPopup(popupContent, {
        maxWidth: 320,
        className: "healthcare-popup",
        closeButton: true,
        autoClose: false,
        keepInView: true,
        offset: [0, -10],
      });

      // Add click listener
      marker.on("click", () => {
        setSelectedProvider(provider);
        onProviderSelect?.(provider);
        map.setView(position, Math.max(map.getZoom(), 14), {
          animate: true,
          duration: 0.5,
        });
      });

      // Add hover effects
      marker.on("mouseover", function () {
        this.openPopup();
      });

      newMarkers.push(marker);
    });

    setMarkers(newMarkers);

    // Fit map to show all markers if providers exist
    if (newMarkers.length > 0) {
      const group = new L.featureGroup(newMarkers);
      map.fitBounds(group.getBounds().pad(0.1), {
        maxZoom: 15,
        animate: true,
        duration: 1,
      });
    }
  }, [
    map,
    L,
    providers,
    onProviderSelect,
    createCustomMarker,
    createPopupContent,
  ]);

  // Handle global functions for popup interactions
  useEffect(() => {
    (window as any).getDirectionsTo = (lat: number, lng: number) => {
      if (routeControl) {
        map.removeControl(routeControl);
      }

      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;

            const routing = L.Routing.control({
              waypoints: [L.latLng(userLat, userLng), L.latLng(lat, lng)],
              routeWhileDragging: true,
              addWaypoints: false,
              createMarker: function () {
                return null;
              }, // Don't create default markers
              lineOptions: {
                styles: [{ color: "#3b82f6", weight: 4, opacity: 0.8 }],
              },
            }).addTo(map);

            setRouteControl(routing);
          },
          () => {
            // Fallback to map center if geolocation fails
            const routing = L.Routing.control({
              waypoints: [L.latLng(center.lat, center.lng), L.latLng(lat, lng)],
              routeWhileDragging: true,
              addWaypoints: false,
              createMarker: function () {
                return null;
              },
              lineOptions: {
                styles: [{ color: "#3b82f6", weight: 4, opacity: 0.8 }],
              },
            }).addTo(map);

            setRouteControl(routing);
          },
        );
      } else {
        // Open in external map if no geolocation
        const url = `https://www.openstreetmap.org/directions?from=&to=${lat},${lng}#map=${map.getZoom()}/${lat}/${lng}`;
        window.open(url, "_blank");
      }
    };

    (window as any).bookHealthcareProvider = (providerId: number) => {
      const provider = providers.find((p) => p.id === providerId);
      if (provider) {
        setSelectedProvider(provider);
        onProviderSelect?.(provider);
        // You can trigger booking modal here
        console.log("Booking provider:", provider.name);
      }
    };

    (window as any).callProvider = (phone: string) => {
      window.location.href = `tel:${phone}`;
    };

    return () => {
      delete (window as any).getDirectionsTo;
      delete (window as any).bookHealthcareProvider;
      delete (window as any).callProvider;
    };
  }, [map, L, providers, onProviderSelect, center, routeControl]);

  // Locate user
  const locateUser = useCallback(() => {
    if (!map || !L) return;

    if ("geolocation" in navigator) {
      setIsLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;

          // Remove existing user marker
          if (userMarker) {
            map.removeLayer(userMarker);
          }

          // Create user location marker
          const newUserMarker = L.marker([latitude, longitude], {
            icon: L.divIcon({
              className: "user-location-marker",
              html: `
                <div style="
                  width: 20px;
                  height: 20px;
                  background-color: #3b82f6;
                  border-radius: 50%;
                  border: 4px solid white;
                  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
                "></div>
              `,
              iconSize: [28, 28],
              iconAnchor: [14, 14],
            }),
          }).addTo(map);

          newUserMarker.bindPopup("📍 Your Current Location", {
            offset: [0, -20],
          });

          setUserMarker(newUserMarker);
          map.setView([latitude, longitude], 15, {
            animate: true,
            duration: 1,
          });
          setIsLoading(false);
        },
        (error) => {
          console.error("Geolocation error:", error);
          setError(
            "Unable to get your location. Please check your browser settings.",
          );
          setIsLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        },
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
  }, [map, L, userMarker]);

  // Toggle fullscreen
  const toggleFullscreen = useCallback(() => {
    setIsFullscreen(!isFullscreen);
    // Trigger map resize after fullscreen toggle
    setTimeout(() => {
      if (map) {
        map.invalidateSize();
      }
    }, 100);
  }, [isFullscreen, map]);

  // Clear route
  const clearRoute = useCallback(() => {
    if (routeControl && map) {
      map.removeControl(routeControl);
      setRouteControl(null);
    }
  }, [routeControl, map]);

  // Reset map view
  const resetView = useCallback(() => {
    if (map) {
      map.setView([center.lat, center.lng], zoom, {
        animate: true,
        duration: 1,
      });
      clearRoute();
    }
  }, [map, center, zoom, clearRoute]);

  // Error state
  if (error) {
    return (
      <Card className="h-full min-h-[400px]">
        <CardContent className="flex flex-col items-center justify-center h-full p-8 text-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-red-100">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold mb-2 text-red-900">
            Map Loading Error
          </h3>
          <p className="mb-4 max-w-md text-red-600">{error}</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Retry Loading Map
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className={`overflow-hidden transition-all duration-300 ${isFullscreen ? "fixed inset-4 z-50 shadow-2xl" : ""}`}
    >
      <CardContent className="p-0 relative">
        {isLoading && (
          <div className="flex items-center justify-center h-96 bg-gradient-to-br from-blue-50 to-indigo-50">
            <div className="text-center">
              <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto mb-4" />
              <p className="text-sm text-gray-600 font-medium">
                Loading interactive map...
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Powered by Leaflet.js & OpenStreetMap
              </p>
            </div>
          </div>
        )}

        <div
          ref={mapRef}
          style={{
            height: isFullscreen ? "calc(100vh - 8rem)" : height,
            width: "100%",
            display: isLoading ? "none" : "block",
          }}
        />

        {/* Enhanced Map Controls */}
        {map && !isLoading && (
          <div className="absolute top-4 right-4 space-y-2 z-[1000]">
            <div className="bg-white/95 backdrop-blur-sm rounded-lg p-2 shadow-lg">
              <div className="flex flex-col space-y-2">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0"
                  onClick={locateUser}
                  title="Find my location"
                >
                  <Target className="w-4 h-4" />
                </Button>

                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0"
                  onClick={toggleFullscreen}
                  title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </Button>

                {routeControl && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={clearRoute}
                    title="Clear route"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}

                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0"
                  onClick={resetView}
                  title="Reset view"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Map Legend */}
        {map && !isLoading && (
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg z-[1000] max-w-xs">
            <h4 className="font-semibold text-sm mb-3 flex items-center">
              <Heart className="w-4 h-4 mr-2 text-red-500" />
              Healthcare Providers
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
                  🚨
                </div>
                <span className="font-medium">Emergency Services</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-600 rounded-full flex items-center justify-center text-white text-xs">
                  🏥
                </div>
                <span>Hospitals</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs">
                  💊
                </div>
                <span>Pharmacies</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-cyan-600 rounded-full flex items-center justify-center text-white text-xs">
                  ✓
                </div>
                <span>Verified Providers</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500 flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              <span>Maseru, Lesotho</span>
            </div>
            <div className="text-xs text-gray-400 mt-1">
              📡 Real-time data • 🗺️ OpenStreetMap
            </div>
          </div>
        )}

        {/* Enhanced Provider Info Panel */}
        {selectedProvider && (
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-sm z-[1000]">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">
                    {selectedProvider.name}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {selectedProvider.type}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                onClick={() => setSelectedProvider(null)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className={`text-xs ${selectedProvider.status === "Open" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                >
                  {selectedProvider.status}
                </Badge>
                {selectedProvider.verified && (
                  <Badge
                    variant="outline"
                    className="text-xs bg-blue-50 text-blue-700"
                  >
                    <Shield className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center text-gray-600">
                  <Star className="w-3 h-3 mr-1 text-yellow-500" />
                  {selectedProvider.rating}
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="w-3 h-3 mr-1" />
                  {selectedProvider.waitTime}
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="w-3 h-3 mr-1" />
                  Call
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-3 h-3 mr-1" />
                  {selectedProvider.distance}
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs text-gray-500 mb-1">Quick Actions:</p>
                <div className="flex space-x-1">
                  <Button size="sm" className="h-6 text-xs flex-1">
                    <Calendar className="w-3 h-3 mr-1" />
                    Book
                  </Button>
                  <Button variant="outline" size="sm" className="h-6 text-xs">
                    <Route className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default OpenStreetMap;
