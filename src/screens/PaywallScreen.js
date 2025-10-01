import React, { useMemo } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

const GREEN = "#00C853";
const GOLD = "#FFD54F";

export default function Paywall({ navigation, route }) {
  const plan = route?.params?.plan ?? "standard";

  const info = useMemo(() => {
    if (plan === "premium") {
      return {
        title: "PREMIUM",
        price: "34,99€ / mois",
        color: GOLD,
        perks: [
          "Plan d'entraînement personnalisé",
          "Connexion automatique API",
          "Programme nutrition",
          "Pas de pub",
          "Accès communauté / challenges / récompenses",
          "Parrainage",
        ],
      };
    }
    return {
      title: "STANDARD",
      price: "9,99€ / mois",
      color: GREEN,
      perks: [
        "Plan d'entraînement personnalisé",
        "Connexion automatique API",
        "Pas de pub",
      ],
    };
  }, [plan]);

  const pay = () => {
    // 👉 ici tu brancheras Stripe / RevenueCat plus tard
    navigation.reset({
      index: 0,
      routes: [{ name: "Home", params: { plan } }],
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Rejoins {info.title}</Text>

      <View style={[styles.card, { borderColor: info.color }]}>
        <Text style={[styles.plan, { color: info.color }]}>{info.title}</Text>
        <Text style={styles.price}>{info.price}</Text>

        <View style={styles.perks}>
          {info.perks.map((p, i) => (
            <View key={i} style={styles.perkRow}>
              <Text style={styles.check}>✔️</Text>
              <Text style={styles.perkText}>{p}</Text>
            </View>
          ))}
        </View>
      </View>

      <Pressable onPress={pay} style={({ pressed }) => [styles.button, { opacity: pressed ? 0.9 : 1 }]}>
        <Text style={styles.buttonText}>Payer maintenant</Text>
      </Pressable>

      <Text style={styles.legal}>
        En continuant, tu acceptes les CGU et la politique de confidentialité.
      </Text>

      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Revenir aux packs</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, paddingTop: 40 },
  header: { fontSize: 26, fontWeight: "900", textAlign: "center", marginBottom: 16 },
  card: {
    borderWidth: 2,
    borderRadius: 16,
    padding: 18,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 16,
  },
  plan: { fontSize: 18, fontWeight: "900", textAlign: "center" },
  price: { fontSize: 22, fontWeight: "900", textAlign: "center", marginTop: 2, marginBottom: 10 },
  perks: { gap: 10, marginTop: 6 },
  perkRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  check: { fontSize: 16 },
  perkText: { fontSize: 16, color: "#333", flexShrink: 1 },
  button: {
    backgroundColor: GREEN,
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "800" },
  legal: { fontSize: 12, color: "#777", textAlign: "center", marginTop: 10 },
  link: { textAlign: "center", color: GREEN, fontWeight: "700", marginTop: 14 },
});