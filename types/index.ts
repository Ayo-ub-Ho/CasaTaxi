export interface Location {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
}

export interface Taxi {
  id: string;
  latitude: number;
  longitude: number;
  available: boolean;
}

export interface Ride {
  id: string;
  startLocation: Location;
  endLocation: Location;
  distance: number;
  price: number;
  duration: number;
  date: string;
  isNight: boolean;
  status: 'completed' | 'cancelled';
}

export interface Driver {
  id: string;
  name: string;
  rating: number;
  photo: string;
  carModel: string;
  licensePlate: string;
}