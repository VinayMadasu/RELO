import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";

import { Screen } from "@/components/Screen";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/spacing";
import { useReminders } from "@/context/ReminderContext";
import { useThemeColor } from "@/hooks/use-theme-color";

type TabKey = "active" | "completed";

export default function HomeScreen() {
  const router = useRouter();
  const { reminders, markCompleted } = useReminders();

  const background = useThemeColor({}, "background");
  const card = useThemeColor({}, "card");
  const border = useThemeColor({}, "border");
  const primary = useThemeColor({}, "primary");
  const icon = useThemeColor({}, "icon");

  const [tab, setTab] = useState<TabKey>("active");

  const { active, completed } = useMemo(() => {
    const a = reminders.filter((r) => !r.isCompleted);
    const c = reminders.filter((r) => r.isCompleted);
    return { active: a, completed: c };
  }, [reminders]);

  const listData = tab === "active" ? active : completed;

  const StatCard = ({
    label,
    value,
    iconName,
  }: {
    label: string;
    value: number;
    iconName: keyof typeof Ionicons.glyphMap;
  }) => (
    <ThemedView
      style={[styles.statCard, { backgroundColor: card, borderColor: border }]}
    >
      <View style={styles.statTop}>
        <View
          style={[
            styles.statIconWrap,
            { backgroundColor: "rgba(255,255,255,0.06)", borderColor: border },
          ]}
        >
          <Ionicons name={iconName} size={18} color={primary} />
        </View>
        <ThemedText variant="h2" style={styles.statValue}>
          {value}
        </ThemedText>
      </View>

      <ThemedText variant="caption" colorType="secondary">
        {label}
      </ThemedText>
    </ThemedView>
  );

  const Chip = ({
    text,
    tone = "neutral",
  }: {
    text: string;
    tone?: "neutral" | "success";
  }) => {
    const bg =
      tone === "success" ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.04)";
    const br = border;
    const tx = tone === "success" ? primary : icon;

    return (
      <View style={[styles.chip, { backgroundColor: bg, borderColor: br }]}>
        <ThemedText variant="caption" style={{ color: tx, fontWeight: "700" }}>
          {text}
        </ThemedText>
      </View>
    );
  };

  const Segmented = () => {
    const pillBg = "rgba(255,255,255,0.05)";
    const selectedBg = "rgba(255,255,255,0.10)";

    return (
      <View
        style={[
          styles.segmentWrap,
          { borderColor: border, backgroundColor: pillBg },
        ]}
      >
        <Pressable
          onPress={() => setTab("active")}
          style={[
            styles.segment,
            { backgroundColor: tab === "active" ? selectedBg : "transparent" },
          ]}
        >
          <Ionicons
            name="radio-outline"
            size={16}
            color={tab === "active" ? primary : icon}
          />
          <ThemedText
            variant="caption"
            style={{
              marginLeft: 8,
              fontWeight: "800",
              color: tab === "active" ? primary : icon,
            }}
          >
            Active ({active.length})
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={() => setTab("completed")}
          style={[
            styles.segment,
            {
              backgroundColor: tab === "completed" ? selectedBg : "transparent",
            },
          ]}
        >
          <Ionicons
            name="checkmark-done-outline"
            size={16}
            color={tab === "completed" ? primary : icon}
          />
          <ThemedText
            variant="caption"
            style={{
              marginLeft: 8,
              fontWeight: "800",
              color: tab === "completed" ? primary : icon,
            }}
          >
            Done ({completed.length})
          </ThemedText>
        </Pressable>
      </View>
    );
  };

  const EmptyState = () => {
    const title =
      tab === "active" ? "No active reminders yet" : "No completed reminders";
    const desc =
      tab === "active"
        ? "Tap the + button to create your first location reminder."
        : "Complete a reminder to see it here.";

    return (
      <ThemedView
        style={[
          styles.emptyCard,
          { backgroundColor: card, borderColor: border },
        ]}
      >
        <View
          style={[
            styles.emptyIconWrap,
            { backgroundColor: "rgba(255,255,255,0.06)", borderColor: border },
          ]}
        >
          <Ionicons
            name={
              tab === "active" ? "location-outline" : "checkmark-circle-outline"
            }
            size={22}
            color={primary}
          />
        </View>

        <ThemedText variant="body" style={{ fontWeight: "900", marginTop: 10 }}>
          {title}
        </ThemedText>
        <ThemedText
          variant="body"
          colorType="secondary"
          style={{ textAlign: "center", marginTop: 6 }}
        >
          {desc}
        </ThemedText>
      </ThemedView>
    );
  };

  const renderItem = ({ item }: any) => {
    const isDone = item.isCompleted;

    return (
      <Pressable
        onPress={() => {
          // Later: open details screen
          // For now: if active, do nothing on tap (avoid accidental completion)
        }}
        onLongPress={() => {
          if (!isDone) markCompleted(item.id);
        }}
        style={[
          styles.reminderCard,
          {
            backgroundColor: card,
            borderColor: border,
            opacity: isDone ? 0.72 : 1,
          },
        ]}
      >
        <View style={styles.reminderTop}>
          <View style={styles.reminderLeft}>
            <View
              style={[
                styles.reminderIcon,
                {
                  backgroundColor: "rgba(255,255,255,0.06)",
                  borderColor: border,
                },
              ]}
            >
              <Ionicons
                name={isDone ? "checkmark-outline" : "pin-outline"}
                size={18}
                color={isDone ? icon : primary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <ThemedText
                variant="body"
                style={{ fontWeight: "900" }}
                numberOfLines={1}
              >
                {item.title}
              </ThemedText>

              {!!item.description && (
                <ThemedText
                  variant="caption"
                  colorType="secondary"
                  style={{ marginTop: 4 }}
                  numberOfLines={1}
                >
                  {item.description}
                </ThemedText>
              )}
            </View>
          </View>

          <Chip
            text={isDone ? "Done" : "Active"}
            tone={isDone ? "neutral" : "success"}
          />
        </View>

        {!isDone && (
          <View style={styles.reminderMeta}>
            <View style={[styles.metaPill, { borderColor: border }]}>
              <Ionicons name="resize-outline" size={14} color={icon} />
              <ThemedText
                variant="caption"
                colorType="secondary"
                style={{ marginLeft: 6 }}
              >
                Radius: {item.radius}m
              </ThemedText>
            </View>

            <View style={[styles.metaPill, { borderColor: border }]}>
              <Ionicons name="hand-left-outline" size={14} color={icon} />
              <ThemedText
                variant="caption"
                colorType="secondary"
                style={{ marginLeft: 6 }}
              >
                Long press to complete
              </ThemedText>
            </View>
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <Screen style={{ flex: 1 }}>
      <FlatList
        data={listData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: Spacing.md }}
        ListHeaderComponent={
          <View style={{ paddingHorizontal: Spacing.md }}>
            {/* Header */}
            <View style={styles.headerRow}>
              <View>
                <ThemedText variant="h1" style={{ letterSpacing: 0.5 }}>
                  RELO
                </ThemedText>
                <ThemedText
                  variant="body"
                  colorType="secondary"
                  style={{ marginTop: 2 }}
                >
                  Location reminders that just work.
                </ThemedText>
              </View>

              <Pressable
                onPress={() => router.push("/menu")}
                style={[
                  styles.iconButton,
                  { backgroundColor: card, borderColor: border },
                ]}
              >
                <Ionicons name="person-circle-outline" size={22} color={icon} />
              </Pressable>
            </View>

            {/* Stats */}
            <View style={[styles.statsRow, { marginTop: Spacing.lg }]}>
              <StatCard
                label="Active"
                value={active.length}
                iconName="radio-outline"
              />
              <StatCard
                label="Completed"
                value={completed.length}
                iconName="checkmark-done-outline"
              />
              <StatCard
                label="Total"
                value={reminders.length}
                iconName="layers-outline"
              />
            </View>

            {/* Segment */}
            <View style={{ marginTop: Spacing.lg }}>
              <Segmented />
            </View>

            {/* Section Title */}
            <View style={[styles.sectionHeader, { marginTop: Spacing.lg }]}>
              <ThemedText variant="h2">
                {tab === "active" ? "Active" : "Completed"}
              </ThemedText>
              <Chip
                text={
                  tab === "active"
                    ? "Long press to complete"
                    : `${completed.length}`
                }
              />
            </View>

            {/* Empty */}
            {listData.length === 0 ? (
              <View style={{ marginTop: Spacing.md }}>
                <EmptyState />
              </View>
            ) : (
              <View style={{ height: Spacing.md }} />
            )}
          </View>
        }
        // better iOS feel
        showsVerticalScrollIndicator={false}
      />

      {/* Floating + Button */}
      <Pressable
        onPress={() => router.push("/add-reminder")}
        style={[
          styles.fab,
          {
            backgroundColor: primary,
            shadowColor: primary,
          },
        ]}
      >
        <Ionicons name="add" size={26} color={background} />
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
  },
  statTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  statIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    fontWeight: "900",
  },

  segmentWrap: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 6,
    flexDirection: "row",
    gap: 6,
  },
  segment: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },

  emptyCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    alignItems: "center",
  },
  emptyIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  reminderCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  reminderTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  reminderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  reminderIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  reminderMeta: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  metaPill: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  fab: {
    position: "absolute",
    right: 18,
    bottom: 18,
    width: 58,
    height: 58,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    shadowOpacity: 0.25,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
});
