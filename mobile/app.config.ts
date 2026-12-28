import type { ExpoConfig } from "expo/config";

const config: ExpoConfig = {
  name: "SenTrajet",
  slug: "sentrajet",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "dark",
  ios: {
    supportsTablet: true,
    bundleIdentifier: "sn.sentrajet.app",
  },
  android: {
    package: "sn.sentrajet.app",
    adaptiveIcon: {
      backgroundColor: "#0A0F1E",
      foregroundImage: "./assets/android-icon-foreground.png",
      backgroundImage: "./assets/android-icon-background.png",
      monochromeImage: "./assets/android-icon-monochrome.png",
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    favicon: "./assets/favicon.png",
  },
  plugins: [
    "expo-web-browser",
    "@react-native-community/datetimepicker",
    [
      "expo-image-picker",
      {
        photosPermission: "SenTrajet a besoin d'accéder à vos photos pour changer votre photo de profil.",
      },
    ],
  ],
  extra: {
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
    supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
    apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL,
    eas: {
      projectId: "e8ac4737-7855-4327-b01c-946632d4b929",
    },
  },
  owner: "abdoul194",
};

export default config;
