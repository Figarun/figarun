import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";

const GREEN = "#00CB53";

export default function ProgramScreen({ route, navigation }) {
  const answers = route.params?.answers || {};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.brand}>
        Figa<Text style={{ color: GREEN, fontWeight: "900" }}>RUN</Text>
      </Text>
      <Text style={styles.title}>Ton programme est prêt 🎉</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Résumé</Text>
        <Text>Pack : {answers.pack || "-"}</Text>
        <Text>Sexe : {answers.sexe || "-"}</Text>
        <Text>Objectif : {answers.objectif || "-"}</Text>
        <Text>Poids : {answers.poids || "-"} kg</Text>
        <Text>Taille : {answers.taille || "-"} cm</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Semaine 1 (exemple Free)</Text>
        <Text>- Jour 1 : 1' course / 2' marche × 8</Text>
        <Text>- Jour 2 : repos</Text>
        <Text>- Jour 3 : 1' course / 1' marche × 10</Text>
      </View>

      <Pressable
        onPress={() => navigation.popToTop()}
        style={({ pressed }) => [styles.cta, pressed && { opacity: 0.8 }]}
      >
        <Text style={styles.ctaText}>Retour à l’accueil</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff", gap: 12 },
  brand: { fontSize: 22, textAlign: "center", marginTop: 6, fontWeight: "900" },
  title: { fontSize: 20, fontWeight: "800", textAlign: "center", marginBottom: 6 },
  card: { backgroundColor: "#fff", borderRadius: 14, borderWidth: 1, borderColor: "#eee", padding: 14 },
  cardTitle: { fontWeight: "800", marginBottom: 6 },
  cta: { marginTop: 8, backgroundColor: GREEN, borderRadius: 12, alignItems: "center", paddingVertical: 14 },
  ctaText: { color: "#fff", fontWeight: "900" }
});