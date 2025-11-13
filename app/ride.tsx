import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import { useStore } from "../store/useStore";
import { calculatePrice } from "../utils/calculations";

const INITIAL_REGION = {
  latitude: 33.5731,
  longitude: -7.5898,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function RideScreen() {
  const router = useRouter();
  const { activeRide, driver, isNight, completeRide, cancelRide } = useStore();

  const [elapsedTime, setElapsedTime] = useState(0);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [taxiPosition, setTaxiPosition] = useState({
    latitude: activeRide?.startLocation.latitude || 33.5731,
    longitude: activeRide?.startLocation.longitude || -7.5898,
  });

  useEffect(() => {
    if (!activeRide || !driver) {
      router.back();
      return;
    }

    // Timer de la course
    const timer = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    // Simulation du mouvement du taxi
    const taxiInterval = setInterval(() => {
      setTaxiPosition((prev) => ({
        latitude: prev.latitude + 0.0001,
        longitude: prev.longitude + 0.0001,
      }));
    }, 2000);

    // Calcul du prix en temps réel
    const priceInterval = setInterval(() => {
      const additionalDistance = elapsedTime * 0.005; // 0.005 km par seconde
      const totalDistance = (activeRide.distance || 0) + additionalDistance;
      const realTimePrice = calculatePrice(totalDistance, isNight);
      setCurrentPrice(realTimePrice);
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(taxiInterval);
      clearInterval(priceInterval);
    };
  }, [activeRide, driver, elapsedTime, isNight, router]);

  const handleCompleteRide = () => {
    Alert.alert("Fin de course", `Prix final: ${currentPrice.toFixed(2)} DH`, [
      {
        text: "Confirmer",
        onPress: () => {
          completeRide();
          router.push("/");
        },
      },
    ]);
  };

  const handleCancelRide = () => {
    Alert.alert(
      "Annuler la course",
      "Êtes-vous sûr de vouloir annuler cette course ?",
      [
        {
          text: "Non",
          style: "cancel",
        },
        {
          text: "Oui",
          onPress: () => {
            cancelRide();
            router.push("/");
          },
        },
      ]
    );
  };

  if (!activeRide || !driver) {
    return null;
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const routeCoordinates = [
    {
      latitude: activeRide.startLocation.latitude,
      longitude: activeRide.startLocation.longitude,
    },
    {
      latitude: activeRide.endLocation.latitude,
      longitude: activeRide.endLocation.longitude,
    },
  ];

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={INITIAL_REGION}>
        {/* Itinéraire */}
        <Polyline
          coordinates={routeCoordinates}
          strokeColor="#3498db"
          strokeWidth={4}
        />

        {/* Position du taxi */}
        <Marker coordinate={taxiPosition}>
          <View style={[styles.taxiMarker, isNight && styles.nightTaxi]}>
            <Text style={styles.taxiEmoji}>🚕</Text>
          </View>
        </Marker>

        {/* Destination */}
        <Marker coordinate={routeCoordinates[1]}>
          <View style={styles.destinationMarker}>
            <Text style={styles.destinationEmoji}>🎯</Text>
          </View>
        </Marker>
      </MapView>

      {/* Informations de course */}
      <View style={styles.rideInfo}>
        <View style={styles.driverInfo}>
          <Text style={styles.driverPhoto}>{driver.photo}</Text>
          <View style={styles.driverDetails}>
            <Text style={styles.driverName}>{driver.name}</Text>
            <Text style={styles.driverRating}>⭐ {driver.rating}</Text>
            <Text style={styles.carInfo}>
              {driver.carModel} • {driver.licensePlate}
            </Text>
          </View>
        </View>

        <View style={styles.rideDetails}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Temps écoulé</Text>
            <Text style={styles.detailValue}>{formatTime(elapsedTime)}</Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Prix actuel</Text>
            <Text style={styles.priceValue}>{currentPrice.toFixed(2)} DH</Text>
          </View>

          <View style={[styles.tariffBadge, isNight && styles.nightBadge]}>
            <Text style={styles.tariffText}>
              {isNight ? "🌙 Nuit" : "☀️ Jour"}
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.completeButton}
            onPress={handleCompleteRide}
          >
            <Text style={styles.completeButtonText}>Terminer la course</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancelRide}
          >
            <Text style={styles.cancelButtonText}>Annuler</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  taxiMarker: {
    backgroundColor: "#e74c3c",
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#fff",
  },
  nightTaxi: {
    backgroundColor: "#c0392b",
  },
  taxiEmoji: {
    fontSize: 16,
  },
  destinationMarker: {
    backgroundColor: "#27ae60",
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#fff",
  },
  destinationEmoji: {
    fontSize: 16,
  },
  rideInfo: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  driverInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  driverPhoto: {
    fontSize: 40,
    marginRight: 15,
  },
  driverDetails: {
    flex: 1,
  },
  driverName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  driverRating: {
    fontSize: 14,
    color: "#f39c12",
    marginBottom: 4,
  },
  carInfo: {
    fontSize: 12,
    color: "#7f8c8d",
  },
  rideDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  detailItem: {
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 12,
    color: "#7f8c8d",
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
  },
  priceValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#e74c3c",
  },
  tariffBadge: {
    backgroundColor: "#e74c3c",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  nightBadge: {
    backgroundColor: "#2c3e50",
  },
  tariffText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  completeButton: {
    flex: 2,
    backgroundColor: "#27ae60",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  completeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#e74c3c",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
