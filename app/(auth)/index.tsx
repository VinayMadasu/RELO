import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { ThemedInput } from "@/components/themed-input";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/spacing";
import { useThemeColor } from "@/hooks/use-theme-color";
import { authService } from "@/services/auth.service";

export default function LoginScreen() {
  const router = useRouter();
  const primaryColor = useThemeColor({}, "primary");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password");
      return;
    }

    setLoading(true);
    setError(null);

    const result = await authService.login(email.trim(), password.trim());

    setLoading(false);

    if (!result.success) {
      setError(result.message || "Login failed");
      return;
    }

    // RootLayout should switch to (tabs) automatically once session exists.
    // But this is fine too:
    router.replace("/");
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <ThemedView style={styles.content}>
            <ThemedText variant="h1" style={styles.title}>
              RELO
            </ThemedText>

            <ThemedText
              variant="body"
              colorType="secondary"
              style={styles.subtitle}
            >
              Location-based reminders that work automatically.
            </ThemedText>

            <ThemedView style={styles.form}>
              <ThemedInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                style={styles.input}
              />

              <ThemedInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
                autoCorrect={false}
                secureTextEntry
                style={styles.input}
              />

              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: primaryColor, opacity: loading ? 0.6 : 1 },
                ]}
                onPress={handleLogin}
                disabled={loading}
              >
                <ThemedText style={styles.buttonText}>
                  {loading ? "Logging in..." : "Login"}
                </ThemedText>
              </TouchableOpacity>

              {error && (
                <ThemedText
                  variant="caption"
                  colorType="error"
                  style={{ textAlign: "center", marginTop: 8 }}
                >
                  {error}
                </ThemedText>
              )}

              <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
                <ThemedText
                  variant="caption"
                  colorType="secondary"
                  style={{ textAlign: "center", marginTop: 12 }}
                >
                  Don&apos;t have an account? Sign up
                </ThemedText>
              </TouchableOpacity>
            </ThemedView>
          </ThemedView>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: Spacing.lg,
  },
  content: { width: "100%" },
  title: { textAlign: "center", marginBottom: Spacing.sm },
  subtitle: { textAlign: "center", marginBottom: Spacing.xl },
  form: { gap: Spacing.md },
  input: {
    height: 56,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  button: {
    height: 56,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.sm,
  },
  buttonText: { fontWeight: "600" },
});
