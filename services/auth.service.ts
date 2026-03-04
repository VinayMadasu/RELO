import { supabase } from "./supabase";

export const authService = {
  // STEP 1: Start registration (send OTP)
  async sendRegistrationOtp(email: string) {
    const { error } = await supabase.auth.signInWithOtp({
      email,
    });

    if (error) return { success: false, message: error.message };

    return { success: true };
  },

  // STEP 2: Verify OTP and set password
  async verifyRegistrationOtpAndSetPassword(
    email: string,
    token: string,
    password: string,
  ) {
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email,
      token,
      type: "email",
    });

    if (verifyError) return { success: false, message: verifyError.message };

    // Now user is authenticated temporarily
    const { error: passwordError } = await supabase.auth.updateUser({
      password,
    });

    if (passwordError)
      return { success: false, message: passwordError.message };

    // Optional: sign out so they login normally
    await supabase.auth.signOut();

    return { success: true };
  },

  // LOGIN
  async login(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return { success: false, message: error.message };

    return { success: true };
  },

  // Forgot password → send OTP
  async sendForgotPasswordOtp(email: string) {
    const { error } = await supabase.auth.signInWithOtp({
      email,
    });

    if (error) return { success: false, message: error.message };

    return { success: true };
  },

  // Verify OTP and set new password
  async verifyOtpAndResetPassword(
    email: string,
    token: string,
    newPassword: string,
  ) {
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email,
      token,
      type: "email",
    });

    if (verifyError) return { success: false, message: verifyError.message };

    const { error: passwordError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (passwordError)
      return { success: false, message: passwordError.message };

    await supabase.auth.signOut();

    return { success: true };
  },

  async logout() {
    await supabase.auth.signOut();
  },
};
