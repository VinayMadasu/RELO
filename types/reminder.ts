export type Reminder = {
  id: string;
  title: string;
  description?: string;
  targetLatitude: number;
  targetLongitude: number;
  radius: number; // meters
  isCompleted: boolean;
};
