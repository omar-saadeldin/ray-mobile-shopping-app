import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useCart } from "../../context/CartContext";

export default function CheckoutScreen() {
  const router = useRouter();
  const { cartItems, clearCart } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [cod, setCOD] = useState(true); // Cash on Delivery selected by default

  // Sum total
  const totalPrice = cartItems
    .reduce((sum, i) => sum + i.price * (i.quantity || 1), 0)
    .toFixed(2);

  
  const isPhoneValid = (v: string) => /^\+?\d{9,15}$/.test(v.replace(/\s+/g, ""));
  const isEmailValid = (v: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim().toLowerCase());

  const handlePlaceOrder = () => {
    if (!name.trim() || !phone.trim() || !email.trim() || !address.trim()) {
      Alert.alert("Missing Information", "Please fill in all fields.");
      return;
    }
    if (!isPhoneValid(phone)) {
      Alert.alert("Invalid Phone", "Enter a valid phone number (9–15 digits).");
      return;
    }
    if (!isEmailValid(email)) {
      Alert.alert("Invalid Email", "Enter a valid email address.");
      return;
    }
    if (!cod) {
      Alert.alert("Payment Method", "Please select Cash on Delivery to proceed.");
      return;
    }

    clearCart();
    router.push({
      pathname: "/ConfirmationScreen",
      params: { name, total: totalPrice, phone, email, cod: String(cod) },
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View style={{ backgroundColor: "#000", paddingVertical: 14, alignItems: "center" }}>
        <Text style={{ color: "#fff", fontWeight: "700", fontSize: 18 }}>Checkout</Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: 20,
          flexGrow: 1,
          justifyContent: "space-between",
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View>
          <Text style={{ fontWeight: "600", fontSize: 16, marginBottom: 10 }}>
            Shipping Details
          </Text>

          {/* Full Name */}
          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#6b6b6b"
            value={name}
            onChangeText={setName}
            style={{
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 8,
              backgroundColor: "#fafafa",
              paddingHorizontal: 16,
              paddingVertical: 12,
              fontSize: 14,
              color: "#000",
              height: 48,
              marginBottom: 12,
            }}
            allowFontScaling={false}
            autoCorrect={false}
            returnKeyType="next"
          />

          {/* Phone */}
          <TextInput
            placeholder="Phone (e.g. +60123456789)"
            placeholderTextColor="#6b6b6b"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={{
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 8,
              backgroundColor: "#fafafa",
              paddingHorizontal: 16,
              paddingVertical: 12,
              fontSize: 14,
              color: "#000",
              height: 48,
              marginBottom: 12,
            }}
            allowFontScaling={false}
            autoCorrect={false}
          />

          {/* Email */}
          <TextInput
            placeholder="Email "
            placeholderTextColor="#6b6b6b"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={{
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 8,
              backgroundColor: "#fafafa",
              paddingHorizontal: 16,
              paddingVertical: 12,
              fontSize: 14,
              color: "#000",
              height: 48,
              marginBottom: 12,
            }}
            allowFontScaling={false}
            autoCorrect={false}
          />

          {/* Address */}
          <TextInput
            placeholder="Address"
            placeholderTextColor="#6b6b6b"
            value={address}
            onChangeText={setAddress}
            multiline
            numberOfLines={4}
            underlineColorAndroid="transparent"
            style={{
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 10,
              backgroundColor: "#fafafa",
              paddingHorizontal: 16,
              paddingTop: 14,       // keeps placeholder visible
              fontSize: 14,
              color: "#000",
              height: 110,
              textAlignVertical: "top",
              includeFontPadding: false as unknown as undefined, // RN accepts boolean on Android
              marginBottom: 18,
            }}
            allowFontScaling={false}
            autoCorrect={false}
          />

          {/* Payment Method — Cash on Delivery */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 10,
              padding: 14,
              backgroundColor: "#fafafa",
              marginBottom: 8,
            }}
          >
            <Text style={{ fontWeight: "600" }}>Payment Method</Text>
            <TouchableOpacity
              onPress={() => setCOD(true)}
              activeOpacity={0.7}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
              } as any}
            >
              <View
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  borderWidth: 2,
                  borderColor: "#000",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 8,
                }}
              >
                {cod ? (
                  <View
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: "#000",
                    }}
                  />
                ) : null}
              </View>
              <Text style={{ fontWeight: "600" }}>Cash on Delivery</Text>
            </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>
            Pay in cash when your order arrives.
          </Text>
        </View>

        {/* Order Summary */}
        <View style={{ marginTop: 30 }}>
          <Text style={{ fontWeight: "700", fontSize: 16, marginBottom: 6 }}>
            Order Summary
          </Text>

          {cartItems.map((item) => (
            <View
              key={item.id + String(item.size)}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginVertical: 4,
              }}
            >
              <Text style={{ color: "#333" }}>
                {item.name} × {item.quantity || 1}
              </Text>
              <Text>RM {(item.price * (item.quantity || 1)).toFixed(2)}</Text>
            </View>
          ))}

          <View style={{ borderTopWidth: 1, borderColor: "#ddd", marginVertical: 10 }} />

          <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 20 }}>
            <Text style={{ fontWeight: "700" }}>Total</Text>
            <Text style={{ fontWeight: "700" }}>RM {totalPrice}</Text>
          </View>

          {/* Place Order */}
          <TouchableOpacity
            style={{
              backgroundColor: "#000",
              paddingVertical: 14,
              borderRadius: 8,
              alignItems: "center",
            }}
            onPress={handlePlaceOrder}
          >
            <Text style={{ color: "#fff", fontWeight: "600", fontSize: 16 }}>
              Place Order
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
