import { createClient } from "@supabase/supabase-js";
import { Platform } from "react-native";
import "react-native-url-polyfill/auto";

const supabaseUrl = "https://bhtseounxrlwgtfdjdzh.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJodHNlb3VueHJsd2d0ZmRqZHpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0ODgwMzUsImV4cCI6MjA4ODA2NDAzNX0.Z-ufrRnLO9gUimb8Pgic1MppX9IcqgsyC-nonEfi0tU";

// ✅ Only use AsyncStorage on native.
// ✅ On web SSR (node), disable persistence to avoid "window is not defined".
const isServer = typeof window === "undefined";

let storage: any = undefined;

if (Platform.OS !== "web") {
  // Dynamic require so web/SSR never imports AsyncStorage
  const AsyncStorage =
    require("@react-native-async-storage/async-storage").default;
  storage = AsyncStorage;
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage,
    autoRefreshToken: !isServer,
    persistSession: !isServer,
    detectSessionInUrl: false,
  },
});
