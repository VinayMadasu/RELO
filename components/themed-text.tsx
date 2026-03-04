import { Typography } from "@/constants/typography";
import { useThemeColor } from "@/hooks/use-theme-color";
import React from "react";
import { Text, TextProps } from "react-native";

type Variant = "h1" | "h2" | "body" | "caption";

type ColorType = "primary" | "secondary" | "error" | "success";

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  variant?: Variant;
  colorType?: ColorType;
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  variant = "body",
  colorType = "primary",
  ...otherProps
}: ThemedTextProps) {
  const color = useThemeColor(
    { light: lightColor, dark: darkColor },
    colorType === "primary"
      ? "textPrimary"
      : colorType === "secondary"
        ? "textSecondary"
        : colorType === "error"
          ? "error"
          : "success",
  );

  return (
    <Text style={[{ color }, Typography[variant], style]} {...otherProps} />
  );
}
