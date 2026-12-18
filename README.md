# Ray Mobile Shopping App

A mobile shopping app prototype built with React Native, Expo and Expo Router for the Mobile Programming course (KLUST, 2026).

## Features

- Product list with images, prices and descriptions
- Product page with size selection
- Shopping cart shared across screens with React Context (`context/CartContext.tsx`)
- Checkout form with validation for name, phone number (9-15 digits) and email
- Cash on Delivery payment option
- Order confirmation screen
- About screen

## Tech stack

React Native · Expo SDK 54 · Expo Router · TypeScript · React Context API

## Project structure

```
app/(tabs)/        Screens: index (products), ProductScreen, CartScreen,
                   CheckoutScreen, ConfirmationScreen, AboutScreen
context/           CartContext (cart state)
constants/         Product data and theme
assets/src/        Product images and logo
```

## Run it

```bash
npm install
npx expo start
```

Then open the app in Expo Go on your phone, or press `a` for an Android emulator or `w` for the web.
