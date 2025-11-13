import React from "react";
import { Text, View } from "react-native";
import { Marker } from "react-native-maps";
import { Taxi } from "../types";

interface TaxiMarkerProps {
  taxi: Taxi;
  isNight: boolean;
}

const TaxiMarker: React.FC<TaxiMarkerProps> = ({ taxi, isNight }) => {
  return (
    <Marker
      coordinate={{
        latitude: taxi.latitude,
        longitude: taxi.longitude,
      }}
      tracksViewChanges={false}
    >
      <View
        style={{
          backgroundColor: isNight ? "#c0392b" : "#e74c3c",
          padding: 8,
          borderRadius: 20,
          borderWidth: 2,
          borderColor: "#fff",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 4,
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 12,
            fontWeight: "bold",
          }}
        >
          🚕
        </Text>
      </View>
    </Marker>
  );
};

export default TaxiMarker;
