import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { PRODUCTS } from "../../constants/products";
import { useCart } from "../../context/CartContext";

export default function ProductScreen() {
  const { id } = useLocalSearchParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const router = useRouter();
  const { addToCart } = useCart();

  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    if (!product) return;
    addToCart({ ...product, size, quantity });
    router.push("/CartScreen");
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff", padding: 16 }}>
      {/* Back Arrow */}
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={{ fontSize: 22 }}>←</Text>
      </TouchableOpacity>

      {/* Product Image */}
      <Image
        source={
          typeof product.image === "string"
            ? { uri: product.image }
            : product.image  
        }   
        style={{
          width: "100%",
          height: 300,
          resizeMode: "contain",
          borderRadius: 10,
          marginVertical: 30,
          alignSelf: "center",
          backgroundColor: "#f9f9f9",
        }}
      />

      
      <Text
        style={{
          fontWeight: "700",
          fontSize: 18,
          textAlign: "center",
        }}
      >
        {product?.name}
      </Text>
      <Text
        style={{
          fontSize: 16,
          fontWeight: "500",
          textAlign: "center",
          marginBottom: 16,
        }}
      >
        RM {product?.price.toFixed(2)}
      </Text>

      
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginBottom: 20,
        }}
      >
        {["XS", "S", "M", "L", "XL"].map((s) => (
          <TouchableOpacity
            key={s}
            onPress={() => setSize(s)}
            style={{
              borderWidth: 1,
              borderColor: size === s ? "#000" : "#ccc",
              backgroundColor: size === s ? "#000" : "#fff",
              marginHorizontal: 4,
              paddingVertical: 6,
              paddingHorizontal: 10,
              borderRadius: 4,
            }}
          >
            <Text style={{ color: size === s ? "#fff" : "#000" }}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

     
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 40,
        }}
      >
       
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ fontWeight: "600", marginRight: 10 }}>Quantity</Text>
          <TouchableOpacity
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
            style={{
              borderWidth: 1,
              borderColor: "#111",
              paddingHorizontal: 10,
              paddingVertical: 2,
            }}
          >
            <Text style={{ fontWeight: "700" }}>−</Text>
          </TouchableOpacity>

          <Text
            style={{ marginHorizontal: 10, fontSize: 16, fontWeight: "600" }}
          >
            {quantity}
          </Text>

          <TouchableOpacity
            onPress={() => setQuantity(quantity + 1)}
            style={{
              borderWidth: 1,
              borderColor: "#111",
              paddingHorizontal: 10,
              paddingVertical: 2,
            }}
          >
            <Text style={{ fontWeight: "700" }}>＋</Text>
          </TouchableOpacity>
        </View>

        
        <TouchableOpacity
          style={{
            backgroundColor: "#000",
            paddingVertical: 10,
            paddingHorizontal: 26,
            borderRadius: 6,
          }}
          onPress={handleAdd}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
