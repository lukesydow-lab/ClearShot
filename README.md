# ClearShot

A React Native / Expo app that helps you reclaim storage by identifying and removing blurry, off-frame, and disposable photos — and losslessly compressing the ones you keep.

## Features

- **Smart Scan** — Detects blurry and off-frame photos using lightweight image analysis
- **Batch Review** — Preview flagged photos and selectively delete them
- **Lossless Compression** — Reduces file size of photos and videos without visible quality loss
- **Adjustable Sensitivity** — Tune blur detection and compression quality in Settings

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- iOS Simulator / Android Emulator, or the [Expo Go](https://expo.dev/go) app on your phone

### Install

```bash
npm install
```

### Run

```bash
npx expo start
```

Scan the QR code with Expo Go, or press `i` for iOS simulator / `a` for Android.

## Project Structure

```
app/
  (tabs)/
    index.tsx       # Scan screen
    compress.tsx    # Compress screen
    settings.tsx    # Settings screen
  review.tsx        # Review & delete flagged photos
hooks/
  usePhotoStore.ts  # Global state for scan results
  useSettingsStore.ts  # User preferences
utils/
  photoScanner.ts   # Blur & off-frame detection logic
  compressor.ts     # Image compression logic
```

## Tech Stack

- [Expo](https://expo.dev/) + [Expo Router](https://expo.github.io/router/)
- [expo-media-library](https://docs.expo.dev/versions/latest/sdk/media-library/)
- [expo-image-manipulator](https://docs.expo.dev/versions/latest/sdk/imagemanipulator/)
- [Zustand](https://github.com/pmndrs/zustand) for state management
