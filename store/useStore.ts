import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { Driver, Location, Ride, Taxi } from '../types';

interface AppState {
  // État de l'application
  isNight: boolean;
  currentLocation: Location;
  availableTaxis: Taxi[];
  activeRide: Ride | null;
  rideHistory: Ride[];
  selectedStartLocation: Location | null;
  selectedEndLocation: Location | null;
  driver: Driver | null;
  
  // Actions
  toggleDayNight: () => void;
  setCurrentLocation: (location: Location) => void;
  setAvailableTaxis: (taxis: Taxi[]) => void;
  setSelectedStartLocation: (location: Location | null) => void;
  setSelectedEndLocation: (location: Location | null) => void;
  startRide: (ride: Ride, driver: Driver) => void;
  completeRide: () => void;
  cancelRide: () => void;
  addToHistory: (ride: Ride) => void;
  clearHistory: () => void;
  removeFromHistory: (rideId: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // État initial
      isNight: false,
      currentLocation: {
        id: 'current',
        name: 'Position actuelle',
        latitude: 33.5731,
        longitude: -7.5898
      },
      availableTaxis: [],
      activeRide: null,
      rideHistory: [],
      selectedStartLocation: null,
      selectedEndLocation: null,
      driver: null,

      // Actions
      toggleDayNight: () => set((state) => ({ isNight: !state.isNight })),

      setCurrentLocation: (location) => set({ currentLocation: location }),

      setAvailableTaxis: (taxis) => set({ availableTaxis: taxis }),

      setSelectedStartLocation: (location) => 
        set({ selectedStartLocation: location }),

      setSelectedEndLocation: (location) => 
        set({ selectedEndLocation: location }),

      startRide: (ride, driver) => 
        set({ activeRide: ride, driver }),

      completeRide: () => {
        const state = get();
        if (state.activeRide) {
          const completedRide = {
            ...state.activeRide,
            status: 'completed' as const
          };
          set({
            activeRide: null,
            driver: null,
            rideHistory: [completedRide, ...state.rideHistory],
            selectedStartLocation: null,
            selectedEndLocation: null
          });
        }
      },

      cancelRide: () => {
        const state = get();
        if (state.activeRide) {
          const cancelledRide = {
            ...state.activeRide,
            status: 'cancelled' as const
          };
          set({
            activeRide: null,
            driver: null,
            rideHistory: [cancelledRide, ...state.rideHistory],
            selectedStartLocation: null,
            selectedEndLocation: null
          });
        }
      },

      addToHistory: (ride) => 
        set((state) => ({ rideHistory: [ride, ...state.rideHistory] })),

      clearHistory: () => set({ rideHistory: [] }),

      removeFromHistory: (rideId) =>
        set((state) => ({
          rideHistory: state.rideHistory.filter(ride => ride.id !== rideId)
        })),
    }),
    {
      name: 'casa-taxi-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);