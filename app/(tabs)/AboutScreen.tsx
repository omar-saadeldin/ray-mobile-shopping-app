import React from "react";
import { View, Text, Image, ScrollView } from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#fff" }}
      contentContainerStyle={{
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      {/* Logo Section */}
      <View style={{ alignItems: "center", marginBottom: 20 }}>
        <Image
          source={require("../../assets/src/logo.png")} 
          style={{ width: 100, height: 100, resizeMode: "contain" }}
        />
        <Text style={{ fontSize: 22, fontWeight: "800", marginTop: 10 }}>
          About Ray StyleThirst
        </Text>
      </View>

      {/* Description */}
      <Text
        style={{
          fontSize: 15,
          textAlign: "center",
          color: "#444",
          lineHeight: 22,
          marginBottom: 30,
        }}
      >
        Ray StyleThirst is a minimalist e-commerce mobile app developed using{" "}
        <Text style={{ fontWeight: "600" }}>React Native</Text> and{" "}
        <Text style={{ fontWeight: "600" }}>Expo Router</Text>.{"\n"}{"\n"}
        It demonstrates user navigation, product listing, checkout process, and
        cash on delivery confirmation all styled with a clean and simple
        interface representing Ray’s fashion identity.
      </Text>

      {/* Developer Section */}
      <View style={{ alignItems: "center", marginTop: 10 }}>
        <Text style={{ fontSize: 16, fontWeight: "700", marginBottom: 5 }}>
          Developer
        </Text>
        <Text style={{ fontSize: 15, fontWeight: "500" }}>Omar Mohamed</Text>
        <Text style={{ color: "#555", fontSize: 14 }}>
          Software Engineering, KLUST
        </Text>
      </View>

      {/* Footer */}
      <Text
        style={{
          marginTop: 30,
          fontSize: 13,
          color: "#999",
          textAlign: "center",
        }}
      >
        © {new Date().getFullYear()} Ray StyleThirst. All Rights Reserved.
      </Text>
    </ScrollView>
  );
}
