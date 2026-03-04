import { Column } from "@/components/Column";
import { Screen } from "@/components/Screen";
import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/spacing";

export default function ProfileScreen() {
  return (
    <Screen>
      <Column style={{ gap: Spacing.lg }}>
        <ThemedText variant="h1">Profile</ThemedText>

        <ThemedText variant="body">
          User profile information will appear here.
        </ThemedText>

        <ThemedText variant="caption" colorType="secondary">
          (Later we can add email, account settings, logout etc.)
        </ThemedText>
      </Column>
    </Screen>
  );
}
