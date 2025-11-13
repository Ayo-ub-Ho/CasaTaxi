// Formule Haversine pour calculer la distance entre deux points GPS
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371; // Rayon de la Terre en km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;
  return distance;
};

// Calcul du prix basé sur la distance et l'horaire
export const calculatePrice = (distance: number, isNight: boolean): number => {
  const basePrice = 7.50; // Prix de prise en charge
  const ratePerKm = isNight ? 2.00 : 1.50;
  const price = basePrice + (distance * ratePerKm);
  return Math.round(price * 100) / 100; // Arrondi à 2 décimales
};

// Estimation du temps de trajet
export const estimateDuration = (distance: number): number => {
  const averageSpeed = 30; // km/h en ville
  const durationInHours = distance / averageSpeed;
  return Math.round(durationInHours * 60); // Conversion en minutes
};

// Génération d'un ID unique
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};