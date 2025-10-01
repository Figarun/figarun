import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS, SPACING, TYPO } from "../constants/theme";

export default function NutritionScreen() {
  return (
    <View style={styles.container}>
      <Text style={TYPO.h1}>Nutrition</Text>
      <Text style={{ color: COLORS.gray, marginTop: 8 }}>
        (Free : 1 repas/jour — Standard/Premium : complet)
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, padding: SPACING.l },
});