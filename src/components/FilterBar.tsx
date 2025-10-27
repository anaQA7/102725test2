"use client";

import { useState } from "react";
import { SlidersHorizontal, DollarSign, Home, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FilterState } from "@/types/property";

interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const propertyTypes = ["House", "Apartment", "Villa", "Cabin", "Cottage"];
const amenitiesList = ["WiFi", "Pool", "Kitchen", "Parking", "Beach Access", "Hot Tub", "Gym", "Fireplace"];

export default function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handlePriceChange = (value: number[]) => {
    const newFilters = { ...localFilters, priceRange: [value[0], value[1]] as [number, number] };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handlePropertyTypeToggle = (type: string) => {
    const newTypes = localFilters.propertyTypes.includes(type)
      ? localFilters.propertyTypes.filter((t) => t !== type)
      : [...localFilters.propertyTypes, type];
    const newFilters = { ...localFilters, propertyTypes: newTypes };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleAmenityToggle = (amenity: string) => {
    const newAmenities = localFilters.amenities.includes(amenity)
      ? localFilters.amenities.filter((a) => a !== amenity)
      : [...localFilters.amenities, amenity];
    const newFilters = { ...localFilters, amenities: newAmenities };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  return (
    <div className="sticky top-20 z-40 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 py-4 overflow-x-auto">
          {/* Price Filter */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="rounded-full whitespace-nowrap">
                <DollarSign className="h-4 w-4 mr-2" />
                Price: ${localFilters.priceRange[0]} - ${localFilters.priceRange[1]}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-4">
                <h4 className="font-semibold">Price Range</h4>
                <div className="pt-4">
                  <Slider
                    min={0}
                    max={1000}
                    step={50}
                    value={localFilters.priceRange}
                    onValueChange={handlePriceChange}
                    className="w-full"
                  />
                  <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span>${localFilters.priceRange[0]}</span>
                    <span>${localFilters.priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Property Type Filter */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="rounded-full whitespace-nowrap">
                <Home className="h-4 w-4 mr-2" />
                Type
                {localFilters.propertyTypes.length > 0 && (
                  <span className="ml-1 bg-rose-500 text-white text-xs rounded-full px-2 py-0.5">
                    {localFilters.propertyTypes.length}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-4">
                <h4 className="font-semibold">Property Type</h4>
                <div className="space-y-3">
                  {propertyTypes.map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={type}
                        checked={localFilters.propertyTypes.includes(type)}
                        onCheckedChange={() => handlePropertyTypeToggle(type)}
                      />
                      <Label htmlFor={type} className="cursor-pointer">
                        {type}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Amenities Filter */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="rounded-full whitespace-nowrap">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Amenities
                {localFilters.amenities.length > 0 && (
                  <span className="ml-1 bg-rose-500 text-white text-xs rounded-full px-2 py-0.5">
                    {localFilters.amenities.length}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-4">
                <h4 className="font-semibold">Amenities</h4>
                <div className="grid grid-cols-2 gap-3">
                  {amenitiesList.map((amenity) => (
                    <div key={amenity} className="flex items-center space-x-2">
                      <Checkbox
                        id={amenity}
                        checked={localFilters.amenities.includes(amenity)}
                        onCheckedChange={() => handleAmenityToggle(amenity)}
                      />
                      <Label htmlFor={amenity} className="cursor-pointer text-sm">
                        {amenity}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Clear Filters */}
          {(localFilters.propertyTypes.length > 0 || localFilters.amenities.length > 0) && (
            <Button
              variant="ghost"
              className="rounded-full text-rose-500 hover:text-rose-600 hover:bg-rose-50"
              onClick={() => {
                const resetFilters = {
                  ...localFilters,
                  propertyTypes: [],
                  amenities: [],
                };
                setLocalFilters(resetFilters);
                onFiltersChange(resetFilters);
              }}
            >
              Clear all
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
