import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { COLORS, RADIUS, SPACING, TYPO } from "../constants/theme";
import PrimaryButton from "../components/PrimaryButton";
import { getPack } from "../lib/storage";

export default function PlanningScreen({ navigation }) {
  const handleSync = async () => {
    const pack = await getPack();
    if (pack === "free") {
      navigation.navigate("AdScreen", { next: "MainTabs" });
    } else {
      alert("Semaines 3–4 synchronisées ✅");
    }
  };

  const handleContinue = async () => {
    const pack = await getPack();
    if (pack === "free") {
      navigation.navigate("AdScreen", { next: "MainTabs" });
    } else {
      alert("Bloc suivant débloqué ✅");
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[TYPO.h1, { marginBottom: SPACING.m }]}>Planning</Text>

        {/* Semaines 1–2 visibles */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Semaine 1</Text>
          <Text style={styles.line}>Lun: EF 40’</Text>
          <Text style={styles.line}>Mer: 6×400 r=1’</Text>
          <Text style={styles.line}>Sam: Sortie 60’</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Semaine 2</Text>
          <Text style={styles.line}>Lun: EF 45’</Text>
          <Text style={styles.line}>Jeu: 8×200 r=45s</Text>
          <Text style={styles.line}>Dim: SL 75’</Text>
        </View>

        {/* Semaines 3–4 masquées */}
        <View style={[styles.card, styles.locked]}>
          <Text style={styles.cardTitle}>Semaine 3 (masquée)</Text>
          <Text style={styles.line}>Synchronisation nécessaire au début de S2.</Text>
          <PrimaryButton title="Synchroniser maintenant" onPress={handleSync} style={{ marginTop: SPACING.s }} />
        </View>
        <View style={[styles.card, styles.locked]}>
          <Text style={styles.cardTitle}>Semaine 4 (masquée)</Text>
          <Text style={styles.line}>Synchronisation nécessaire au début de S2.</Text>
        </View>
      </ScrollView>

      {/* Bouton fixe bas */}
      <View style={styles.bottomBar}>
        <PrimaryButton title="Continuer (semaines 5–8)" onPress={handleContinue} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { backgroundColor: COLORS.white, padding: SPACING.l, paddingBottom: 120 },
  card: { backgroundColor: COLORS.light, borderRadius: RADIUS.l, padding: SPACING.l, marginBottom: SPACING.m },
  locked: { opacity: 0.8, borderWidth: 1, borderColor: "#E5E7EB" },
  cardTitle: { fontSize: 18, fontWeight: "800", marginBottom: 6 },
  line: { color: COLORS.gray },
  bottomBar: {
    position: "absolute", left: 0, right: 0, bottom: 0,
    backgroundColor: COLORS.white, padding: SPACING.m, borderTopWidth: 1, borderTopColor: "#E5E7EB",
  },
});