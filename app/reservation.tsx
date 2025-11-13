import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useStore } from "../store/useStore";
import {
  calculateDistance,
  calculatePrice,
  estimateDuration,
  generateId,
} from "../utils/calculations";
import { casablancaLocations, drivers } from "../utils/locations";

export default function ReservationScreen() {
  const router = useRouter();
  const {
    isNight,
    selectedStartLocation,
    selectedEndLocation,
    setSelectedStartLocation,
    setSelectedEndLocation,
    startRide,
  } = useStore();

  const [distance, setDistance] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);

  useEffect(() => {
    if (selectedStartLocation && selectedEndLocation) {
      const dist = calculateDistance(
        selectedStartLocation.latitude,
        selectedStartLocation.longitude,
        selectedEndLocation.latitude,
        selectedEndLocation.longitude
      );
      const calculatedPrice = calculatePrice(dist, isNight);
      const estimatedDuration = estimateDuration(dist);

      setDistance(dist);
      setPrice(calculatedPrice);
      setDuration(estimatedDuration);
    }
  }, [selectedStartLocation, selectedEndLocation, isNight]);

  const handleConfirm = () => {
    if (!selectedStartLocation || !selectedEndLocation) {
      Alert.alert(
        "Erreur",
        "Veuillez sélectionner le départ et la destination"
      );
      return;
    }

    const randomDriver = drivers[Math.floor(Math.random() * drivers.length)];

    const ride = {
      id: generateId(),
      startLocation: selectedStartLocation,
      endLocation: selectedEndLocation,
      distance,
      price,
      duration,
      date: new Date().toISOString(),
      isNight,
      status: "completed" as const,
    };

    startRide(ride, randomDriver);
    router.push("/ride");
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nouvelle Réservation</Text>
        <View style={[styles.tariffIndicator, isNight && styles.nightTariff]}>
          <Text style={styles.tariffText}>
            Tarif {isNight ? "Nuit" : "Jour"}
          </Text>
        </View>
      </View>

      <View style={styles.form}>
        {/* Sélection du départ */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Départ</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={selectedStartLocation?.id}
              onValueChange={(itemValue: string) => {
                const location = casablancaLocations.find(
                  (loc) => loc.id === itemValue
                );
                setSelectedStartLocation(location || null);
              }}
              style={styles.picker}
            >
              <Picker.Item label="Sélectionnez le départ" value="" />
              {casablancaLocations.map((location) => (
                <Picker.Item
                  key={location.id}
                  label={location.name}
                  value={location.id}
                />
              ))}
            </Picker>
          </View>
        </View>

        {/* Sélection de la destination */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Destination</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={selectedEndLocation?.id}
              onValueChange={(itemValue: string) => {
                const location = casablancaLocations.find(
                  (loc) => loc.id === itemValue
                );
                setSelectedEndLocation(location || null);
              }}
              style={styles.picker}
            >
              <Picker.Item label="Sélectionnez la destination" value="" />
              {casablancaLocations.map((location) => (
                <Picker.Item
                  key={location.id}
                  label={location.name}
                  value={location.id}
                />
              ))}
            </Picker>
          </View>
        </View>

        {/* Informations du trajet */}
        {selectedStartLocation && selectedEndLocation && (
          <View style={styles.tripInfo}>
            <Text style={styles.tripInfoTitle}>Détails du trajet</Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Distance:</Text>
              <Text style={styles.infoValue}>{distance.toFixed(2)} km</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Durée estimée:</Text>
              <Text style={styles.infoValue}>{duration} min</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Prix:</Text>
              <Text style={styles.priceValue}>{price.toFixed(2)} DH</Text>
            </View>

            <View style={styles.tariffDetails}>
              <Text style={styles.tariffDetailText}>
                Prise en charge: 7.50 DH
              </Text>
              <Text style={styles.tariffDetailText}>
                + {distance.toFixed(2)} km × {isNight ? "2.00" : "1.50"} DH/km
              </Text>
            </View>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.confirmButton,
            (!selectedStartLocation || !selectedEndLocation) &&
              styles.disabledButton,
          ]}
          onPress={handleConfirm}
          disabled={!selectedStartLocation || !selectedEndLocation}
        >
          <Text style={styles.confirmButtonText}>Confirmer la réservation</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#fff",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  tariffIndicator: {
    backgroundColor: "#e74c3c",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  nightTariff: {
    backgroundColor: "#2c3e50",
  },
  tariffText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  form: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#dee2e6",
    overflow: "hidden",
  },
  picker: {
    height: 50,
  },
  tripInfo: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#dee2e6",
    marginTop: 10,
  },
  tripInfoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 16,
    color: "#6c757d",
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
  },
  priceValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#e74c3c",
  },
  tariffDetails: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#e9ecef",
  },
  tariffDetailText: {
    fontSize: 12,
    color: "#6c757d",
    marginBottom: 2,
  },
  footer: {
    padding: 20,
    paddingBottom: 40,
  },
  confirmButton: {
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
  disabledButton: {
    backgroundColor: "#bdc3c7",
  },
  confirmButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
