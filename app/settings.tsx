import { Column } from "@/components/Column";
import { Screen } from "@/components/Screen";
import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/spacing";

export default function SettingsScreen() {
  return (
    <Screen>
      <Column style={{ gap: Spacing.lg }}>
        <ThemedText variant="h1">Settings</ThemedText>

        <ThemedText variant="body">App settings will appear here.</ThemedText>

        <ThemedText variant="caption" colorType="secondary">
          (Later we can add notification settings, theme switch, etc.)
        </ThemedText>
      </Column>
    </Screen>
  );
}
