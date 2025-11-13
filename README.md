# SplitMate

A React Native expense splitting app for roommates and friends, built with Expo.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac only) or Android Emulator
- Expo Go app on your phone (for testing)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from the template:
   ```bash
   cp .env.example .env
   ```

4. Add your API keys to `.env`:
   - **PostHog**: Get your API key from [posthog.com](https://posthog.com)
   - **Supabase**: Get your credentials from [supabase.com](https://supabase.com)

### Running the App

```bash
# Start the development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web
npm run web
```

## 📊 PostHog Analytics

PostHog is integrated for:
- **User Analytics**: Track user behavior and feature usage
- **Feature Flags**: Gradually roll out new features
- **Session Recordings**: See how users interact with the app
- **Error Tracking**: Monitor app errors and crashes

### Key Events Tracked

- `app_opened` - When the app is launched
- `user_signed_up` - New user registration
- `user_signed_in` - User login
- `group_created` - New group created
- `expense_created` - New expense added
- And many more...

### Using PostHog in Your Code

```typescript
import { trackEvent, identifyUser, isFeatureEnabled } from '@/lib/posthog';

// Track an event
trackEvent('button_clicked', { buttonName: 'Add Expense' });

// Identify a user
identifyUser('user-123', { email: 'user@example.com' });

// Check feature flags
const isEnabled = await isFeatureEnabled('new-feature');
```

## 🗄️ Database Setup

See `MVP-blueprint.md` for detailed Supabase setup instructions.

## 📱 Tech Stack

- **Framework**: Expo SDK 51+
- **Language**: TypeScript
- **Navigation**: Expo Router
- **Database**: Supabase
- **Analytics**: PostHog
- **State**: Zustand + React Query

## 📚 Documentation

- [MVP Blueprint](./MVP-blueprint.md) - Complete development plan
- [Figma Prompts](./ALL-FIGMA-PROMPTS-COMPLETE.md) - Design resources
- [Metadata](./splitmate-metadata.md) - App store information

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📄 License

Private project
