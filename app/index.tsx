import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MapView, { Marker, Region } from "react-native-maps";
import TaxiMarker from "../components/TaxiMarker";
import { useStore } from "../store/useStore";
import { generateTaxis } from "../utils/locations";

const INITIAL_REGION: Region = {
  latitude: 33.5731,
  longitude: -7.5898,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

export default function HomeScreen() {
  const router = useRouter();
  const {
    isNight,
    toggleDayNight,
    currentLocation,
    availableTaxis,
    setAvailableTaxis,
  } = useStore();

  useEffect(() => {
    // Générer des taxis disponibles au chargement
    setAvailableTaxis(generateTaxis(8));

    // Simuler le mouvement des taxis
    const interval = setInterval(() => {
      setAvailableTaxis(generateTaxis(8));
    }, 10000); // Mettre à jour toutes les 10 secondes

    return () => clearInterval(interval);
  }, []);

  const handleBookTaxi = () => {
    router.push("/reservation");
  };

  const handleViewHistory = () => {
    router.push("/history");
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={INITIAL_REGION}
        showsUserLocation={false}
      >
        {/* Marqueur de position actuelle */}
        <Marker
          coordinate={{
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude,
          }}
          title="Votre position"
          pinColor="blue"
        />

        {/* Marqueurs des taxis disponibles */}
        {availableTaxis
          .filter((taxi) => taxi.available)
          .map((taxi) => (
            <TaxiMarker key={taxi.id} taxi={taxi} isNight={isNight} />
          ))}
      </MapView>

      {/* Contrôles supérieurs */}
      <View style={styles.topControls}>
        <TouchableOpacity
          style={[styles.toggleButton, isNight && styles.nightToggle]}
          onPress={toggleDayNight}
        >
          <Text style={styles.toggleText}>
            {isNight ? "🌙 Nuit" : "☀️ Jour"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.historyButton}
          onPress={handleViewHistory}
        >
          <Text style={styles.historyText}>📋 Historique</Text>
        </TouchableOpacity>
      </View>

      {/* Bouton de réservation */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[styles.bookButton, isNight && styles.nightBookButton]}
          onPress={handleBookTaxi}
        >
          <Text style={styles.bookButtonText}>Réserver un Taxi</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
  topControls: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  toggleButton: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  nightToggle: {
    backgroundColor: "#2c3e50",
  },
  toggleText: {
    fontSize: 14,
    fontWeight: "600",
  },
  historyButton: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  historyText: {
    fontSize: 14,
    fontWeight: "600",
  },
  bottomContainer: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
  },
  bookButton: {
    backgroundColor: "#e74c3c",
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  nightBookButton: {
    backgroundColor: "#c0392b",
  },
  bookButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
