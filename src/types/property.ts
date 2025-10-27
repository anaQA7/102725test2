export interface Property {
  id: string;
  title: string;
  type: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  host: {
    name: string;
    avatar: string;
    superhost: boolean;
  };
  beds: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
}

export interface FilterState {
  dateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
  priceRange: [number, number];
  propertyTypes: string[];
  amenities: string[];
  guests: number;
}
