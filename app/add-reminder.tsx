import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";

import { Column } from "@/components/Column";
import { Screen } from "@/components/Screen";
import { ThemedButton } from "@/components/themed-button";
import { ThemedInput } from "@/components/themed-input";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/spacing";
import { useReminders } from "@/context/ReminderContext";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Reminder } from "@/types/reminder";

const RADIUS_PRESETS = [
  { label: "50m", value: 50 },
  { label: "100m", value: 100 },
  { label: "250m", value: 250 },
  { label: "500m", value: 500 },
  { label: "1km", value: 1000 },
  { label: "2km", value: 2000 },
];

export default function AddReminderScreen() {
  const router = useRouter();
  const { addReminder } = useReminders();

  const background = useThemeColor({}, "background");
  const card = useThemeColor({}, "card");
  const border = useThemeColor({}, "border");
  const primary = useThemeColor({}, "primary");
  const icon = useThemeColor({}, "icon");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const [radiusValue, setRadiusValue] = useState(250);

  const [error, setError] = useState<string | null>(null);
  const [loadingLoc, setLoadingLoc] = useState(false);

  const placesRef = useRef<any>(null);

  const apiKey =
    (Constants?.expoConfig?.extra as any)?.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ||
    process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

  const parseNumber = (value: string) => {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  };

  const canSave = useMemo(() => {
    if (!title.trim()) return false;
    const lat = parseNumber(latitude);
    const lon = parseNumber(longitude);
    return lat !== null && lon !== null;
  }, [title, latitude, longitude]);

  const handleUseCurrentLocation = async () => {
    setError(null);
    setLoadingLoc(true);

    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setLoadingLoc(false);
      setError("Location permission not granted.");
      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    setLatitude(location.coords.latitude.toString());
    setLongitude(location.coords.longitude.toString());
    setUseCurrentLocation(true);

    placesRef.current?.setAddressText("");
    setLoadingLoc(false);
  };

  const handleCreate = () => {
    setError(null);

    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    const lat = parseNumber(latitude);
    const lon = parseNumber(longitude);
    if (lat === null || lon === null) {
      setError("Please select a place or enter valid coordinates.");
      return;
    }

    const newReminder: Reminder = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      targetLatitude: lat,
      targetLongitude: lon,
      radius: radiusValue,
      isCompleted: false,
    };

    addReminder(newReminder);
    router.back();
  };

  return (
    // ✅ IMPORTANT: no scroll here (avoids FlatList inside ScrollView warning)
    <Screen
      scroll={false}
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 24, paddingTop: 8 }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
        style={{ flex: 1 }}
      >
        <View style={{ width: "100%", maxWidth: 520, alignSelf: "center" }}>
          {/* Header */}
          <View style={styles.headerRow}>
            <Pressable
              onPress={() => router.back()}
              style={[
                styles.iconButton,
                { backgroundColor: card, borderColor: border },
              ]}
              hitSlop={10}
            >
              <Ionicons name="chevron-back" size={20} color={icon} />
            </Pressable>

            <View style={{ flex: 1 }}>
              <ThemedText variant="h2" style={{ fontWeight: "900" }}>
                Add Reminder
              </ThemedText>
              <ThemedText
                variant="caption"
                colorType="secondary"
                style={{ marginTop: 2 }}
              >
                Choose a place + radius. RELO will remind you automatically.
              </ThemedText>
            </View>
          </View>

          <Column style={{ gap: Spacing.md, marginTop: Spacing.lg }}>
            {/* Title */}
            <ThemedView
              style={[
                styles.card,
                { backgroundColor: card, borderColor: border },
              ]}
            >
              <ThemedText variant="caption" colorType="secondary">
                Reminder
              </ThemedText>

              <ThemedInput
                placeholder="Title (e.g., Buy groceries)"
                value={title}
                onChangeText={setTitle}
                style={{ marginTop: 10 }}
              />

              <ThemedInput
                placeholder="Description (optional)"
                value={description}
                onChangeText={setDescription}
                style={{ marginTop: 10 }}
              />
            </ThemedView>

            {/* Location */}
            <ThemedView
              style={[
                styles.card,
                { backgroundColor: card, borderColor: border },
              ]}
            >
              <View style={styles.cardTitleRow}>
                <ThemedText variant="caption" colorType="secondary">
                  Location
                </ThemedText>

                <View style={styles.inlineBadge}>
                  <Ionicons name="pin-outline" size={14} color={primary} />
                  <ThemedText
                    variant="caption"
                    style={{ color: primary, marginLeft: 6, fontWeight: "800" }}
                  >
                    {useCurrentLocation ? "Using GPS" : "Pick a place"}
                  </ThemedText>
                </View>
              </View>

              <ThemedButton
                title={
                  loadingLoc ? "Getting location..." : "Use My Current Location"
                }
                variant="outline"
                onPress={handleUseCurrentLocation}
              />

              {/* Search */}
              <View style={{ marginTop: 12, zIndex: 1000 }}>
                <GooglePlacesAutocomplete
                  ref={placesRef}
                  placeholder="Search a place (e.g., Walmart)"
                  fetchDetails
                  onPress={(data, details = null) => {
                    const loc = details?.geometry?.location;
                    if (!loc) return;

                    setLatitude(String(loc.lat));
                    setLongitude(String(loc.lng));
                    setUseCurrentLocation(false);
                    setError(null);
                  }}
                  query={{
                    key: apiKey!,
                    language: "en",
                  }}
                  keyboardShouldPersistTaps="handled"
                  enablePoweredByContainer={false}
                  styles={{
                    container: { flex: 0 },
                    textInputContainer: {
                      borderRadius: 14,
                      borderWidth: 1,
                      borderColor: border,
                      overflow: "hidden",
                    },
                    textInput: {
                      height: 52,
                      paddingHorizontal: 14,
                      backgroundColor: background,
                      color: icon,
                      fontSize: 16,
                    },
                    listView: {
                      backgroundColor: card,
                      borderWidth: 1,
                      borderColor: border,
                      borderRadius: 14,
                      marginTop: 8,
                      overflow: "hidden",
                      maxHeight: 220,
                    },
                    row: {
                      backgroundColor: card,
                      paddingVertical: 12,
                      paddingHorizontal: 14,
                    },
                    description: { color: icon },
                    separator: { height: 1, backgroundColor: border },
                  }}
                  renderLeftButton={() => (
                    <View style={styles.searchLeftIcon}>
                      <Ionicons name="search-outline" size={18} color={icon} />
                    </View>
                  )}
                />
              </View>

              {!useCurrentLocation && (
                <View style={{ marginTop: 12 }}>
                  <View style={styles.twoCol}>
                    <ThemedInput
                      placeholder="Latitude"
                      value={latitude}
                      onChangeText={(v) => {
                        setLatitude(v);
                        setError(null);
                      }}
                      autoCapitalize="none"
                    />

                    <ThemedInput
                      placeholder="Longitude"
                      value={longitude}
                      onChangeText={(v) => {
                        setLongitude(v);
                        setError(null);
                      }}
                      autoCapitalize="none"
                    />
                  </View>
                </View>
              )}

              {!!latitude && !!longitude && (
                <ThemedText
                  variant="caption"
                  colorType="secondary"
                  style={{ marginTop: 12 }}
                >
                  Target: {Number(latitude).toFixed(5)},{" "}
                  {Number(longitude).toFixed(5)}
                </ThemedText>
              )}
            </ThemedView>

            {/* Radius Presets */}
            <ThemedView
              style={[
                styles.card,
                { backgroundColor: card, borderColor: border },
              ]}
            >
              <View style={styles.cardTitleRow}>
                <ThemedText variant="caption" colorType="secondary">
                  Radius
                </ThemedText>

                <View style={[styles.radiusPill, { borderColor: border }]}>
                  <Ionicons name="resize-outline" size={14} color={icon} />
                  <ThemedText
                    variant="caption"
                    colorType="secondary"
                    style={{ marginLeft: 6 }}
                  >
                    {radiusValue >= 1000
                      ? `${radiusValue / 1000} km`
                      : `${radiusValue} m`}
                  </ThemedText>
                </View>
              </View>

              <View style={styles.pillsWrap}>
                {RADIUS_PRESETS.map((p) => {
                  const selected = p.value === radiusValue;
                  return (
                    <Pressable
                      key={p.value}
                      onPress={() => setRadiusValue(p.value)}
                      style={[
                        styles.pill,
                        {
                          borderColor: selected ? primary : border,
                          backgroundColor: selected
                            ? `${primary}22`
                            : "transparent",
                        },
                      ]}
                    >
                      <ThemedText
                        variant="caption"
                        style={{
                          fontWeight: "800",
                          color: selected ? primary : icon,
                        }}
                      >
                        {p.label}
                      </ThemedText>
                    </Pressable>
                  );
                })}
              </View>
            </ThemedView>

            {/* Error */}
            {error && (
              <ThemedText
                variant="caption"
                colorType="error"
                style={{ textAlign: "center" }}
              >
                {error}
              </ThemedText>
            )}

            {/* Save */}
            <ThemedButton title="Save Reminder" onPress={handleCreate} />
          </Column>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingHorizontal: Spacing.lg,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    marginHorizontal: Spacing.lg,
  },
  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 10,
  },
  inlineBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  searchLeftIcon: {
    width: 44,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  twoCol: {
    flexDirection: "row",
    gap: 10,
  },
  radiusPill: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  pillsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 8,
  },
  pill: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
