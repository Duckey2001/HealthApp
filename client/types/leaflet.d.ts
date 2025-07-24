declare global {
  interface Window {
    L: any;
    bookHealthcareProvider?: (providerId: number) => void;
    getDirectionsTo?: (lat: number, lng: number) => void;
    callProvider?: (phone: string) => void;
  }
}

declare module 'leaflet' {
  namespace Control {
    class Layers extends Control {
      constructor(baseLayers?: any, overlays?: any, options?: any);
    }
  }
  
  namespace Routing {
    interface RoutingControlOptions {
      waypoints: LatLng[];
      routeWhileDragging?: boolean;
      addWaypoints?: boolean;
      createMarker?: (i: number, waypoint: any, n: number) => Marker | null;
      lineOptions?: {
        styles: Array<{ color: string; weight: number; opacity: number }>;
      };
    }
    
    function control(options: RoutingControlOptions): Control;
  }
}

export {};
