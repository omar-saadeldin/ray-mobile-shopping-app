import React from "react";
import { Stack } from "expo-router";
import { CartProvider } from "../../context/CartContext";

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="ProductScreen" />
        <Stack.Screen name="CartScreen" />
        <Stack.Screen name="CheckoutScreen" />
        <Stack.Screen name="ConfirmationScreen" />
        <Stack.Screen name="AboutScreen" />
      </Stack>
    </CartProvider>
  );
}
