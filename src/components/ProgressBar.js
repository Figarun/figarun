import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS, RADIUS, SPACING } from "../constants/theme";

export default function ProgressBar({ pct = 0 }) {
  return (
    <View style={styles.wrap}>
      <View style={[styles.bar, { width: `${pct}%` }]} />
      <Text style={styles.label}>{Math.round(pct)}%</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { height: 12, backgroundColor: "#E5E7EB", borderRadius: RADIUS.m, overflow: "hidden", position: "relative" },
  bar: { height: "100%", backgroundColor: COLORS.green },
  label: { position: "absolute", top: -22, right: 0, fontSize: 12, color: COLORS.gray },
});