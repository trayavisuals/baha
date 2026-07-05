export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'food' | 'beverage';
  price: number; // in INR
  image: string;
  popular: boolean;
  options?: {
    name: string;
    choices: string[];
    selected?: string;
  }[];
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: 'indoor' | 'outdoor' | 'counter';
  specialRequests?: string;
  status: 'confirmed' | 'pending';
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}
