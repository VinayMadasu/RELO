import React, { createContext, useContext, useEffect, useState } from "react";

import { geofencingService } from "@/services/geofencing.service";
import { Reminder } from "@/types/reminder";

type ReminderContextType = {
  reminders: Reminder[];
  addReminder: (reminder: Reminder) => void;
  markCompleted: (id: string) => void;
};

const ReminderContext = createContext<ReminderContextType | undefined>(
  undefined,
);

export function ReminderProvider({ children }: { children: React.ReactNode }) {
  const [reminders, setReminders] = useState<Reminder[]>([]);

  const addReminder = (reminder: Reminder) => {
    setReminders((prev) => [...prev, reminder]);
  };

  const markCompleted = (id: string) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isCompleted: true } : r)),
    );
  };

  useEffect(() => {
    const active = reminders.filter((r) => !r.isCompleted);

    if (active.length > 0) {
      geofencingService.start(active);
    } else {
      geofencingService.stop();
    }
  }, [reminders]);

  return (
    <ReminderContext.Provider value={{ reminders, addReminder, markCompleted }}>
      {children}
    </ReminderContext.Provider>
  );
}

export function useReminders() {
  const context = useContext(ReminderContext);
  if (!context) {
    throw new Error("useReminders must be used within ReminderProvider");
  }
  return context;
}
