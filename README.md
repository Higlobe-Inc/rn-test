# Test Higlobe

Starter project for the Higlobe mobile engineering challenge. It includes a mock login screen, a fake auth API, and NativeWind (Tailwind) for styling.

**Read the full assignment here → [CHALLENGE.md](./CHALLENGE.md)**

---

## What's already in the repo

- Login screen mockup (`src/screens/LoginScreen.tsx`)
- Mock login API with multiple response statuses (`src/api/mockAuthApi.ts`)
- Auth types and flow state definitions (`src/types/auth.ts`)
- Login hook with TODO placeholders for routing (`src/hooks/useLogin.ts`)

The wiring — navigation, customer status check, auth guards, and the onboarding/dashboard screens — is **intentionally left for you to implement**. See [CHALLENGE.md](./CHALLENGE.md) for details.

---

## Tech stack

- [Expo](https://expo.dev/) SDK 56
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)

---

## Getting started

### Prerequisites

- Node.js (LTS)
- npm
- [Expo Go](https://expo.dev/go) on a physical device, or Xcode / Android Studio for simulators

### Install and run

```bash
npm install
npm start
```

Then press `i` for iOS, `a` for Android, or scan the QR code with Expo Go.

If styles do not apply after setup, clear the Metro cache:

```bash
npm start -- --clear
```

---

## Demo login accounts

Password for all accounts: `password`

| Email | Login status |
|---|---|
| `user@example.com` | Success |
| `mfa@example.com` | MFA required |
| `reset@example.com` | Password reset required |
| `verify@example.com` | Email verification pending |
| `locked@example.com` | Account locked |
| Any other email | Invalid credentials |

You'll extend this pattern for the **customer status** endpoint as part of the challenge.

---

## Project structure

```
src/
├── api/
│   └── mockAuthApi.ts    # Mock login endpoint (extend with customer status)
├── hooks/
│   └── useLogin.ts       # Login hook — TODOs for you to complete
├── screens/
│   └── LoginScreen.tsx   # Login UI
└── types/
    └── auth.ts           # Auth types (extend as needed)
```

---

## Scripts

| Command | Description |
|---|---|
| `npm start` | Start Expo dev server |
| `npm run ios` | Start on iOS simulator |
| `npm run android` | Start on Android emulator |
| `npm run web` | Start web preview |
