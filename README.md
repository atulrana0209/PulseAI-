# PulseAI

PulseAI is an offline-first health and performance tracking mobile app built with React Native and Expo. It helps users track fitness telemetry, scan meal nutrition, analyze exercise posture, and view recovery insights with an AMOLED dark theme.

## Features

- **Dashboard**: Track heart rate, calorie burn, daily readiness, and customizable widgets.
- **AI Motion Lab**: Real-time squat and exercise posture analysis with skeleton overlay.
- **AI Meal Analyzer**: Photo-based macronutrient breakdown and 6-axis nutrient radar chart.
- **Voice AI Coach**: Hands-free voice commands to log water, start workouts, or check recovery.
- **Analytics & Digital Twin**: Scatter plot correlations, biological age comparison, and health timeline.
- **Executive PDF Report**: Generate and export downloadable health reports as PDF files.
- **Offline Support**: Automatically queues metrics when offline and syncs when back online using SQLite.

## Tech Stack

- **Framework**: React Native & Expo (SDK 54)
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS)
- **State & Caching**: Zustand & AsyncStorage
- **Database**: SQLite (Offline Queue)
- **Charts & Motion**: React Native SVG & Reanimated

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or newer) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/pulse-ai-app.git
   cd pulse-ai-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the app:
   ```bash
   npm run start
   ```

## Available Scripts

- `npm run start` - Starts the Expo development server.
- `npm run typecheck` - Runs TypeScript type checker.
- `npm test` - Runs unit test suite.
- `npx expo-doctor` - Checks project configuration and dependencies.

## License

MIT License.
