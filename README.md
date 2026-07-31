# PulseAI — Senior React Native Production Architecture & Telemetry Engine

![React Native](https://img.shields.io/badge/React_Native-0.74.5-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)
![Expo](https://img.shields.io/badge/Expo-SDK_51-black.svg)
![NativeWind](https://img.shields.io/badge/NativeWind-v4-cyan.svg)
![Zustand](https://img.shields.io/badge/Zustand-State_Management-purple.svg)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-v5-red.svg)
![SQLite](https://img.shields.io/badge/SQLite-Offline_Sync-green.svg)
![CI/CD](https://img.shields.io/badge/GitHub_Actions-Automated-brightgreen.svg)

**PulseAI** is an enterprise-grade, offline-first React Native performance application engineered using Clean Architecture principles, Feature-Driven MVVM, TypeScript, NativeWind v4, Zustand, TanStack Query, Reanimated 3, SQLite mutation queueing, and AI vision telemetry integration.

---

## Executive Summary & Features

- **Clean Architecture & Scalable MVVM**: Domain-driven feature isolation (`auth`, `telemetry`, `aiCoach`) separating Business Rules from Presentation ViewModels and Data Repositories.
- **Offline-First Synchronization Engine**: SQLite database backed mutation queue recording user actions during offline states, automatically replaying payload batches with exponential backoff & dead-letter queue handling when connectivity returns.
- **Non-Blocking JWT Refresh Queue**: Axios interceptors catching `401 Unauthorized` responses, pausing failed network promises while silently refreshing access tokens without interrupting user workflows.
- **Real-Time WebSockets & SVG Charting**: Continuous live heart rate streaming (60 FPS smooth rendering) with custom SVG path calculation.
- **AI Vision Multimodal Processing**: Camera and photo gallery access with client-side image compression for automated meal macronutrient analysis.
- **Dynamic Light/Dark Design System**: Modern NativeWind (Tailwind CSS) design tokens with theme switching persisted via storage.
- **Accessibility & WCAG Compliance**: Fully configured `accessibilityRole`, `accessibilityLabel`, and `accessibilityState` across interactive primitives.
- **CI/CD Pipeline & Automated Testing**: GitHub Actions workflow covering static type checking, ESLint rules, and Jest unit/integration tests via React Native Testing Library.

---

## System Architecture Diagram

```mermaid
graph TD
    subgraph Presentation Layer [Presentation Layer (UI)]
        Screen[Screen View - Expo Router]
        VM[ViewModel / Custom Hooks]
        DesignSystem[NativeWind Design System Components]
        Reanimated[Reanimated 3 Motion & Skeletons]
    end

    subgraph Domain Layer [Domain Layer (Pure TypeScript)]
        UseCases[Domain Business Use Cases]
        Schemas[Zod Validation Schemas]
        Contracts[Repository Interfaces]
    end

    subgraph Infrastructure Layer [Data & Storage Layer]
        RepoImpl[Repository Implementations]
        Axios[Axios API Client + Token Refresh Queue]
        MMKV[Fast Storage / Async Store]
        SQLiteQueue[SQLite Offline Sync Queue]
        WS[WebSocket Bio-Stream Connection]
    end

    Screen --> VM
    VM --> Schemas
    VM --> UseCases
    UseCases --> Contracts
    RepoImpl ..|> Contracts
    RepoImpl --> Axios
    RepoImpl --> MMKV
    RepoImpl --> SQLiteQueue
    Axios <--> WS
```

---

## Folder Structure

```
d:/App-dev/Project-1/
├── .github/workflows/ci.yml    # GitHub Actions CI/CD workflow
├── app/                      # Expo Router File-Based Navigation Stack
│   ├── (auth)/               # Auth Navigation Group (Login, Register)
│   ├── (main)/(tabs)/        # Protected Tab Navigation (Dashboard, Telemetry, AI, Settings)
│   └── _layout.tsx           # Global Root Context Provider Stack
├── src/
│   ├── components/           # Atomic Reusable UI Component Library (Button, Input, Card, Chart, Skeleton)
│   ├── core/                 # Shared Engine Infrastructure (API Client, Storage, SQLite Queue, Theme, Errors)
│   ├── features/             # Feature Modules (Clean MVVM Architecture)
│   │   ├── auth/             # Authentication & JWT Session Domain
│   │   ├── telemetry/        # Telemetry Metrics, WebSockets & SVG Charting
│   │   └── aiCoach/          # Multimodal Vision Analysis Engine
│   └── sync/                 # Offline Sync Replay Engine
└── __tests__/                # Component & Logic Unit Test Suite
```

---

## Database & Schema Design

### 1. SQLite Offline Sync Queue Table (`pending_mutations`)
| Field Name | Type | Description |
| :--- | :--- | :--- |
| `id` | TEXT PRIMARY KEY | Unique mutation uuid (`mut_172247...`) |
| `endpoint` | TEXT NOT NULL | Target API endpoint path (e.g. `/telemetry/log`) |
| `method` | TEXT NOT NULL | HTTP Method (`POST`, `PUT`, `PATCH`, `DELETE`) |
| `payload` | TEXT NOT NULL | JSON stringified request payload |
| `createdAt` | INTEGER NOT NULL | Unix epoch timestamp of mutation creation |
| `retryCount` | INTEGER DEFAULT 0 | Counter for failed replay attempts |

### 2. Storage Key-Value Map
| Storage Key | Value Type | Description |
| :--- | :--- | :--- |
| `pulseai_access_token` | String (JWT) | Short-lived bearer token (15 min expiry) |
| `pulseai_refresh_token` | String (JWT) | Long-lived refresh token (30 days expiry) |
| `pulseai_user_session` | JSON Object | Authenticated user profile state |
| `pulseai_theme_mode` | String (`dark`/`light`) | User preferred UI theme token |

---

## Offline Sync Replay Flowchart

```mermaid
sequenceDiagram
    autonumber
    participant UI as User / UI Screen
    participant Repo as Telemetry Repository
    participant Queue as SQLite Sync Queue
    participant SyncEngine as Offline Sync Engine
    participant API as Remote REST API

    UI->>Repo: Log Health Telemetry (BPM / Calories)
    alt Network Disconnected / Offline
        Repo->>Queue: INSERT into pending_mutations
        Queue-->>UI: Return Success (Status: Queued Offline)
    else Network Connected
        Repo->>API: POST /telemetry/log
        API-->>UI: Return 201 Created
    end

    Note over SyncEngine: Network reconnects (OFFLINE -> ONLINE)
    SyncEngine->>Queue: SELECT * FROM pending_mutations
    loop Batch Replay
        SyncEngine->>API: Execute HTTP Request (Payload)
        alt Success 200 OK
            SyncEngine->>Queue: DELETE FROM pending_mutations WHERE id
        else Failure
            SyncEngine->>Queue: UPDATE retryCount = retryCount + 1
        end
    end
```

---

## Git Workflow & Branching Strategy

- `main`: Production release branch. Only merged via PRs with passing CI checks.
- `develop`: Integration branch for active feature completion.
- `feature/*`: Feature development branches (`feature/auth-jwt`, `feature/sqlite-sync`, `feature/ai-vision`).
- `hotfix/*`: Production bug fixes patched directly to `main`.

### Suggested Commit Log
1. `feat(core): setup clean architecture, tsconfig aliases, and error boundary`
2. `feat(storage): implement MMKV storage abstraction and SQLite offline sync queue`
3. `feat(api): configure Axios client with non-blocking JWT refresh queue interceptor`
4. `feat(design-system): build NativeWind UI components (Button, Input, Card, Skeleton, LineChart)`
5. `feat(auth): build MVVM auth module with React Hook Form and Zod validation`
6. `feat(telemetry): implement live WebSocket stream, SVG chart, and SQLite queue logger`
7. `feat(ai-coach): integrate camera vision pipeline and multimodal macro analysis`
8. `test(ci): add Jest unit test suite and GitHub Actions CI workflow`

---

## Senior React Native Technical Interview Q&A Guide

### Q1: How does your non-blocking JWT token refresh interceptor prevent race conditions during multiple concurrent 401 errors?
**Answer**: When an access token expires while multiple API requests are in-flight, all requests return a `401 Unauthorized` status simultaneously. To prevent firing multiple duplicate refresh requests to the backend:
1. We use a boolean flag (`isRefreshing`). The first request to receive a 401 sets `isRefreshing = true` and initiates the refresh call.
2. Subsequent failed requests are pushed into a `failedQueue` promise array while waiting.
3. Once the refresh token call completes, `processQueue()` resolves all queued promises with the new access token, allowing all pending requests to retry seamlessly without throwing errors or redirecting the user to login.

### Q2: How do you guarantee offline data integrity and avoid request duplication in your SQLite sync queue?
**Answer**:
1. Every offline action generates a deterministic idempotent UUID `mut_<timestamp>` stored in SQLite.
2. The `OfflineSyncEngine` listens to NetInfo status changes and processes mutations in strict sequential order (`ORDER BY createdAt ASC`).
3. If an endpoint supports idempotency headers (`X-Idempotency-Key`), the UUID is attached. If a network drops during replay, duplicate retries are safely ignored by backend idempotency keys.

### Q3: Why use TanStack Query alongside Zustand instead of putting all server data into Zustand?
**Answer**:
- **Zustand** is ideal for client-only local UI states (active theme, open modals, current authenticated user session).
- **TanStack Query** is built specifically for asynchronous server state management—it handles request caching, automatic deduplication, garbage collection, background refetching, and optimistic updates out of the box. Mixing server cache into a global Zustand store creates manual cache-invalidation boilerplate and memory leaks.

### Q4: How do you achieve 60 FPS animations in React Native with Reanimated 3?
**Answer**: Reanimated 3 executes animation calculations directly on the native UI thread using UI Worklets (JS functions compiled to C++ and evaluated via JSI). This bypasses the React Native JS bridge entirely, ensuring smooth 60 FPS transitions even when the JavaScript thread is performing heavy computation.

---

## Setup & Running Instructions

### Prerequisites
- Node.js >= 20.x
- Expo CLI (`npx expo`)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm start
```

### Step 3: Run Typecheck & Tests
```bash
npm run typecheck
npm test
```
