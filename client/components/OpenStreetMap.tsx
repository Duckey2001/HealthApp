import { useEffect, useRef, useState } from "react";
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
  // Convert mock coordinates (0-100) to lat/lng around Maseru
  const lat = DEFAULT_CENTER.lat + (mockCoords.y - 50) * 0.008; // ~900m per unit
  const lng = DEFAULT_CENTER.lng + (mockCoords.x - 50) * 0.012; // ~900m per unit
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
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [markers, setMarkers] = useState<any[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Initialize OpenStreetMap with Leaflet
  useEffect(() => {
    if (!mapRef.current) {
      setIsLoading(false);
      return;
    }

    // Load Leaflet dynamically
    const loadLeaflet = async () => {
      try {
        setIsLoading(true);
        
        // Add Leaflet CSS
        if (!document.getElementById('leaflet-css')) {
          const link = document.createElement('link');
          link.id = 'leaflet-css';
          link.rel = 'stylesheet';
          link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
          document.head.appendChild(link);
        }

        // Load Leaflet JavaScript
        if (!(window as any).L) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }

        const L = (window as any).L;

        // Initialize map
        const mapInstance = L.map(mapRef.current, {
          center: [center.lat, center.lng],
          zoom: zoom,
          zoomControl: true,
          attributionControl: true,
        });

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 18,
        }).addTo(mapInstance);

        // Add custom styles for healthcare focus
        const style = document.createElement('style');
        style.textContent = `
          .leaflet-popup-content-wrapper {
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
          }
          .leaflet-popup-content {
            margin: 16px;
            font-family: system-ui, -apple-system, sans-serif;
          }
          .healthcare-marker {
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          }
        `;
        document.head.appendChild(style);

        setMap(mapInstance);
        setIsLoading(false);
        setError(null);

      } catch (err) {
        console.error('Error loading OpenStreetMap:', err);
        setError('Failed to load map. Please check your internet connection.');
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

  // Add markers for providers
  useEffect(() => {
    if (!map || !providers.length) return;

    const L = (window as any).L;
    
    // Clear existing markers
    markers.forEach((marker) => map.removeLayer(marker));
    setMarkers([]);

    const newMarkers: any[] = [];

    providers.forEach((provider) => {
      // Convert mock coordinates to real lat/lng
      const position = provider.lat && provider.lng
        ? [provider.lat, provider.lng]
        : (() => {
            const coords = convertMockToLatLng(provider.coordinates);
            return [coords.lat, coords.lng];
          })();

      // Create custom marker based on provider type
      const getMarkerColor = (provider: Provider) => {
        if (provider.isEmergency) return '#ef4444'; // red
        if (provider.type === 'Hospital') return '#059669'; // green
        if (provider.type === 'Pharmacy') return '#7c3aed'; // purple
        if (provider.verified) return '#0891b2'; // cyan
        return '#3b82f6'; // blue
      };

      const getMarkerIcon = (provider: Provider) => {
        const color = getMarkerColor(provider);
        const size = provider.isEmergency ? 20 : 16;
        
        return L.divIcon({
          className: 'healthcare-marker',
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
              font-size: ${size/2}px;
            ">
              ${provider.type === 'Hospital' ? '🏥' : 
                provider.type === 'Pharmacy' ? '💊' : 
                provider.type === 'Clinic' ? '🏥' : '❤️'}
            </div>
          `,
          iconSize: [size + 6, size + 6],
          iconAnchor: [(size + 6)/2, (size + 6)/2],
        });
      };

      const marker = L.marker(position, {
        icon: getMarkerIcon(provider),
        title: provider.name,
      }).addTo(map);

      // Create popup content
      const popupContent = `
        <div style="max-width: 280px; font-size: 14px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            <span style="font-size: 20px;">${
              provider.type === 'Hospital' ? '🏥' : 
              provider.type === 'Pharmacy' ? '💊' : 
              provider.type === 'Clinic' ? '🏥' : '❤️'
            }</span>
            <div>
              <h3 style="margin: 0; font-size: 16px; font-weight: 600; color: #1f2937;">
                ${provider.name}
                ${provider.verified ? '<span style="color: #059669; font-size: 12px; margin-left: 4px;">✓</span>' : ''}
              </h3>
              <p style="margin: 0; font-size: 12px; color: #6b7280;">${provider.type}</p>
            </div>
          </div>
          
          <div style="display: flex; gap: 6px; margin-bottom: 8px; flex-wrap: wrap;">
            <span style="background: ${provider.status === 'Open' ? '#dcfce7' : '#fee2e2'}; 
                         color: ${provider.status === 'Open' ? '#166534' : '#991b1b'}; 
                         padding: 2px 6px; border-radius: 4px; font-size: 11px;">
              ${provider.status}
            </span>
            ${provider.is24x7 ? '<span style="background: #dbeafe; color: #1e40af; padding: 2px 6px; border-radius: 4px; font-size: 11px;">24/7</span>' : ''}
            ${provider.isEmergency ? '<span style="background: #fee2e2; color: #991b1b; padding: 2px 6px; border-radius: 4px; font-size: 11px;">Emergency</span>' : ''}
            ${provider.covidTesting ? '<span style="background: #f0f9ff; color: #0369a1; padding: 2px 6px; border-radius: 4px; font-size: 11px;">COVID Testing</span>' : ''}
          </div>
          
          <div style="font-size: 12px; color: #6b7280; margin-bottom: 8px; line-height: 1.4;">
            <div style="display: flex; align-items: center; margin-bottom: 2px;">
              <span style="margin-right: 4px;">⭐</span>
              ${provider.rating} (${provider.reviews} reviews)
            </div>
            <div style="display: flex; align-items: center; margin-bottom: 2px;">
              <span style="margin-right: 4px;">⏰</span>
              Wait: ${provider.waitTime}
            </div>
            <div style="display: flex; align-items: center; margin-bottom: 2px;">
              <span style="margin-right: 4px;">📞</span>
              ${provider.phone}
            </div>
            <div style="display: flex; align-items: center; margin-bottom: 2px;">
              <span style="margin-right: 4px;">📍</span>
              ${provider.address}
            </div>
          </div>
          
          <div style="font-size: 11px; color: #9ca3af; margin-bottom: 8px;">
            Services: ${provider.services.slice(0, 3).join(', ')}${provider.services.length > 3 ? '...' : ''}
          </div>
          
          <div style="display: flex; gap: 6px;">
            <button onclick="window.bookProvider && window.bookProvider(${provider.id})" 
                    style="background: #3b82f6; color: white; border: none; padding: 6px 12px; border-radius: 6px; font-size: 12px; cursor: pointer; flex: 1;">
              Book Now
            </button>
            <button onclick="window.getDirections && window.getDirections(${position[0]}, ${position[1]})" 
                    style="background: #f3f4f6; color: #374151; border: 1px solid #d1d5db; padding: 6px 12px; border-radius: 6px; font-size: 12px; cursor: pointer;">
              Directions
            </button>
          </div>
          
          <div style="font-size: 10px; color: #9ca3af; margin-top: 6px; text-align: center;">
            Updated ${provider.lastUpdated}
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, {
        maxWidth: 300,
        closeButton: true,
        autoClose: false,
      });

      // Add click listener
      marker.on('click', () => {
        setSelectedProvider(provider);
        onProviderSelect?.(provider);
      });

      newMarkers.push(marker);
    });

    setMarkers(newMarkers);
  }, [map, providers, onProviderSelect]);

  // Handle directions and booking
  useEffect(() => {
    (window as any).getDirections = (lat: number, lng: number) => {
      const url = `https://www.openstreetmap.org/directions?from=&to=${lat},${lng}#map=${zoom}/${center.lat}/${center.lng}`;
      window.open(url, '_blank');
    };

    (window as any).bookProvider = (providerId: number) => {
      const provider = providers.find(p => p.id === providerId);
      if (provider) {
        setSelectedProvider(provider);
        onProviderSelect?.(provider);
      }
    };
  }, [providers, onProviderSelect, center, zoom]);

  // Locate user
  const locateUser = () => {
    if (!map) return;
    
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const L = (window as any).L;
          
          map.setView([latitude, longitude], 15);
          
          // Add user location marker
          L.marker([latitude, longitude], {
            icon: L.divIcon({
              className: 'user-location-marker',
              html: `
                <div style="
                  width: 16px;
                  height: 16px;
                  background-color: #3b82f6;
                  border-radius: 50%;
                  border: 3px solid white;
                  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
                  animation: pulse 2s infinite;
                "></div>
                <style>
                  @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.2); }
                    100% { transform: scale(1); }
                  }
                </style>
              `,
              iconSize: [22, 22],
              iconAnchor: [11, 11],
            }),
          }).addTo(map).bindPopup('Your Location');
        },
        (error) => {
          console.error('Geolocation error:', error);
        }
      );
    }
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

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
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`overflow-hidden ${isFullscreen ? 'fixed inset-4 z-50' : ''}`}>
      <CardContent className="p-0 relative">
        {isLoading && (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
              <p className="text-sm text-gray-600">
                Loading OpenStreetMap for Maseru, Lesotho...
              </p>
            </div>
          </div>
        )}

        <div
          ref={mapRef}
          style={{
            height: isFullscreen ? 'calc(100vh - 8rem)' : height,
            width: "100%",
            display: isLoading ? "none" : "block",
          }}
        />

        {/* Map Controls */}
        {map && !isLoading && (
          <div className="absolute top-4 right-4 space-y-2 z-10">
            <Button
              size="sm"
              variant="secondary"
              className="bg-white/90 backdrop-blur-sm shadow-lg"
              onClick={locateUser}
            >
              <Navigation className="w-4 h-4 mr-2" />
              My Location
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="bg-white/90 backdrop-blur-sm shadow-lg"
              onClick={toggleFullscreen}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </Button>
          </div>
        )}

        {/* Map Legend */}
        {map && !isLoading && (
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg z-10">
            <h4 className="font-medium text-sm mb-2">Healthcare Providers</h4>
            <div className="space-y-1 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <span>Emergency Services</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                <span>Hospitals</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
                <span>Pharmacies</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-cyan-600 rounded-full"></div>
                <span>Verified Providers</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                <span>Other Clinics</span>
              </div>
            </div>
            <div className="mt-2 pt-2 border-t text-xs text-gray-500">
              <MapPin className="w-3 h-3 inline mr-1" />
              Centered on Maseru, Lesotho
            </div>
          </div>
        )}

        {/* Provider Info Panel */}
        {selectedProvider && (
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-sm z-10">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-sm">{selectedProvider.name}</h4>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                onClick={() => setSelectedProvider(null)}
              >
                ×
              </Button>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {selectedProvider.type}
                </Badge>
                <Badge
                  variant={selectedProvider.status === 'Open' ? 'default' : 'secondary'}
                  className="text-xs"
                >
                  {selectedProvider.status}
                </Badge>
              </div>
              <p className="text-gray-600">
                <Star className="w-3 h-3 inline mr-1" />
                {selectedProvider.rating} • {selectedProvider.waitTime} wait
              </p>
              <p className="text-gray-600">
                <MapPin className="w-3 h-3 inline mr-1" />
                {selectedProvider.distance} away
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default OpenStreetMap;
