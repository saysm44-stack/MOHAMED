const defaultFirebaseConfig = {
  apiKey: "AIzaSyCkyFJr_G0a5aV-R3XtMTfLMROT1lIy7j8",
  authDomain: "saasmo1.firebaseapp.com",
  projectId: "saasmo1",
  databaseURL: "",
  storageBucket: "saasmo1.firebasestorage.app",
  messagingSenderId: "658626989554",
  appId: "1:658626989554:web:cecea1988d6c36839a6f6b",
  measurementId: "G-Y807TP3031"
};

try {
  if (localStorage.getItem("constructo-firebase-config")) {
    console.warn("[Firebase] Removed browser-saved Firebase config. The app now uses the project config from .env/defaults only.");
    localStorage.removeItem("constructo-firebase-config");
  }
} catch {
  // Ignore localStorage errors and continue with the bundled project config.
}

function cleanFirebaseConfig(config) {
  return Object.fromEntries(
    Object.entries(config || {}).map(([key, value]) => {
      const normalized = typeof value === "string" ? value.trim() : value;
      const unresolvedViteValue =
        typeof normalized === "string" &&
        /^%VITE_[A-Z0-9_]+%$/.test(normalized);
      return [key, unresolvedViteValue ? "" : normalized];
    })
      .filter(([, value]) => value !== "")
  );
}

window.CONSTRUCTO_FIREBASE_CONFIG = {
  ...defaultFirebaseConfig,
  ...cleanFirebaseConfig(window.__FIREBASE_CONFIG__)
};

function maskConfigValue(value) {
  const text = String(value || "");
  if (text.length <= 10) return text ? "***" : "";
  return `${text.slice(0, 6)}...${text.slice(-4)}`;
}

console.info("[Firebase] Active web config", {
  apiKey: maskConfigValue(window.CONSTRUCTO_FIREBASE_CONFIG.apiKey),
  authDomain: window.CONSTRUCTO_FIREBASE_CONFIG.authDomain,
  projectId: window.CONSTRUCTO_FIREBASE_CONFIG.projectId,
  appId: maskConfigValue(window.CONSTRUCTO_FIREBASE_CONFIG.appId),
  storageBucket: window.CONSTRUCTO_FIREBASE_CONFIG.storageBucket
});
