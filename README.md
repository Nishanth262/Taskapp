# TaskFlow – Task Management Mobile App

## 📱 Overview

TaskFlow is a modern mobile task management application built with **React Native and Expo**.
The app allows users to create, edit, complete, and delete tasks while tracking progress in a clean and responsive interface.

It includes authentication using **Firebase**, allowing users to securely log in and manage their tasks.

---

## ✨ Features

* 🔐 User Authentication (Firebase Email & Password)
* ➕ Add new tasks
* ✏️ Edit existing tasks
* ✅ Mark tasks as completed
* ❌ Delete tasks
* 📊 Task progress tracking
* 🔎 Filter tasks (All / Active / Completed)
* 📱 Clean and responsive UI
* ⚡ Smooth animations and haptic feedback
* 🔄 Pull-to-refresh task list

---

## 🛠️ Tech Stack

**Frontend**

* React Native
* Expo
* TypeScript

**Backend / Services**

* Firebase Authentication
* Firebase Realtime Database

**Libraries**

* Expo Router
* React Native Safe Area Context
* Expo Haptics
* Expo Vector Icons

---

## 📂 Project Structure

```
TaskFlow
│
├── app
│   ├── (app)
│   │   └── tasks.tsx
│   └── (auth)
│       ├── login.tsx
│       └── signup.tsx
│
├── components
│   ├── AddTaskModal.tsx
│   └── TaskItem.tsx
│
├── context
│   ├── AuthContext.tsx
│   └── TaskContext.tsx
│
├── constants
│   └── colors.ts
│
├── android
├── assets
└── README.md
```

---

## 🚀 Installation

### 1️⃣ Clone the repository

```
git clone https://github.com/yourusername/taskflow-app.git
```

```
cd taskflow-app
```

---

### 2️⃣ Install dependencies

```
npm install
```

---

### 3️⃣ Start development server

```
npx expo start
```

You can run the app using:

* Android Emulator
* Expo Go mobile app

---

## 🔑 Firebase Configuration

Create a Firebase project and enable:

* **Email/Password Authentication**
* **Realtime Database**

Create a `.env` file and add:

```
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
```

---

## 📦 APK Build

To build the Android APK:

### Using Android Studio

1. Open the `android` folder in **Android Studio**
2. Click:

```
Build → Build Bundle(s) / APK(s) → Build APK(s)

or

eas build -p android --profile production
```

APK will be generated in:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 📸 Screenshots

| Login Screen        | Tasks Screen        |
| ------------------- | ------------------- |
| Add screenshot here | Add screenshot here |

---

## 📌 Future Improvements

* Task reminders
* Push notifications
* Cloud sync improvements
* Dark mode customization
* Task categories

---


Login credentials for app to test 
---

---

Email: nishanthgowdars07@gmail.com

---

Password: 123456

---

## 👨‍💻 Author

**Nishanth Gowda R S**

GitHub:
https://github.com/Nishanth262

LinkedIn:
https://www.linkedin.com/in/nishanth-gowda-r-s-47590822a/

---

## 📜 License

This project is created for **educational and assignment purposes**.
