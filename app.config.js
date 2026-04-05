import 'dotenv/config';

export default {
  expo: {
    name: 'AuraChat',
    slug: 'aura-chat',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'automatic',
    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#0A0E1A',
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.aurachat.app',
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#0A0E1A',
      },
      package: 'com.aurachat.app',
      // Uncomment when you have google-services.json:
      // googleServicesFile: process.env.GOOGLE_SERVICES_JSON || './google-services.json',
    },
    web: {
      favicon: './assets/favicon.png',
      bundler: 'metro',
    },
    plugins: [
      'expo-router',
      'expo-font',
      // expo-notifications plugin requires native build — disable for web-only testing:
      // ['expo-notifications', { icon: './assets/notification-icon.png', color: '#6C63FF' }],
    ],
    scheme: 'aura-chat',
    extra: {
      // Firebase
      firebaseApiKey: process.env.FIREBASE_API_KEY,
      firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN,
      firebaseProjectId: process.env.FIREBASE_PROJECT_ID,
      firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET,
      firebaseMessagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
      firebaseAppId: process.env.FIREBASE_APP_ID,
      // AI Backend
      aiBackendUrl: process.env.AI_BACKEND_URL || 'http://localhost:3001',
      // Demo mode (no real Firebase/AI needed)
      demoMode: process.env.DEMO_MODE === 'true',
      eas: {
        projectId: 'your-eas-project-id',
      },
    },
  },
};
