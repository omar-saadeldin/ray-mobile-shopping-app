import React from "react";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="AboutScreen" />
      <Stack.Screen name="CartScreen" />
      <Stack.Screen name="CheckoutScreen" />
      <Stack.Screen name="ConfirmationScreen" />
      <Stack.Screen name="ProductScreen" />
      
    </Stack>
  );
}
