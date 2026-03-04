import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { Screen } from "@/components/Screen";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/spacing";
import { useThemeColor } from "@/hooks/use-theme-color";

export default function MenuScreen() {
  const router = useRouter();

  const card = useThemeColor({}, "card");
  const border = useThemeColor({}, "border");
  const icon = useThemeColor({}, "icon");

  const MenuItem = ({
    title,
    iconName,
    route,
  }: {
    title: string;
    iconName: any;
    route: any;
  }) => (
    <Pressable onPress={() => router.push(route)}>
      <ThemedView
        style={[styles.item, { backgroundColor: card, borderColor: border }]}
      >
        <Ionicons name={iconName} size={20} color={icon} />
        <ThemedText style={{ marginLeft: 12, fontWeight: "700" }}>
          {title}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
  return (
    <Screen style={{ paddingTop: 40 }}>
      <View style={{ gap: Spacing.md, maxWidth: 500, alignSelf: "center" }}>
        <ThemedText variant="h1">Menu</ThemedText>
        <MenuItem title="Profile" iconName="person-outline" route="/profile" />
        <MenuItem
          title="Settings"
          iconName="settings-outline"
          route="/settings"
        />
        <MenuItem
          title="Support"
          iconName="help-circle-outline"
          route="/support"
        />
        <MenuItem title="Contact" iconName="mail-outline" route="/contact" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginTop: 10,
  },
});
