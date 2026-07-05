# OCR Reader 📷📝

A React Native mobile application that uses **Google ML Kit** to recognize and extract text from images. The app captures an image using the device camera and performs on-device Optical Character Recognition (OCR) without requiring an internet connection.

## ✨ Features

* 📷 Capture images using the device camera
* 🔍 Extract text using Google ML Kit OCR
* ⚡ Fast on-device text recognition
* 📱 Built with React Native and Expo Development Client
* 🌐 Offline text recognition (no internet required)

## 🛠️ Tech Stack

* React Native
* Expo
* Expo Development Client
* TypeScript
* React Navigation
* Expo Camera
* Google ML Kit Text Recognition

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repository>.git
```

### 2. Navigate to the project

```bash
cd <your-repository>
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npx expo start --dev-client
```

> **Note:** This project uses **Expo Development Client** because Google ML Kit requires native modules. It will **not work with Expo Go**.

## 📸 Application Workflow

```
Home Screen
      ↓
Open Camera
      ↓
Capture Image
      ↓
Google ML Kit OCR
      ↓
Extract Text
      ↓
Display Recognized Text
```

