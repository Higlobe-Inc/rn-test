# Candidate Challenge — Test Higlobe

Thanks for taking the time to work on this exercise. The goal is not to build a production-ready app — it's to see how you think, how you structure a React Native codebase, and how you handle real-world flows like auth, protected routes, and status-based navigation.

You'll be working from a starter project that already has a login screen, a mock auth API, and Tailwind styling via NativeWind. Your job is to wire things up and extend them.

Take the time you need. If something is ambiguous, make a reasonable assumption and note it in your README or PR description. We care more about clarity of thought than perfect completeness.

---

## What you're building

Imagine a mobile app where a user logs in and, depending on their **customer onboarding status**, lands in the right place:

- Some users are fully onboarded and should go straight to a **dashboard**
- Some are still going through onboarding and should land on an **onboarding screen**
- Some had their onboarding **rejected** — they also go to the onboarding screen, but with a clear message explaining why

The app should feel intentional: loading states, sensible navigation, and no "leaking" into protected screens when the user isn't authenticated.

---

## Part 1 — Finish the login flow

The starter includes a mock login endpoint in `src/api/mockAuthApi.ts`. It returns different statuses depending on which demo account you use (see the table in that file).

Right now, the login screen calls the API and shows the raw response — but **nothing actually happens after that**. There are TODOs in `src/hooks/useLogin.ts` waiting for you.

Your task:

1. Implement navigation (we recommend **Expo Router** or **React Navigation** — your choice, but keep it consistent)
2. Handle each login response status and route the user accordingly:
   - `success` → continue to the next step (customer status check — see Part 2)
   - `requires_mfa` → MFA screen (can be a simple placeholder)
   - `requires_password_reset` → reset password screen (placeholder is fine)
   - `pending_email_verification` → verify email screen (placeholder is fine)
   - `account_locked` → locked account screen (placeholder is fine)
   - `invalid_credentials` → show an error on the login screen

You don't need pixel-perfect UI for the secondary screens. A simple screen with a title and a back button is enough — we're evaluating flow logic, not design polish.

---

## Part 2 — Authenticated customer status check

After a successful login, the app should make a **second mock request** — this time as an authenticated user — to fetch the customer's onboarding status.

### What to mock

Create a new mock endpoint (e.g. `GET /customer/{id}/status` or similar) that:

- Requires an auth token (simulate this — check that a token is present before returning data)
- Returns one of these statuses:

| Status | Meaning | Where the user should go |
|---|---|---|
| `onboarded` | Customer completed onboarding | **Dashboard** |
| `in_progress` | Customer is still onboarding | **Onboarding screen** |
| `rejected` | Onboarding was rejected | **Onboarding screen** + alert |

### How to trigger different statuses

Follow the same pattern as the login mock: use something predictable so we can test each path easily. For example, different demo login emails could map to different customer statuses, or you could pass a header/param in dev mode. Pick an approach and document it.

### Routing rules

- **`onboarded`** → navigate to a Dashboard screen. Show something simple like the user's name and a "Welcome" message.
- **`in_progress`** → navigate to an Onboarding screen. This can be a multi-step wizard or a single screen — up to you, but it should feel like an incomplete flow (e.g. "Step 2 of 4").
- **`rejected`** → navigate to the **same Onboarding screen**, but display an **alert** (native alert or a modal — your call) explaining that the application was rejected and what the user can do next.

Think about what happens if the user closes the alert — they should still be on the onboarding screen, not stuck in a broken state.

---

## Part 3 — Protect authenticated routes

The README mentions building a **middleware-style guard** for authenticated paths. In practice, this means:

- Unauthenticated users should not be able to reach the dashboard, onboarding, or any post-login screen
- If someone deep-links or navigates back after logging out, they should be redirected to login
- While the customer status request is in flight, show a loading state — don't flash the wrong screen

How you implement this is up to you (route groups, a wrapper component, a custom hook, Expo Router layouts, etc.). Just make it easy to follow.

---

## Stretch goals (optional, but appreciated)

These are not required. Pick what feels relevant and explain your choices if you do.

### Navigation & state

- Persist the auth token so the user stays logged in after closing the app
- Add a logout button that clears session state and returns to login

### Native packages that fit the context

If you want to go further, here are packages that would make sense in a real onboarding/fintech app — use any that you think add value:

| Package | Why it might make sense here |
|---|---|
| `expo-secure-store` | Store the auth token securely instead of plain memory |
| `expo-haptics` | Tactile feedback on login success/error or onboarding step completion |
| `expo-local-authentication` | Optional biometric unlock when returning to the app |
| `expo-document-picker` or `expo-image-picker` | Simulate a document upload step in the onboarding flow |
| `@tanstack/react-query` | Cache and refetch the customer status request cleanly |
| `zustand` or React Context | Centralize auth + customer state instead of prop drilling |

Don't install things just for the sake of it. If you add a package, it should solve a real problem in your implementation.

### UX polish

- Pull-to-refresh on the dashboard to re-fetch customer status
- Handle network errors gracefully (what if the status endpoint fails?)
- Disable the login button while the request is in flight
- Use TypeScript discriminated unions for API responses (the project already started this pattern in `src/types/auth.ts`)

---

## Suggested project structure

Feel free to reorganize, but something like this tends to work well:

```
src/
├── api/           # mock endpoints
├── hooks/         # useLogin, useCustomerStatus, useAuth, etc.
├── screens/       # Login, Dashboard, Onboarding, placeholders...
├── navigation/    # stacks, guards, linking (if not using Expo Router file-based routing)
├── types/         # shared TypeScript types
└── components/    # reusable UI pieces
```

---

## What we'll look at

- **Flow correctness** — does each status land the user in the right place?
- **Code organization** — is it easy to find things and extend later?
- **TypeScript usage** — are API responses typed? Any `any` abuse?
- **Auth guard** — can unauthenticated users reach protected screens?
- **Pragmatism** — did you scope well for the time available?
- **Communication** — if you made assumptions or ran out of time, tell us

---

## What you don't need to worry about

- Real backend integration
- Full onboarding wizard with 10 steps
- Unit tests (unless you want to add them — bonus points, not expected)
- App Store / Play Store build configuration
- Perfect visual design

---

## Deliverables

When you're done, please share:

1. The code (PR or zip — we'll tell you which)
2. A short note covering:
   - What you implemented
   - What you skipped and why
   - How to test each customer status path
   - Any packages you added and why

Good luck — looking forward to seeing what you build.
