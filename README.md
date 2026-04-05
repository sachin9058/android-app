# AuraChat — AI-Powered Mobile Messenger

> A production-ready, AI-enhanced real-time chat application built with Expo (React Native), Firebase, and Google Gemini AI.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Email/password sign-up & sign-in with session persistence |
| 💬 **Real-Time Messaging** | One-to-one chat via Firebase Firestore `onSnapshot` |
| 🤖 **Smart Replies** | 2–3 AI-generated reply suggestions powered by Gemini |
| ✍️ **Typing Assistant** | Ghost-text next-sentence prediction as you type |
| 📄 **Chat Summarization** | One-tap AI summary of any conversation |
| 🔁 **Auto-Reply Toggle** | Optional AI auto-reply mode per conversation |
| 🌙 **Dark / Light Mode** | System preference + manual toggle, persisted |
| 💬 **Typing Indicator** | Animated 3-dot bubble when the other user is typing |
| 🟢 **Online Status** | Real-time online/offline presence indicators |
| 🔔 **Push Notifications** | Firebase Cloud Messaging (FCM) integration |
| 🎤 **Voice Input** | Hold-to-record voice messages (expo-av) |
| 📷 **Image Sharing** | Photo picker + Firebase Storage upload |
| 🔍 **Search** | Fuzzy search across conversations |
| 🎭 **Demo Mode** | Full UI experience with mock data, no credentials needed |

---

## 🖼 Screenshots

> Run the app and explore — dark theme with purple/teal accents, glassmorphism cards, spring animations throughout.

---

## 🏗 Architecture

```
android-app/
├── app/                         # Expo Router file-based routing
│   ├── _layout.jsx              # Root layout + auth guard + providers
│   ├── (auth)/                  # Auth group (login, register)
│   │   ├── _layout.jsx
│   │   ├── login.jsx
│   │   └── register.jsx
│   ├── (app)/                   # Main app group
│   │   ├── _layout.jsx
│   │   ├── index.jsx            # Chat list / Home
│   │   ├── search.jsx           # Message search
│   │   └── profile.jsx          # User profile + AI settings
│   ├── chat/
│   │   └── [conversationId].jsx # Individual chat screen
│   └── new-chat.jsx             # Start new conversation
│
├── src/
│   ├── constants/
│   │   ├── theme.js             # Design tokens (dark + light)
│   │   └── demoData.js          # Mock data for demo mode
│   ├── services/
│   │   ├── firebase.js          # Firebase initialization
│   │   ├── authService.js       # Auth operations
│   │   ├── chatService.js       # Firestore chat operations
│   │   ├── aiService.js         # AI feature API calls
│   │   └── notificationService.js
│   ├── context/
│   │   ├── AuthContext.jsx      # Auth state provider
│   │   ├── ThemeContext.jsx     # Theme provider
│   │   └── AIContext.jsx        # AI feature flag provider
│   ├── hooks/
│   │   ├── useMessages.js       # Message subscription
│   │   ├── useConversations.js  # Conversation list subscription
│   │   ├── useSmartReplies.js   # Gemini smart reply hook
│   │   ├── useTypingAssistant.js # Gemini typing hook
│   │   └── usePresence.js       # Online status
│   ├── components/
│   │   ├── common/              # Avatar, Badge, Button, Loading
│   │   ├── auth/                # AuthInput, SocialButton
│   │   └── chat/                # Bubble, Input, SmartReplies, Summary
│   └── utils/
│       ├── dateUtils.js
│       ├── avatarUtils.js
│       └── messageUtils.js
│
├── backend/
│   ├── server.js               # Express AI backend (Gemini proxy)
│   └── package.json
│
├── firestore.rules             # Firestore security rules
├── app.config.js               # Expo config (reads .env)
└── .env.example                # Environment variable template
```

---

## 🚀 Quick Start

### Option A: Demo Mode (no credentials needed)

```bash
# Clone / open the project
cd android-app

# Make sure .env has DEMO_MODE=true (it does by default)
cat .env  # DEMO_MODE=true

# Install dependencies
npm install

# Start the app
npx expo start
```

Scan the QR code with **Expo Go** on your phone, or press `a` for Android emulator.

---

### Option B: Full Production Setup

#### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/) → **Create project**
2. Add a **Web app** → copy the config
3. Enable **Authentication** → Email/Password provider
4. Enable **Firestore** → Start in production mode
5. Enable **Storage** (for image sharing)
6. Enable **Cloud Messaging** (for push notifications)
7. Deploy security rules:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase deploy --only firestore:rules
   ```

#### 2. Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Click **Get API key** → Create
3. Copy the key

#### 3. Environment Variables

```bash
cp .env.example .env
```

Edit `.env`:
```env
FIREBASE_API_KEY=your_key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=000000000000
FIREBASE_APP_ID=1:000000000000:web:abc123
GEMINI_API_KEY=your_gemini_api_key
AI_BACKEND_URL=http://YOUR_LOCAL_IP:3001
DEMO_MODE=false
```

> ⚠️ For the mobile app to reach the backend, use your machine's **local network IP** (e.g. `192.168.1.x`), not `localhost`.
> Find it with: `ip addr show | grep 192`

#### 4. Start the AI Backend

```bash
# Terminal 1 — AI Backend
npm run backend
# or
node backend/server.js
```

#### 5. Start the Expo App

```bash
# Terminal 2 — Expo
npx expo start
```

---

## 🤖 AI Features (Gemini)

All AI features are powered by **Gemini 1.5 Flash** via the Express backend.

| Feature | How to use |
|---|---|
| **Smart Replies** | Appear automatically after each received message. Tap to send. |
| **Typing Assistant** | Start typing — a ghost-text suggestion appears. Tap it to accept. |
| **Chat Summary** | Tap the ✦ sparkle button in the chat header, or long-press any message. |
| **Auto-Reply** | Toggle in Profile → AI Features. Fires automatically on each incoming message. |

To disable any feature: **Profile → AI Features** toggles.

---

## 🔒 Security

- Firebase API keys are **never embedded in the app** — loaded via env vars at build time via `app.config.js`
- Gemini API key lives **only on the backend server**, never in the mobile bundle
- Firestore security rules enforce: participants-only access, immutable messages, owner-only profile writes

---

## 📦 Key Dependencies

| Package | Purpose |
|---|---|
| `expo-router` | File-based navigation |
| `firebase` | Auth, Firestore, Storage |
| `react-native-reanimated` | Spring animations |
| `react-native-gesture-handler` | Swipe gestures |
| `expo-linear-gradient` | Gradient backgrounds |
| `@expo/vector-icons` | Ionicons icon set |
| `zustand` | Lightweight state management |
| `@react-native-async-storage/async-storage` | Persistent settings |
| `expo-av` | Audio recording |
| `expo-image-picker` | Camera/gallery access |
| `expo-notifications` | Push notifications |
| `@google/generative-ai` | Gemini SDK (backend only) |

---

## 🧪 Running Tests

```bash
# Lint check
npx expo lint

# Type check (if you add TypeScript)
npx tsc --noEmit

# Build check
npx expo export
```

---

## 📱 Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Configure
eas build:configure

# Build Android APK
eas build --platform android --profile preview

# Build for Play Store
eas build --platform android --profile production
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — see [LICENSE](LICENSE) file.

---

**AuraChat** · Built with ❤️ using Expo + Firebase + Gemini AI
