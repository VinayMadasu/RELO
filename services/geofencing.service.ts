import * as Location from "expo-location";
import * as TaskManager from "expo-task-manager";
import { notificationsService } from "./notifications.service";

const GEOFENCE_TASK = "RELO_GEOFENCE_TASK";

TaskManager.defineTask(GEOFENCE_TASK, async ({ data, error }: any) => {
  if (error) {
    console.log("Geofence error:", error);
    return;
  }

  const { eventType, region } = data as any;

  if (eventType !== Location.GeofencingEventType.Enter) return;

  let parsed: { id: string; title: string } | null = null;

  try {
    parsed = JSON.parse(region.identifier);
  } catch {
    return;
  }

  if (!parsed) return;

  // 🔔 Fire notification
  await notificationsService.scheduleLocalNotification(
    "RELO Reminder",
    `You arrived at: ${parsed.title}`,
  );
});

export const geofencingService = {
  async start(reminders: any[]) {
    const { status: fg } = await Location.requestForegroundPermissionsAsync();
    if (fg !== "granted") return;

    const { status: bg } = await Location.requestBackgroundPermissionsAsync();
    if (bg !== "granted") return;

    const started = await Location.hasStartedGeofencingAsync(GEOFENCE_TASK);
    if (started) {
      await Location.stopGeofencingAsync(GEOFENCE_TASK);
    }

    const active = reminders.filter((r) => !r.isCompleted);

    if (active.length === 0) return;

    const regions = active.map((reminder) => ({
      identifier: JSON.stringify({
        id: reminder.id,
        title: reminder.title,
      }),
      latitude: reminder.targetLatitude,
      longitude: reminder.targetLongitude,
      radius: reminder.radius, // ✅ USER CHOICE
      notifyOnEnter: true,
      notifyOnExit: false,
    }));

    await Location.startGeofencingAsync(GEOFENCE_TASK, regions);
  },

  async stop() {
    const started = await Location.hasStartedGeofencingAsync(GEOFENCE_TASK);
    if (started) {
      await Location.stopGeofencingAsync(GEOFENCE_TASK);
    }
  },
};
