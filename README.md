# QuickPass Delivery

Mobile prototype for residential delivery access control. QuickPass Delivery helps residents generate temporary access codes, lets the gatehouse validate delivery entries, and keeps a basic history of delivery activity.

## Overview

QuickPass Delivery was designed to reduce manual coordination between residents, delivery drivers, and security staff. The app focuses on a simple flow:

1. The resident activates an expected delivery.
2. The app generates a temporary QuickPass code.
3. The gatehouse or delivery staff validates the code.
4. The delivery is tracked in a basic access history.
5. The resident and delivery person can communicate through a chat flow.

## Features

- Resident panel to activate or cancel an expected delivery
- Temporary access code generation using the `QP-` format
- Gatehouse validation flow for access codes
- Delivery history and control dashboard
- Chat prototype between resident and delivery person
- Tab-based navigation with Expo Router
- Mobile-first interface for iOS and Android

## Tech Stack

- Expo
- React Native
- Expo Router
- JavaScript
- Ionicons

## Project Structure

```text
app/
  _layout.js       Tab navigation
  index.js         Home and role selection
  residente.js     Resident delivery flow
  caseta.js        Gatehouse validation flow
  admin.js         Delivery history and metrics
  chat.js          Resident-delivery chat prototype
docs/
  prototype-overview.md
```

## Run Locally

```bash
npm install
npm run start
```

Then open the project with Expo Go, an iOS simulator, an Android emulator, or the web preview.

## Current Status

This repository contains a working Expo/React Native prototype. The QR and validation logic are simulated for the MVP, so the project can demonstrate the user flow without requiring a backend.

## Roadmap

- Generate real QR codes instead of simulated access codes
- Add camera scanning for the gatehouse flow
- Store access history in Firebase or another backend
- Add authentication and role-based access
- Send push notifications when a delivery reaches the gate
- Replace simulated chat with real-time messaging

## Documentation

- [Prototype overview](docs/prototype-overview.md)

## Author

Created by [Alejandro Rodriguez Bear](https://github.com/abearrr).
