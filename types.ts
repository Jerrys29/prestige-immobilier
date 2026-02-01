
export interface Property {
  id: string;
  title: string;
  type: 'Apartment' | 'House' | 'Villa' | 'Loft' | 'Penthouse';
  status: 'sale' | 'rent';
  price: number;
  location: string;
  city: string;
  zipCode: string;
  surface: number;
  rooms: number;
  bedrooms: number;
  bathrooms: number;
  landSurface?: number;
  description: string;
  features: string[];
  images: string[];
  exclusive: boolean;
  new: boolean;
  ref: string;
  coordinates: [number, number];
  energyClass: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
  gesClass: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
  agent: {
    name: string;
    role: string;
    photo: string;
    phone: string;
  };
}

export type TransactionType = 'buy' | 'rent';
