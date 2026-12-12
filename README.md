# Aarogya AI

**Aarogya AI** is a final-year project building an AI-powered Yoga Pose Corrector and Personalised Fitness & Wellness Coach.

---

## Core Features

- **Yoga Studio & Library:** Curated yoga styles, searchable 12-pose library, pose details, timed guided practice routines, and session completion summaries.
- **AI Pose Correction (Frontend Ready):** Live camera framing (`expo-camera`), fullscreen alignment mode, and an assessment panel ready for MediaPipe + OpenCV + Random Forest integration.
- **Holistic Wellness (6 Dedicated Screens):** Wellness Home, Hydration Tracker, Sleep Tracker, Activity Tracker, Nutrition (with food photo upload/preview), and Mindfulness & Recovery (with a working offline breathing timer).
- **Progress & Profile:** Custom SVG trend/goal charts (`7D` / `30D` / `90D`), onboarding-backed Profile overview/editor, Settings, Help & Support, and Logout confirmation flow.

---

## Architecture & Tech Stack

- **Frontend (Implemented):** React Native (`0.88.2`), Expo SDK 58, TypeScript (`~6.0.3`), Expo Router (file-based routing with React Native Web support).
- **Backend (Planned):** FastAPI + PostgreSQL (Aakanksha — authentication, persistence, wellness/nutrition services, progress history).
- **Yoga ML (Planned):** MediaPipe, OpenCV, and Random Forest classifier (Jui — live pose detection and alignment feedback).

---

## Repository Structure

```text
aarogya-ai/
├── README.md                 # Project overview (this file)
└── frontend/
    └── mobile/               # Expo + React Native + Web application
        ├── README.md         # Detailed frontend & integration guide
        ├── app.json
        ├── package.json
        ├── assets/images/
        └── src/
```

---

## Development Status

- **Frontend:** UI screens, responsive desktop/tablet/mobile layouts, navigation, form validation, offline breathing timer, camera preview, and typed API service boundaries are implemented without mock/dummy data.
- **Backend & ML:** Not yet implemented in this repository. All empty/unintegrated states are preserved honestly until real endpoints and ML inference are connected.

---

## Getting Started

For full screen-by-screen documentation, design tokens, setup commands, and integration guides for **Aakanksha** and **Jui**, see the **[Frontend Developer & Integration Guide](./frontend/mobile/README.md)**.

```bash
cd frontend/mobile
npm install
npm run web      # Web preview
npm run android  # Android preview
npx tsc --noEmit # TypeScript check
```
