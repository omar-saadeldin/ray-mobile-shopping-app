import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import { PRODUCTS } from "../../constants/products";
import { useCart } from "../../context/CartContext";

export default function HomeScreen() {
  const router = useRouter();
  const { cartItems } = useCart();

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={{
        flex: 1,
        margin: 8,
        backgroundColor: "#fff",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#f0f0f0",
        alignItems: "center",
        padding: 12,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
      }}
      onPress={() => router.push(`/ProductScreen?id=${item.id}`)}
    >
      <Image
        source={
          typeof item.image === "string"
            ? { uri: item.image }
            : item.image  
        }        
        style={{
          width: 150,
          height: 150,
          borderRadius: 10,
          resizeMode: "contain",
          marginBottom: 10,
        }}
      />
      <Text
        style={{
          fontWeight: "700",
          fontSize: 14,
          textAlign: "center",
          marginBottom: 4,
        }}
      >
        {item.name}
      </Text>
      <Text style={{ color: "#555", fontWeight: "600", fontSize: 13 }}>
        RM {item.price.toFixed(2)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#f8f8f8" }}>
      {/* 🔹 Header / Top Bar */}
      <View
        style={{
          backgroundColor: "#000",
          paddingVertical: 14,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 16,
        }}
      >
        {/* Logo + Title */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image
            source={require("../../assets/src/logo.png")}
            style={{ width: 35, height: 35, marginRight: 8 }}
          />
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
            RAY StyleThirst
          </Text>
        </View>

        {/* Links */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity onPress={() => router.push("/AboutScreen")}>
            <Text
              style={{
                color: "#fff",
                marginHorizontal: 12,
                fontWeight: "500",
                fontSize: 15,
              }}
            >
              About Us
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/CartScreen")}>
            <Text
              style={{
                color: "#fff",
                fontWeight: "600",
                fontSize: 15,
              }}
            >
              🛒 ({cartItems.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 🔹 Product Grid (2 columns) */}
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={{ padding: 8 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
