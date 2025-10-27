"use client";

import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import { Property } from "@/types/property";
import { Button } from "@/components/ui/button";

interface MapViewProps {
  properties: Property[];
  onPropertySelect?: (property: Property) => void;
}

export default function MapView({ properties, onPropertySelect }: MapViewProps) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Calculate map center based on properties
  const centerLat = properties.reduce((sum, p) => sum + p.coordinates.lat, 0) / properties.length || 39.8283;
  const centerLng = properties.reduce((sum, p) => sum + p.coordinates.lng, 0) / properties.length || -98.5795;

  return (
    <div className="relative w-full h-full bg-gray-100 rounded-xl overflow-hidden">
      {/* Map Background - Using a static map style */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/${centerLng},${centerLat},4,0/800x600@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw')`,
        }}
      />

      {/* Property Pins */}
      <div className="absolute inset-0">
        {properties.map((property, index) => {
          // Simple positioning based on coordinates (this is a simplified version)
          const x = ((property.coordinates.lng + 180) / 360) * 100;
          const y = ((90 - property.coordinates.lat) / 180) * 100;

          return (
            <button
              key={property.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110 ${
                selectedProperty?.id === property.id ? "z-20 scale-110" : "z-10"
              }`}
              style={{
                left: `${x}%`,
                top: `${y}%`,
              }}
              onClick={() => {
                setSelectedProperty(property);
                onPropertySelect?.(property);
              }}
            >
              <div
                className={`px-3 py-1.5 rounded-full font-semibold text-sm shadow-lg transition-colors ${
                  selectedProperty?.id === property.id
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-900 hover:bg-gray-900 hover:text-white"
                }`}
              >
                ${property.price}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Property Card */}
      {selectedProperty && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-xl shadow-2xl p-4 w-80 z-30">
          <button
            onClick={() => setSelectedProperty(null)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="flex gap-3">
            <img
              src={selectedProperty.images[0]}
              alt={selectedProperty.title}
              className="w-24 h-24 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h4 className="font-semibold text-sm line-clamp-1">{selectedProperty.title}</h4>
              <p className="text-xs text-gray-600 mt-1">{selectedProperty.location}</p>
              <div className="flex items-center gap-1 mt-2">
                <span className="text-xs">⭐ {selectedProperty.rating}</span>
                <span className="text-xs text-gray-600">({selectedProperty.reviewCount})</span>
              </div>
              <p className="font-semibold mt-2">
                ${selectedProperty.price} <span className="text-xs font-normal text-gray-600">night</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button size="icon" variant="secondary" className="bg-white shadow-md">
          <span className="text-xl">+</span>
        </Button>
        <Button size="icon" variant="secondary" className="bg-white shadow-md">
          <span className="text-xl">−</span>
        </Button>
      </div>

      {/* Map Type Toggle */}
      <div className="absolute bottom-6 right-6">
        <Button variant="secondary" className="bg-white shadow-md">
          <MapPin className="h-4 w-4 mr-2" />
          Satellite
        </Button>
      </div>
    </div>
  );
}
