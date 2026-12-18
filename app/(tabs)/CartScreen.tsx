import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { useCart } from "../../context/CartContext";
import { useRouter } from "expo-router";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  size?: string;
  feedback?: string;
  quantity?: number;
}

export default function CartScreen() {
  const { cartItems, removeFromCart, addToCart } = useCart();
  const router = useRouter();

 
  const handleIncrease = (item: Product) => {
    addToCart({ ...item, quantity: (item.quantity || 1) + 1 });
  };

  
  const handleDecrease = (item: Product) => {
    if ((item.quantity || 1) > 1) {
      addToCart({ ...item, quantity: (item.quantity || 1) - 1 });
    } else {
      removeFromCart(item.id);
    }
  };

  
  const totalPrice = cartItems
    .reduce((sum, i) => sum + i.price * (i.quantity || 1), 0)
    .toFixed(2);

  
  const renderItem = ({ item }: { item: Product }) => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        marginBottom: 16,
        padding: 10,
        borderRadius: 10,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
      }}
    >
      <Image
         source={
          typeof item.image === "string"
            ? { uri: item.image }
            : item.image  
        }          
        style={{
          width: 70,
          height: 70,
          borderRadius: 8,
          marginRight: 12,
        }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: "700", fontSize: 16 }}>{item.name}</Text>
        <Text style={{ marginTop: 2, color: "#333" }}>
          RM {(item.price * (item.quantity || 1)).toFixed(2)} — Size {item.size}
        </Text>

       
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 8 }}>
          <TouchableOpacity
            onPress={() => handleDecrease(item)}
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
            style={{
              marginHorizontal: 10,
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            {item.quantity || 1}
          </Text>

          <TouchableOpacity
            onPress={() => handleIncrease(item)}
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
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: "#000",
          paddingVertical: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700", fontSize: 18 }}>
          Shipping Cart
        </Text>
      </View>

      {/* Body */}
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
      />

      {/* Footer */}
      {cartItems.length > 0 && (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderTopWidth: 1,
            borderColor: "#eee",
          }}
        >
          <Text style={{ fontWeight: "700", fontSize: 16 }}>
            Total: RM {totalPrice}
          </Text>
          <TouchableOpacity
            onPress={() => router.push("/CheckoutScreen")}
            style={{
              backgroundColor: "#111",
              paddingHorizontal: 26,
              paddingVertical: 10,
              borderRadius: 6,
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "600" }}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
