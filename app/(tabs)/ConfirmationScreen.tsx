import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function ConfirmationScreen() {
  const router = useRouter();
  const { name, total } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, backgroundColor: "#fff", justifyContent: "center", alignItems: "center", padding: 20 }}>
      
      {/* Header */}
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: "#000",
          paddingVertical: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700", fontSize: 18 }}>
          Order Confirmation
        </Text>
      </View>

      {/* Checkmark */}
      <View
        style={{
          backgroundColor: "#00D615",
          width: 90,
          height: 90,
          borderRadius: 45,
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <Text style={{ fontSize: 50, color: "#fff" }}>✓</Text>
      </View>

      {/* Message */}
      <Text style={{ fontSize: 20, fontWeight: "700", marginBottom: 8 }}>
        Order Placed Successfully!
      </Text>
      <Text style={{ fontSize: 14, color: "#555", textAlign: "center", marginBottom: 10 }}>
        Thank you, {name}, for shopping with Ray StyleThirst.
      </Text>

      {/* Cash on Delivery note */}
      <Text style={{ fontSize: 14, color: "#222", textAlign: "center", marginBottom: 20 }}>
        Your order total is <Text style={{ fontWeight: "700" }}>RM {total}</Text>.  
        Please prepare cash upon delivery.
      </Text>

      {/* Back to Home */}
      <TouchableOpacity
        style={{
          backgroundColor: "#000",
          paddingVertical: 12,
          paddingHorizontal: 40,
          borderRadius: 8,
        }}
        onPress={() => router.push("/index")}
      >
        <Text style={{ color: "#fff", fontWeight: "600", fontSize: 16 }}>
          Back to Home
        </Text>
      </TouchableOpacity>
    </View>
  );
}


