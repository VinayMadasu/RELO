import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// ✅ Show notification even in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const notificationsService = {
  async init() {
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("relo-default", {
        name: "RELO Reminders",
        importance: Notifications.AndroidImportance.HIGH,
        sound: "default",
      });
    }
  },

  async requestPermissions() {
    const { status: existing } = await Notifications.getPermissionsAsync();
    if (existing === "granted") return true;

    const { status } = await Notifications.requestPermissionsAsync();
    return status === "granted";
  },

  async scheduleLocalNotification(title: string, body: string) {
    const granted = await this.requestPermissions();
    if (!granted) return;

    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: "default",
      },
      trigger: null, // immediate
    });
  },
};
