# Aarogya AI — Frontend Developer & Integration Guide

Comprehensive technical reference for the **Aarogya AI** frontend (`frontend/mobile`), written for teammates **Aakanksha** (Backend / Wellness) and **Jui** (Yoga ML) and their AI coding agents.

> **Current Build Status:** Frontend-first implementation. All UI screens, navigation flows, form validation, standalone client features (camera preview, guided yoga timer, offline breathing timer, food photo picker), and API service boundaries are implemented. Backend persistence, FastAPI endpoints, database storage, and ML pose inference are **not yet connected**.

---

## A. Frontend Overview

- **Purpose:** Cross-platform frontend for Aarogya AI — an AI-powered Yoga Pose Corrector and Personalised Fitness & Wellness Coach.
- **Core Stack:** React Native (`0.88.2`), Expo SDK 58 (`~58.1.2`), TypeScript (`~6.0.3`), Expo Router (`~58.0.35`), and React Native Web (`~0.21.4`).
- **Architecture:** File-based routing with Expo Router (`src/app/`), modular feature screens (`src/components/<feature>/`), centralized design tokens (`src/theme/tokens.ts`), React Contexts for temporary session state (`src/context/`), typed domain contracts (`src/types/`), and backend-ready service boundaries (`src/services/`).
- **Platform Support:** Responsive layouts across **Desktop Web** (`>= 1024px`), **Tablet** (`640px – 1023px`), and **Mobile** (`< 640px`, Android/iOS/Web), with SSR hydration protection in `useResponsiveLayout`.
- **Implementation Status:**
  - **Implemented (Frontend UI & Session State):** Authentication UI, 5-step Onboarding, Home Dashboard, 6 Yoga screens, 6 Wellness screens, Progress dashboard & charts, Profile, Settings, Help & Support, and Logout confirmation dialog.
  - **Awaiting Backend / ML Integration:** Account creation/login/logout sessions, permanent profile & log persistence, push notification delivery, nutrition analysis & diet plans, progress history sync, live MediaPipe/Random Forest pose inference, and AI Assistant chatbot.

---

## B. Technology Stack

Packages verified from `frontend/mobile/package.json`:

| Category | Package | Role in Frontend |
| --- | --- | --- |
| **Core Runtime** | `react` (`19.3.0`), `react-dom` (`19.3.0`), `react-native` (`0.88.2`) | Cross-platform UI runtime |
| **Expo SDK** | `expo` (`~58.1.2`), `expo-constants`, `expo-device`, `expo-linking`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `expo-web-browser` | Managed Expo 58 runtime, splash screen, deep linking, platform metadata |
| **Routing** | `expo-router` (`~58.0.35`), `react-native-screens`, `react-native-safe-area-context`, `react-native-gesture-handler` | Typed file-based navigation, stacks, safe area handling |
| **TypeScript** | `typescript` (`~6.0.3`), `@types/react` (`~19.3.0`) | Strict static typing (`experiments.typedRoutes: true` in `app.json`) |
| **Typography** | `@expo-google-fonts/sora`, `@expo-google-fonts/dm-sans`, `@expo-google-fonts/cormorant-garamond`, `@expo-google-fonts/noto-sans-devanagari`, `expo-font` | Brand headings (Sora), UI/body (DM Sans), editorial quotes (Cormorant Garamond), Devanagari support |
| **Media & Camera** | `expo-camera` (`~58.0.15`), `expo-image` (`~58.0.19`), `expo-image-picker` (`~58.0.10`) | Live camera preview for Pose Correction, optimized local images, food photo gallery/camera capture |
| **Graphics & Icons** | `lucide-react-native` (`^1.90.0`), `react-native-svg` (`15.16.0`), `expo-linear-gradient` (`~58.0.4`) | Crisp UI icons, custom SVG charts in Progress, editorial gradient scrims |
| **Animations** | `react-native-reanimated` (`4.7.1`), `react-native-worklets` (`0.13.0`) | Collapsible desktop sidebar animation |

---

## C. Project Directory Structure

```text
frontend/mobile/
├── app.json                         # Expo config (typedRoutes, reactCompiler, expo-camera permission)
├── package.json                     # Dependencies and npm scripts
├── assets/
│   └── images/                      # Local verified photography & app icons
└── src/
    ├── app/                         # Expo Router route entrypoints
    │   ├── _layout.tsx              # RootLayout: font loading, SplashScreen, SafeAreaProvider, OnboardingSessionProvider
    │   ├── index.tsx                # '/' -> LoginScreen
    │   ├── signup.tsx               # '/signup' -> SignupScreen
    │   ├── forgot-password.tsx      # '/forgot-password' -> ForgotPasswordScreen
    │   ├── explore.tsx              # Unused Expo starter template file (not linked)
    │   ├── onboarding/              # 5-step onboarding stack
    │   │   ├── _layout.tsx
    │   │   ├── personal-details.tsx
    │   │   ├── yoga-experience.tsx
    │   │   ├── wellness-goals.tsx
    │   │   ├── lifestyle-preferences.tsx
    │   │   └── health-safety.tsx
    │   └── (dashboard)/             # Authenticated-shell routes wrapped in YogaSessionProvider + WellnessSessionProvider
    │       ├── _layout.tsx
    │       ├── home.tsx
    │       ├── yoga.tsx
    │       ├── yoga-library.tsx
    │       ├── yoga-pose/[id].tsx
    │       ├── pose-correction.tsx
    │       ├── guided-practice.tsx
    │       ├── yoga-completion.tsx
    │       ├── wellness.tsx
    │       ├── wellness-hydration.tsx
    │       ├── wellness-sleep.tsx
    │       ├── wellness-activity.tsx
    │       ├── wellness-nutrition.tsx
    │       ├── wellness-mindfulness.tsx
    │       ├── progress.tsx
    │       ├── profile.tsx
    │       ├── settings.tsx
    │       └── help-support.tsx
    ├── components/
    │   ├── auth/                    # LoginScreen, SignupScreen, ForgotPasswordScreen, AuthLayout, EditorialMediaPanel
    │   ├── brand/                   # AarogyaWordmark
    │   ├── dashboard/               # DashboardShell, DashboardSidebar, DashboardBottomNav, DashboardHeader, LogoutConfirmModal, etc.
    │   ├── onboarding/              # 5 onboarding screens + OnboardingProgressHeader, SelectableOptionCard, etc.
    │   ├── yoga/                    # YogaHome, YogaLibrary, PoseDetails, PoseCorrection, GuidedPractice, Completion, Camera & Media components
    │   ├── wellness/                # WellnessScreen, 5 tracker/pillar screens, NutritionFoodPhotoAnalyzer, WellnessBackHeader
    │   ├── progress/                # ProgressScreen, Hero, module summary cards, and charts/ (Line, Bar, CircularGoal)
    │   ├── profile/                 # ProfileScreen, Overview, WellnessSummary, AccountSettings, SectionEditorModal
    │   ├── settings/                # SettingsScreen
    │   ├── help/                    # HelpSupportScreen
    │   └── ui/                      # FormInput, PrimaryButton, CheckboxField, StatusBanner
    ├── context/                     # Session-only React Context providers
    │   ├── OnboardingSessionContext.tsx
    │   ├── YogaSessionContext.tsx
    │   └── WellnessSessionContext.tsx
    ├── data/
    │   ├── yogaCatalog.ts           # 4 YOGA_STYLES, 12 YOGA_POSES, and YOGA_ROUTINES
    │   └── profileOptions.ts        # Option metadata shared between Onboarding, Profile, and Progress
    ├── hooks/
    │   ├── useDashboardNavigation.ts
    │   ├── useGuidedPracticeSession.ts
    │   └── useResponsiveLayout.ts
    ├── services/                    # Backend-ready API boundary stubs (no mock persistence)
    │   ├── authService.ts
    │   ├── onboardingService.ts
    │   ├── profileService.ts
    │   ├── progressService.ts
    │   └── wellnessService.ts
    ├── theme/
    │   └── tokens.ts                # Colors, ModuleThemes, FontFamilies, Typography, Spacing, Radii, Shadows, Breakpoints
    ├── types/                       # TypeScript domain contracts (auth, dashboard, onboarding, profile, progress, wellness, yoga)
    └── utils/                       # dashboardTime.ts, validation.ts, onboardingValidation.ts, yogaHelpers.ts
```

---

## D. Navigation Architecture

- **Expo Router Structure:**
  - Root `src/app/_layout.tsx` loads fonts (`Sora`, `DM Sans`, `Cormorant Garamond`), hides the splash screen once ready, and wraps all routes in `SafeAreaProvider` and `OnboardingSessionProvider`.
  - `src/app/onboarding/_layout.tsx` provides a headerless `Stack` for the 5 onboarding steps.
  - `src/app/(dashboard)/_layout.tsx` wraps all main application routes in `YogaSessionProvider` and `WellnessSessionProvider`.
- **`DashboardShell` (`src/components/dashboard/DashboardShell.tsx`):**
  - Renders `DashboardSidebar` on desktop (`>= 1024px`) with collapsible width (`248px` ↔ `78px` via `react-native-reanimated`), `DashboardHeader` at the top, scrollable content container, and `DashboardBottomNav` on tablet/mobile (`< 1024px`).
  - Supports `immersive={true}` mode (used by fullscreen Pose Correction and Guided Practice) to hide sidebar, header, and bottom navigation.
  - Intercepts sidebar `logout` clicks globally to open `LogoutConfirmModal`.
- **Active Route & Navigation Helper:**
  - `useDashboardNavigation(currentRouteKey)` (`src/hooks/useDashboardNavigation.ts`) manages `activeNavKey` highlighting, `DashboardNoticeBar` feedback, and typed navigation helpers (`navigateToRoute`, `navigateToPoseDetails`, `navigateToPoseCorrection`, `navigateToGuidedPractice`, `navigateToLoginPreview`).

### Route Table

| Screen | Route | Purpose | Key Components |
| --- | --- | --- | --- |
| **Login** | `/` | Sign-in form UI + validation | `LoginScreen`, `AuthLayout`, `EditorialMediaPanel` |
| **Signup** | `/signup` | Registration form UI + validation | `SignupScreen`, `AuthLayout` |
| **Forgot Password** | `/forgot-password` | Password reset request UI | `ForgotPasswordScreen`, `AuthLayout` |
| **Personal Details** | `/onboarding/personal-details` | Step 1/5: name, DOB, height, weight | `PersonalDetailsScreen`, `DateOfBirthField`, `SegmentedUnitToggle` |
| **Yoga Experience** | `/onboarding/yoga-experience` | Step 2/5: level, frequency, duration | `YogaExperienceScreen`, `SelectableOptionCard` |
| **Wellness Goals** | `/onboarding/wellness-goals` | Step 3/5: multi-select wellness goals | `WellnessGoalsScreen`, `SelectableOptionCard` |
| **Lifestyle Preferences** | `/onboarding/lifestyle-preferences` | Step 4/5: duration, time, intensity, equipment | `LifestylePreferencesScreen` |
| **Health & Safety** | `/onboarding/health-safety` | Step 5/5: injuries, restrictions, notes | `HealthSafetyScreen` |
| **Home Dashboard** | `/home` | Central overview, quick actions, explore | `DashboardHomeScreen`, `DashboardShell`, `DashboardQuickActions` |
| **Yoga Home** | `/yoga` | Styles, experience levels, featured poses, coach | `YogaHomeScreen`, `YogaHeroSection`, `YogaStylesSection` |
| **Yoga Library** | `/yoga-library` | Searchable, filterable catalog of 12 poses | `YogaLibraryScreen`, `YogaPoseCard`, `YogaPoseMedia` |
| **Pose Details** | `/yoga-pose/[id]` | Dynamic pose guide, steps, cues, precautions | `YogaPoseDetailsScreen`, `YogaPoseMedia` |
| **AI Pose Correction** | `/pose-correction` | Live camera framing + pending ML panel | `PoseCorrectionScreen`, `PoseCameraStage`, `PoseAssessmentPanel` |
| **Guided Practice** | `/guided-practice` | Step-by-step timed routine player | `GuidedPracticeScreen`, `GuidedCurrentPoseStage`, `GuidedPracticeControls` |
| **Session Completion** | `/yoga-completion` | Session summary + mood reflection | `YogaSessionCompletionScreen`, `GuidedSessionOutcomeCard` |
| **Wellness Home** | `/wellness` | Hub for the 5 wellness pillars | `WellnessScreen` |
| **Hydration Tracker** | `/wellness-hydration` | Water intake + optional target (session-only) | `WellnessHydrationScreen`, `WellnessBackHeader` |
| **Sleep Tracker** | `/wellness-sleep` | Manual sleep duration, times & quality | `WellnessSleepScreen`, `WellnessBackHeader` |
| **Activity Tracker** | `/wellness-activity` | Manual activity type, duration & date | `WellnessActivityScreen`, `WellnessBackHeader` |
| **Nutrition** | `/wellness-nutrition` | Food photo upload/preview + meal notes | `WellnessNutritionScreen`, `NutritionFoodPhotoAnalyzer` |
| **Mindfulness & Recovery** | `/wellness-mindfulness` | Working offline breathing timer + recovery guides | `WellnessMindfulnessScreen` |
| **Progress** | `/progress` | Charts (`7D`/`30D`/`90D`), history & goals | `ProgressScreen`, `ProgressLineChart`, `ProgressBarChart`, `ProgressCircularGoalChart` |
| **Profile** | `/profile` | Profile overview, session editor & settings links | `ProfileScreen`, `ProfileOverviewCard`, `ProfileSectionEditorModal` |
| **Settings** | `/settings` | App preferences, reminder toggles, privacy | `SettingsScreen` |
| **Help & Support** | `/help-support` | Getting started, guides, FAQs, troubleshooting | `HelpSupportScreen` |

---

## E. Screen-by-Screen Documentation

### 1. Authentication
- **Login (`/`)**, **Signup (`/signup`)**, **Forgot Password (`/forgot-password`)**:
  - **UI & Components:** Shared split-screen `AuthLayout` + `EditorialMediaPanel` + `FormInput` + `PrimaryButton` + `StatusBanner`.
  - **State & Behaviour:** Client-side validation (`utils/validation.ts`) runs before calling `submitLoginRequest`, `submitSignupRequest`, or `submitForgotPasswordRequest` in `src/services/authService.ts`. Currently returns `status: 'unintegrated'` with an honest banner and provides navigation links to preview `/onboarding/personal-details` or `/home`.

### 2. Onboarding (5-Step Flow)
- **Screens:** `PersonalDetailsScreen`, `YogaExperienceScreen`, `WellnessGoalsScreen`, `LifestylePreferencesScreen`, `HealthSafetyScreen`.
- **State & Behaviour:** Values are stored in `OnboardingSessionContext` (React memory only) and validated via `utils/onboardingValidation.ts`. Each step calls its respective stub in `src/services/onboardingService.ts` and advances to the next step; completion navigates to `/home` with session values visible in `Profile` and `Progress`.

### 3. Home Dashboard (`/home`)
- **UI Elements:** `DashboardWelcomeSection`, `DashboardProgressCard` (empty state until backend sync), `DashboardDailyWellness` (4 metric tiles showing `Not recorded`), `DashboardQuickActions` (routes to `/guided-practice`, `/pose-correction`, `/wellness-hydration`, `/wellness`), and `DashboardExploreSection`.
- **State:** Reads `UNAVAILABLE_BACKEND_PROGRESS` / empty states; no fake metrics are rendered.

### 4. Yoga Module (6 Screens)
- **Yoga Home (`/yoga`):** `YogaHeroSection`, `YogaStylesSection` (4 styles), `YogaExperienceLevels`, `YogaFeaturedPoses`, and `YogaPoseCoachCard` (links to `/pose-correction`).
- **Yoga Library (`/yoga-library`):** Search bar (matches English and Sanskrit names via `filterYogaPoses`), Category chips, Difficulty filter chips, and `YogaPoseCard` grid (`12` poses from `src/data/yogaCatalog.ts`).
- **Pose Details (`/yoga-pose/[id]`):** Dynamic route resolving `id` via `findYogaPoseById`. Displays `YogaPoseMedia`, overview, step-by-step instructions, alignment cues, benefits, precautions, related poses, and buttons to launch `/pose-correction?poseId=<id>` or `/guided-practice?poseId=<id>`.
- **AI Pose Correction (`/pose-correction`):**
  - `PoseSelectionBar` (choose target pose from catalog).
  - `PoseCameraStage` (`expo-camera` `CameraView` + `Camera.requestCameraPermissionsAsync`, front/back flip, mirror toggle, silhouette guide toggle, pause/resume, fullscreen mode with `Escape` key exit on web, and `PoseFullscreenGuidancePanel`).
  - `PoseAssessmentPanel` (renders `PENDING_ASSESSMENT_STATE` with `status: 'ml_not_integrated'`).
- **Guided Practice (`/guided-practice`):** Driven by `useGuidedPracticeSession` hook and `YOGA_ROUTINES` (`Morning Mobility Flow`, `Balanced Alignment Practice`, `Evening Wind-Down`). Supports Play/Pause, Next/Previous pose, Skip, End Early, countdown timer, and routes to `/yoga-completion`.
- **Session Completion (`/yoga-completion`):** Reads `lastSessionRecord` from `YogaSessionContext`, displays poses completed and elapsed duration, allows session-only reflection selection (`Calm`, `Energised`, `Relaxed`, `Tired`, `Other`), and links to `/yoga`, `/yoga-library`, or `/progress`.

### 5. Wellness Module (6 Implemented Screens)
All 6 screens exist and are backed by `WellnessSessionContext` (session-only memory) and `src/services/wellnessService.ts`:
- **Wellness Home (`/wellness`):** Hero banner + 5 distinct pillar cards linking to each dedicated screen.
- **Hydration Tracker (`/wellness-hydration`):** `ml` / `glasses (250 ml)` segmented unit toggle, quick-add buttons, custom amount input, optional session target editor, and session log list.
- **Sleep Tracker (`/wellness-sleep`):** Manual entry only (explicitly labelled that automatic sleep/wearable monitoring is not connected). Inputs for hours, minutes, bedtime, wake time, quality rating (`Restorative`, `Good`, `Light`, `Restless`), and notes.
- **Activity Tracker (`/wellness-activity`):** Activity type chips, custom activity label, duration (min), optional date/time note, and session activity history.
- **Nutrition (`/wellness-nutrition`):** `NutritionFoodPhotoAnalyzer` (gallery upload + camera capture via `expo-image-picker`, image preview, replace/remove, and **Analyse Food** button calling `analyzeFoodPhoto()` which honestly reports the image-analysis service is pending integration) + meal slot notes (`Breakfast`, `Lunch`, `Dinner`, `Snack`).
- **Mindfulness & Recovery (`/wellness-mindfulness`):** Functional offline **Guided Breathing Timer** (4-7-8, Box Breathing, Sama Vritti) with Start/Pause/Resume/Reset controls and live phase countdown, plus recovery guidance cards.

### 6. Progress (`/progress`)
- **UI Elements:** `ProgressOverviewHero`, filter tabs (`All Overview`, `Yoga Practice`, `Wellness History`, `Goals & Milestones`), `ProgressYogaCard`, `ProgressWellnessHistoryCard`, `ProgressGoalsAchievementsCard`, and 6 reusable SVG charts (`ProgressLineChart`, `ProgressBarChart`, `ProgressCircularGoalChart`) with `7D` / `30D` / `90D` timeframe selectors.
- **State:** Reads `UNAVAILABLE_BACKEND_PROGRESS` (`src/services/progressService.ts`), `lastSessionRecord` from `YogaSessionContext` (tagged `Current sitting only · Not saved`), and `wellnessGoals.selectedGoals` from `OnboardingSessionContext`. Empty charts show clean icon badges with concise messages (never fake curves or bars).

### 7. Profile (`/profile`)
- **UI Elements:** `ProfileOverviewCard` (shows session name if entered in onboarding, otherwise honest empty state), `ProfileWellnessSummaryCard` (Personal Details, Yoga Experience, Wellness Goals, Lifestyle Preferences, Health & Safety), `ProfileSectionEditorModal` (edits `OnboardingSessionContext` for the current session), and `ProfileAccountSettingsCard`.

### 8. Settings (`/settings`) and Help & Support (`/help-support`)
- **Status:** Implemented as frontend screens connected to the desktop sidebar and back-navigation buttons.
- **Settings:** App Preferences (Light mode active, Dark mode disabled; English active, Hindi disabled; session-only unit toggles and Guided Practice Cues switch), 5 Notification preview switches (labelled as awaiting backend delivery), Account Settings links to `/profile` + unavailable Password & Authentication row, and Privacy & Accessibility (honest frontend-only data notice + Reduced Motion switch).
- **Help & Support:** Getting Started, Using Aarogya AI, expandable FAQ accordion, Troubleshooting (camera permissions, camera unavailable, navigation, display), and Pre-release Contact Support notice (no fabricated contact details or ticket forms).

### 9. AI Assistant
- **Status:** **Planned only.** No AI chat screen, route, or service stub exists in the current frontend codebase.

---

## F. Shared Components

Reuse these existing components before creating new ones:

| Component | File Path | Purpose |
| --- | --- | --- |
| `DashboardShell` | `src/components/dashboard/DashboardShell.tsx` | Responsive desktop sidebar + header + mobile bottom nav + Logout modal wrapper |
| `DashboardSidebar` | `src/components/dashboard/DashboardSidebar.tsx` | Collapsible desktop navigation rail |
| `DashboardBottomNav` | `src/components/dashboard/DashboardBottomNav.tsx` | Tablet/mobile bottom tab bar for the 5 primary routes |
| `DashboardNoticeBar` | `src/components/dashboard/DashboardNoticeBar.tsx` | Inline feedback banner for session/unintegrated notices |
| `LogoutConfirmModal` | `src/components/dashboard/LogoutConfirmModal.tsx` | Confirmation modal wired to `requestAccountLogout()` |
| `FormInput` | `src/components/ui/FormInput.tsx` | Accessible text input with label, icon, and error text |
| `PrimaryButton` | `src/components/ui/PrimaryButton.tsx` | Branded Forest Green CTA button with loading state |
| `StatusBanner` | `src/components/ui/StatusBanner.tsx` | Info/error status banner for auth and onboarding forms |
| `SegmentedUnitToggle` | `src/components/onboarding/SegmentedUnitToggle.tsx` | Reusable unit selector pill (`cm`/`ft`, `kg`/`lbs`, `ml`/`glasses`) |
| `SelectableOptionCard` | `src/components/onboarding/SelectableOptionCard.tsx` | Single/multi-select option card used across onboarding |
| `WellnessBackHeader` | `src/components/wellness/WellnessBackHeader.tsx` | Consistent back-to-Wellness header for sub-screens |
| `YogaPoseMedia` | `src/components/yoga/YogaPoseMedia.tsx` | Renders verified pose image or clean `"Pose photo pending"` placeholder |
| `PoseCameraStage` | `src/components/yoga/PoseCameraStage.tsx` | `expo-camera` lifecycle, permissions, flip, mirror, guide, fullscreen |
| `ProgressLineChart` | `src/components/progress/charts/ProgressLineChart.tsx` | Responsive SVG line chart with `7D`/`30D`/`90D` controls & empty state |
| `ProgressBarChart` | `src/components/progress/charts/ProgressBarChart.tsx` | Responsive SVG grouped/single bar chart with legend & empty state |
| `ProgressCircularGoalChart` | `src/components/progress/charts/ProgressCircularGoalChart.tsx` | SVG ring chart rendered only when valid target & recorded value exist |

---

## G. Design System (`src/theme/tokens.ts`)

All new components must import from `@/theme/tokens` rather than hardcoding colours or font names.

- **Core Colours:**
  - Primary Brand: `forestGreen` (`#244B3C`), `deepGreen` (`#19372D`), `sage` (`#91A88B`), `sageSoft` (`#E9F0EA`)
  - Backgrounds: `warmAlabaster` (`#F7F2EA`), `warmSand` (`#F2E9DB`), `sidebarSurface` (`#EFE7DA`), `creamSurface` (`#FBF8F3`), `white` (`#FFFFFF`)
  - Accents: `terracotta` (`#C47D5A`), `terracottaAccessible` (`#9F5C3D`), `apricotPeach` (`#E8B89E`), `peachSoft` (`#F7E7DD`), `mutedGold` (`#D5B77A`), `goldSoft` (`#F6EEDB`), `dustyRose` (`#B87D82`), `roseSoft` (`#F5EAEB`), `mistLavender` (`#A59BC2`), `lavenderAccessible` (`#5B5178`), `lavenderSoft` (`#EFEBF5`), `aqua` (`#7CB3BF`), `aquaAccessible` (`#246473`), `aquaSoft` (`#E8F4F6`)
  - Text & Borders: `deepCharcoal` (`#262B27`), `warmUmber` (`#5D5E57`), `textMuted` (`#68675F`), `borderSubtle` (`#E1D6C4`), `error` (`#B54B3C`)
- **Typography (`FontFamilies`):**
  - Headings: `Sora_400Regular` / `500Medium` / `600SemiBold` / `700Bold` / `800ExtraBold`
  - Body & UI: `DMSans_400Regular` / `500Medium` / `600SemiBold` / `700Bold`
  - Editorial Accents: `CormorantGaramond_400Regular` / `500Medium` / `600SemiBold` / `_Italic`
  - Devanagari: `@expo-google-fonts/noto-sans-devanagari` is installed in `package.json` for Devanagari rendering support.
- **Spacing, Radii & Breakpoints:**
  - `Spacing`: `xs: 4`, `sm: 8`, `md: 12`, `base: 16`, `lg: 20`, `xl: 24`, `xxl: 32`, `xxxl: 44`
  - `Radii`: `sm: 10`, `input: 14`, `button: 14`, `card: 20`, `hero: 22`, `pill: 999`
  - `Breakpoints`: `tablet: 640`, `desktop: 1024`
- **Module Themes (`ModuleThemes`):**
  - **Home / Overall:** Forest Green + Warm Sand + Peach
  - **Yoga:** Forest Green + Sage + Muted Gold
  - **Wellness:** Terracotta + Peach + Dusty Rose + Aqua (Hydration) + Lavender (Sleep/Mindfulness)
  - **Progress:** Forest Green (Overview), Sage (Yoga), Aqua (Hydration), Lavender (Sleep), Terracotta (Activity), Muted Gold (Goals)

---

## H. Data Handling and State Management

- **Form & Session State:**
  - Local form inputs use React `useState` with validation helpers in `src/utils/validation.ts` and `src/utils/onboardingValidation.ts`.
  - Cross-screen session state lives in three React Contexts (`OnboardingSessionContext`, `YogaSessionContext`, `WellnessSessionContext`). Nothing is written to `AsyncStorage`, `localStorage`, or a database.
- **Service Layer (`src/services/`):**
  - `authService.ts`, `onboardingService.ts`, `profileService.ts`, `wellnessService.ts`, and `progressService.ts` act as typed async boundaries. They currently return `{ status: 'unintegrated', message: ... }` or empty `UNAVAILABLE_BACKEND_PROGRESS` constants.
- **Empty & Unavailable States:**
  - When backend data is absent, screens render explicit empty/unavailable states (e.g., `No yoga sessions recorded yet`, `Awaiting Aakanksha's nutrition & diet integration`, `AI posture assessment is not yet integrated`).
- **Strict No-Mock Rule:** Do **not** insert dummy users, fake streaks, synthetic chart points, sample calorie estimates, or simulated AI responses. Keep all empty/unavailable states honest until real backend/ML responses arrive.

---

## I. Backend Integration Guide for Aakanksha (FastAPI + PostgreSQL)

Connect FastAPI endpoints inside `src/services/` without rewriting UI components. Keep UI components decoupled from HTTP transport (`fetch`/auth headers).

| Domain | Existing Types (`src/types/`) | Existing State / Forms | Service Boundary (`src/services/`) |
| --- | --- | --- | --- |
| **Auth** | `LoginFormValues`, `SignupFormValues`, `ForgotPasswordFormValues`, `AuthActionResult` (`auth.ts`) | `LoginScreen`, `SignupScreen`, `ForgotPasswordScreen`, `LogoutConfirmModal` | `authService.ts` (`submitLoginRequest`, `submitSignupRequest`, `submitForgotPasswordRequest`) & `profileService.ts` (`requestAccountLogout`) |
| **Onboarding & Profile** | `PersonalDetailsPayload`, `YogaExperiencePayload`, `WellnessGoalsPayload`, `LifestylePreferencesPayload`, `HealthSafetyPayload`, `ProfileAccountIdentity` (`onboarding.ts`, `profile.ts`) | `OnboardingSessionContext`, 5 onboarding screens, `ProfileScreen`, `ProfileSectionEditorModal` | `onboardingService.ts` & `profileService.ts` |
| **Hydration, Sleep & Activity** | `HydrationLogEntry`, `SleepLogEntry`, `ActivityLogEntry`, `BackendWellnessSummary` (`wellness.ts`) | `WellnessSessionContext`, `WellnessHydrationScreen`, `WellnessSleepScreen`, `WellnessActivityScreen` | `wellnessService.ts` (`submitHydrationLog`, `submitSleepLog`, `submitActivityLog`) |
| **Nutrition & Food Photo** | `NutritionMealNote`, `FoodPhotoAsset`, `FoodPhotoAnalysisResult` (`wellness.ts`) | `WellnessNutritionScreen`, `NutritionFoodPhotoAnalyzer` | `wellnessService.ts` (`submitNutritionMealNote`, `analyzeFoodPhoto`) |
| **Mindfulness** | `MindfulnessBreathingPattern` (`wellness.ts`) | `WellnessMindfulnessScreen` | `wellnessService.ts` (future session logging) |
| **Progress & History** | `BackendProgressOverview`, `ProgressSeries`, `ProgressBarDatum`, `ProgressGoalRingData`, `ProgressAchievementRecord` (`progress.ts`) | `ProgressScreen`, `ProgressLineChart`, `ProgressBarChart`, `ProgressCircularGoalChart` | `progressService.ts` (replace `UNAVAILABLE_BACKEND_PROGRESS` with real API fetches) |
| **AI Assistant (Planned)** | Not yet created | No UI implemented yet | Proposed future service & screen once backend chat API is ready |

> **Note on Endpoints:** Comments in `src/services/*.ts` list *proposed* REST paths (e.g., `/api/v1/wellness/hydration`, `/api/v1/progress/overview`) as starting proposals only. Final URL paths, auth tokens, and JSON schemas should be agreed upon between frontend and backend before wiring `fetch` calls.

---

## J. Yoga ML Integration Guide for Jui (MediaPipe + OpenCV + Random Forest)

Adapt ML pose detection and alignment scoring to the existing Yoga routes, pose IDs, and panel props rather than rebuilding the Yoga UI.

1. **Yoga Catalog & IDs (`src/data/yogaCatalog.ts`, `src/types/yoga.ts`):**
   - Preserve existing pose `id` values (`tadasana`, `virabhadrasana-ii`, `sukhasana`, `garudasana`, `ardha-chandrasana`, `adho-mukha-svanasana`, `prasarita-padottanasana`, `anjaneyasana`, `urdhva-dhanurasana`, `ardha-matsyendrasana`, `pincha-mayurasana`, `balasana`).
   - Note: 4 poses (`sukhasana`, `prasarita-padottanasana`, `anjaneyasana`, `urdhva-dhanurasana`) currently have `image: null` and `imageStatus: 'needs_replacement'` pending verified photography.
2. **Dynamic Pose Details (`/yoga-pose/[id]`):**
   - Routes pass `pose.id` to `/pose-correction?poseId=<id>` and `/guided-practice?poseId=<id>`.
3. **AI Pose Correction (`PoseCorrectionScreen.tsx`, `PoseCameraStage.tsx`, `PoseAssessmentPanel.tsx`):**
   - `PoseCameraStage` manages `expo-camera` permissions (`CameraSessionState`), `CameraView`, front/back camera switching, mirroring, and fullscreen layout.
   - `PoseCorrectionScreen` currently passes `PENDING_ASSESSMENT_STATE` (`PoseAssessmentState` in `src/types/yoga.ts`) to `PoseAssessmentPanel`.
   - **Intended Integration Flow (Not Yet Connected):**
     `PoseCameraStage` camera frames → ML/backend processing (MediaPipe landmarks + Random Forest classifier) → `PoseAssessmentState` → `PoseAssessmentPanel` & `PoseFullscreenGuidancePanel`.
   - **Data Expected by `PoseAssessmentState` (`src/types/yoga.ts`):**
     - `status`: `'ml_not_integrated' | 'detecting' | 'classified' | 'error'`
     - `detectedPoseName`: `string | null`
     - `alignmentStatus`: `string | null`
     - `landmarksReady`: `boolean`
     - `correctiveFeedback`: `readonly string[]`
     - `confidenceScore`: `number | null`
   - *Exact transport (WebSocket vs. frame-upload HTTP) and ML JSON payload schema are not yet defined and should be coordinated before implementation.*
4. **Guided Practice & Session Completion (`/guided-practice`, `/yoga-completion`):**
   - `useGuidedPracticeSession` builds `YogaSessionCompletionRecord` (`routineId`, `routineTitle`, `styleLabel`, `completedPoseCount`, `totalPoseCount`, `elapsedMs`, `status`, `completedAtIso`) in `YogaSessionContext`. Future session-result persistence can read directly from `YogaSessionCompletionRecord`.

---

## K. Running the Frontend

From `frontend/mobile/`:

```bash
# Install dependencies
npm install

# Start Expo dev server (interactive)
npm start

# Open Web preview
npm run web

# Open Android preview (emulator or Expo Go)
npm run android

# Open iOS preview
npm run ios

# Run TypeScript typecheck
npx tsc --noEmit

# Run Expo lint
npm run lint

# Export static/server web build
npx expo export --platform web --output-dir dist
```

*(Note: `package.json` uses React 19 / Expo SDK 58; Node.js LTS `>= 20` is recommended, though no `engines` field is pinned in `package.json`.)*

---

## L. Integration Rules for Teammates

1. **Inspect the existing frontend before making changes.**
2. **Do not redesign or replace existing screens unnecessarily.**
3. **Preserve existing routes and navigation.**
4. **Reuse shared components and design tokens.**
5. **Do not duplicate existing functionality.**
6. **Do not introduce fake/mock data.**
7. **Keep backend and ML logic separate from UI components.**
8. **Avoid modifying unrelated modules.**
9. **Coordinate changes to shared types and data structures.**
10. **Run TypeScript and regression checks after integration.**
11. **Do not change dependencies or project configuration without a genuine requirement.**
12. **Discuss architectural changes before making significant modifications.**
