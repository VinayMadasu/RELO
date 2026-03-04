import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { ThemedInput } from "@/components/themed-input";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/spacing";
import { useThemeColor } from "@/hooks/use-theme-color";
import { authService } from "@/services/auth.service";

export default function SignupScreen() {
  const router = useRouter();
  const primaryColor = useThemeColor({}, "primary");

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");

  const [otpSent, setOtpSent] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // STEP 1 — Send OTP
  const handleSendOtp = async () => {
    if (!email.trim()) {
      setError("Enter email");
      return;
    }

    setLoading(true);
    setError(null);

    const result = await authService.sendRegistrationOtp(email.trim());

    setLoading(false);

    if (!result.success) {
      setError(result.message || "Failed to send OTP");
      return;
    }

    setOtpSent(true);
  };

  // STEP 2 — Verify OTP + Set Password
  const handleVerify = async () => {
    if (!otp.trim() || !password.trim()) {
      setError("Enter OTP and password");
      return;
    }

    setLoading(true);
    setError(null);

    const result = await authService.verifyRegistrationOtpAndSetPassword(
      email.trim(),
      otp.trim(),
      password.trim(),
    );

    setLoading(false);

    if (!result.success) {
      setError(result.message || "Verification failed");
      return;
    }

    // Go back to login
    router.replace("/(auth)");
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
              Create Account
            </ThemedText>

            <View style={styles.form}>
              <ThemedInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                style={styles.input}
              />

              {otpSent && (
                <>
                  <ThemedInput
                    placeholder="Enter OTP"
                    value={otp}
                    onChangeText={setOtp}
                    keyboardType="number-pad"
                    style={styles.input}
                  />

                  <ThemedInput
                    placeholder="Set Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={styles.input}
                  />
                </>
              )}

              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: primaryColor, opacity: loading ? 0.6 : 1 },
                ]}
                onPress={otpSent ? handleVerify : handleSendOtp}
                disabled={loading}
              >
                <ThemedText style={styles.buttonText}>
                  {loading
                    ? "Please wait..."
                    : otpSent
                      ? "Verify & Create"
                      : "Send OTP"}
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

              <TouchableOpacity onPress={() => router.back()}>
                <ThemedText
                  variant="caption"
                  colorType="secondary"
                  style={{ textAlign: "center", marginTop: 12 }}
                >
                  Back to login
                </ThemedText>
              </TouchableOpacity>
            </View>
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
  title: { textAlign: "center", marginBottom: Spacing.xl },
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
