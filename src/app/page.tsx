"use client";

import { useState, useMemo } from "react";
import { Map, Grid3x3 } from "lucide-react";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import PropertyGrid from "@/components/PropertyGrid";
import MapView from "@/components/MapView";
import { Button } from "@/components/ui/button";
import { mockProperties } from "@/data/mockProperties";
import { FilterState, Property } from "@/types/property";

export default function Page() {
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [filters, setFilters] = useState<FilterState>({
    dateRange: { from: undefined, to: undefined },
    priceRange: [0, 1000],
    propertyTypes: [],
    amenities: [],
    guests: 1,
  });

  // Filter properties based on current filters
  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // Price filter
      if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) {
        return false;
      }

      // Property type filter
      if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(property.type)) {
        return false;
      }

      // Amenities filter
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every((amenity) =>
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <FilterBar filters={filters} onFiltersChange={setFilters} />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* View Toggle */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold">
              {filteredProperties.length} {filteredProperties.length === 1 ? "stay" : "stays"}
            </h2>
            <p className="text-gray-600 mt-1">
              Book unique places to stay and things to do
            </p>
          </div>

          <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              className={`rounded-full ${viewMode === "grid" ? "bg-white shadow-sm" : ""}`}
              onClick={() => setViewMode("grid")}
            >
              <Grid3x3 className="h-4 w-4 mr-2" />
              Grid
            </Button>
            <Button
              variant={viewMode === "map" ? "default" : "ghost"}
              size="sm"
              className={`rounded-full ${viewMode === "map" ? "bg-white shadow-sm" : ""}`}
              onClick={() => setViewMode("map")}
            >
              <Map className="h-4 w-4 mr-2" />
              Map
            </Button>
          </div>
        </div>

        {/* Content Area */}
        {viewMode === "grid" ? (
          <PropertyGrid properties={filteredProperties} />
        ) : (
          <div className="h-[calc(100vh-300px)] min-h-[600px]">
            <MapView properties={filteredProperties} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t mt-16 py-8 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Help Center</li>
                <li>Safety information</li>
                <li>Cancellation options</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Community</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Disaster relief</li>
                <li>Support refugees</li>
                <li>Combating discrimination</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Hosting</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Try hosting</li>
                <li>Protection for hosts</li>
                <li>Explore resources</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">About</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Newsroom</li>
                <li>Learn about features</li>
                <li>Careers</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
            <p>© 2024 StayFinder, Inc. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <span>Privacy</span>
              <span>Terms</span>
              <span>Sitemap</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}