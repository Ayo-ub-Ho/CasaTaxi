import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import RideHistoryItem from "../components/RideHistoryItem";
import { useStore } from "../store/useStore";

export default function HistoryScreen() {
  const router = useRouter();
  const { rideHistory, clearHistory, removeFromHistory } = useStore();

  const handleClearHistory = () => {
    Alert.alert(
      "Effacer l'historique",
      "Êtes-vous sûr de vouloir effacer tout l'historique ?",
      [
        {
          text: "Annuler",
          style: "cancel",
        },
        {
          text: "Effacer",
          style: "destructive",
          onPress: clearHistory,
        },
      ]
    );
  };

  const totalSpent = rideHistory
    .filter((ride) => ride.status === "completed")
    .reduce((sum, ride) => sum + ride.price, 0);

  const completedRides = rideHistory.filter(
    (ride) => ride.status === "completed"
  ).length;
  const cancelledRides = rideHistory.filter(
    (ride) => ride.status === "cancelled"
  ).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Historique des Courses</Text>
        {rideHistory.length > 0 && (
          <TouchableOpacity
            onPress={handleClearHistory}
            style={styles.clearButton}
          >
            <Text style={styles.clearButtonText}>Effacer</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Statistiques */}
      {rideHistory.length > 0 && (
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{completedRides}</Text>
            <Text style={styles.statLabel}>Courses</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalSpent.toFixed(2)} DH</Text>
            <Text style={styles.statLabel}>Dépensé</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{cancelledRides}</Text>
            <Text style={styles.statLabel}>Annulées</Text>
          </View>
        </View>
      )}

      {/* Liste des courses */}
      <ScrollView style={styles.list}>
        {rideHistory.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🚕</Text>
            <Text style={styles.emptyTitle}>Aucune course</Text>
            <Text style={styles.emptyText}>
              Vos courses apparaîtront ici une fois complétées
            </Text>
          </View>
        ) : (
          rideHistory.map((ride) => (
            <RideHistoryItem
              key={ride.id}
              ride={ride}
              onDelete={() => removeFromHistory(ride.id)}
            />
          ))
        )}
      </ScrollView>
    </View>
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
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: "#3498db",
    fontWeight: "600",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  clearButton: {
    padding: 8,
  },
  clearButtonText: {
    fontSize: 16,
    color: "#e74c3c",
    fontWeight: "600",
  },
  stats: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 15,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-around",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#7f8c8d",
  },
  list: {
    flex: 1,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
    marginTop: 60,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: "#7f8c8d",
    textAlign: "center",
    lineHeight: 22,
  },
});
