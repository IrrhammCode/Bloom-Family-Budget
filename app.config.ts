// Load environment variables with proper priority (system > .env)
import "./scripts/load-env.js";
import type { ExpoConfig } from "expo/config";

// Bundle ID format: com.yourname.appname (Clean & Professional)
const bundleId = "com.irham.bloom.budget"; // Updated to match App Store Connect
const schemeFromBundleId = "bloom";

const env = {
  // App branding - update these values directly (do not use env vars)
  appName: "Bloom: Family Budget",
  appSlug: "bloom-budget",
  // S3 URL of the app logo - set this to the URL returned by generate_image when creating custom logo
  // Leave empty to use the default icon from assets/images/icon.png
  logoUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663300024471/dMCMgrjZeOHjwrTD.png",
  scheme: schemeFromBundleId,
  iosBundleId: bundleId,
  androidPackage: bundleId,
};

const config: ExpoConfig = {
  name: env.appName,
  slug: env.appSlug,
  version: "1.0.1",
  orientation: "portrait",
  splash: {
    image: "./assets/images/logo-fixed.png",
    resizeMode: "contain",
    backgroundColor: "#FDFCF8",
  },
  icon: "./assets/images/logo-fixed.png",
  scheme: env.scheme,
  userInterfaceStyle: "light",
  newArchEnabled: true,
  ios: {
    supportsTablet: true,
    bundleIdentifier: env.iosBundleId,
    "infoPlist": {
      "ITSAppUsesNonExemptEncryption": false
    },
    buildNumber: "6"
  },
  android: {
    adaptiveIcon: {
      backgroundColor: "#FDFCF8",
      foregroundImage: "./assets/images/logo-fixed.png",
      backgroundImage: "./assets/images/android-icon-background.png",
      monochromeImage: "./assets/images/android-icon-monochrome.png",
    },
    edgeToEdgeEnabled: true,
    predictiveBackGestureEnabled: false,
    package: env.androidPackage,
    permissions: ["POST_NOTIFICATIONS", "com.android.vending.BILLING"],
    intentFilters: [
      {
        action: "VIEW",
        autoVerify: true,
        data: [
          {
            scheme: env.scheme,
            host: "*",
          },
        ],
        category: ["BROWSABLE", "DEFAULT"],
      },
    ],
  },
  web: {
    bundler: "metro",
    output: "static",
    favicon: "./assets/images/logo-premium.png",
  },
  plugins: [
    "expo-router",
    [
      "expo-audio",
      {
        microphonePermission: "Allow $(PRODUCT_NAME) to access your microphone.",
      },
    ],
    [
      "expo-video",
      {
        supportsBackgroundPlayback: true,
        supportsPictureInPicture: true,
      },
    ],
    [
      "expo-splash-screen",
      {
        image: "./assets/images/logo-fixed.png",
        imageWidth: 200,
        resizeMode: "contain",
        backgroundColor: "#FDFCF8",
        dark: {
          backgroundColor: "#1A1918",
        },
      },
    ],
    [
      "expo-build-properties",
      {
        android: {
          buildArchs: ["armeabi-v7a", "arm64-v8a"],
          minSdkVersion: 24,
        },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    eas: {
      projectId: "b7b792ee-f3f5-44ab-8f4f-2eb78827de8d",
    },
  },
};

export default config;
