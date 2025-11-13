import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ride } from "../types";

interface RideHistoryItemProps {
  ride: Ride;
  onDelete: () => void;
}

const RideHistoryItem: React.FC<RideHistoryItemProps> = ({
  ride,
  onDelete,
}) => {
  const handleDelete = () => {
    Alert.alert(
      "Supprimer la course",
      "Êtes-vous sûr de vouloir supprimer cette course de l'historique ?",
      [
        {
          text: "Annuler",
          style: "cancel",
        },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: onDelete,
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <View
      style={[
        styles.container,
        ride.status === "cancelled" && styles.cancelled,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.dateContainer}>
          <Text style={styles.date}>{formatDate(ride.date)}</Text>
          <View
            style={[
              styles.statusBadge,
              ride.status === "cancelled" && styles.cancelledBadge,
            ]}
          >
            <Text style={styles.statusText}>
              {ride.status === "completed" ? "✅ Complétée" : "❌ Annulée"}
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
          <Text style={styles.deleteText}>🗑️</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.route}>
        <View style={styles.location}>
          <Text style={styles.locationEmoji}>📍</Text>
          <Text style={styles.locationText} numberOfLines={1}>
            {ride.startLocation.name}
          </Text>
        </View>
        <View style={styles.location}>
          <Text style={styles.locationEmoji}>🎯</Text>
          <Text style={styles.locationText} numberOfLines={1}>
            {ride.endLocation.name}
          </Text>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Distance</Text>
          <Text style={styles.detailValue}>{ride.distance.toFixed(2)} km</Text>
        </View>
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Durée</Text>
          <Text style={styles.detailValue}>{ride.duration} min</Text>
        </View>
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Prix</Text>
          <Text style={[styles.detailValue, styles.price]}>
            {ride.price.toFixed(2)} DH
          </Text>
        </View>
        <View style={[styles.tariffBadge, ride.isNight && styles.nightBadge]}>
          <Text style={styles.tariffText}>
            {ride.isNight ? "🌙 Nuit" : "☀️ Jour"}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cancelled: {
    opacity: 0.7,
    backgroundColor: "#f8f9fa",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  dateContainer: {
    flex: 1,
  },
  date: {
    fontSize: 14,
    color: "#7f8c8d",
    marginBottom: 4,
  },
  statusBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#27ae60",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  cancelledBadge: {
    backgroundColor: "#e74c3c",
  },
  statusText: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "600",
  },
  deleteButton: {
    padding: 4,
  },
  deleteText: {
    fontSize: 16,
  },
  route: {
    marginBottom: 12,
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  locationEmoji: {
    fontSize: 12,
    marginRight: 8,
  },
  locationText: {
    fontSize: 14,
    color: "#2c3e50",
    flex: 1,
  },
  details: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detail: {
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 12,
    color: "#7f8c8d",
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2c3e50",
  },
  price: {
    color: "#e74c3c",
    fontWeight: "bold",
  },
  tariffBadge: {
    backgroundColor: "#e74c3c",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  nightBadge: {
    backgroundColor: "#2c3e50",
  },
  tariffText: {
    fontSize: 10,
    color: "#fff",
    fontWeight: "600",
  },
});

export default RideHistoryItem;
