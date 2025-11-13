import { Driver, Location, Taxi } from '../types';

export const casablancaLocations: Location[] = [
  {
    id: '1',
    name: 'Aéroport Mohammed V',
    latitude: 33.3675,
    longitude: -7.58
  },
  {
    id: '2',
    name: 'Gare Casa-Voyageurs',
    latitude: 33.5731,
    longitude: -7.5898
  },
  {
    id: '3',
    name: 'Morocco Mall',
    latitude: 33.5736,
    longitude: -7.6875
  },
  {
    id: '4',
    name: 'Twin Center',
    latitude: 33.5725,
    longitude: -7.6328
  },
  {
    id: '5',
    name: 'Marina de Casablanca',
    latitude: 33.5978,
    longitude: -7.62
  },
  {
    id: '6',
    name: 'Mosquée Hassan II',
    latitude: 33.6089,
    longitude: -7.6328
  },
  {
    id: '7',
    name: 'Quartier des Habous',
    latitude: 33.5653,
    longitude: -7.6308
  },
  {
    id: '8',
    name: 'Ain Diab',
    latitude: 33.5917,
    longitude: -7.6708
  },
  {
    id: '9',
    name: 'Boulevard Zerktouni',
    latitude: 33.5731,
    longitude: -7.6328
  },
  {
    id: '10',
    name: 'Marché Central',
    latitude: 33.5911,
    longitude: -7.6167
  }
];

export const generateTaxis = (count: number = 8): Taxi[] => {
  const centerLat = 33.5731;
  const centerLon = -7.5898;
  const radius = 0.05; // ~5km radius

  return Array.from({ length: count }, (_, i) => ({
    id: `taxi-${i}`,
    latitude: centerLat + (Math.random() - 0.5) * radius,
    longitude: centerLon + (Math.random() - 0.5) * radius,
    available: Math.random() > 0.3 // 70% de disponibilité
  }));
};

export const drivers: Driver[] = [
  {
    id: '1',
    name: 'Mohammed',
    rating: 4.8,
    photo: '👨🏽',
    carModel: 'Dacia Logan',
    licensePlate: 'A 1234'
  },
  {
    id: '2',
    name: 'Hassan',
    rating: 4.9,
    photo: '👨🏼',
    carModel: 'Dacia Logan',
    licensePlate: 'B 5678'
  },
  {
    id: '3',
    name: 'Fatima',
    rating: 4.7,
    photo: '👩🏽',
    carModel: 'Dacia Logan',
    licensePlate: 'C 9012'
  }
];