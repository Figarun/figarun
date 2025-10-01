import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";

const GREEN = "#00CB53";
const GOLD = "#E4B72E";
const GREY = "#D9DEE3";
const TEXT = "#0F1419";
const SUB = "#6B7076";
const LINE = "#EAEFF3";

function PackCard({ title, priceText, perText, mode = "fill", color, onPress }) {
  const filled = mode === "fill";
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderColor: color },
        filled && { backgroundColor: color },
        pressed && { transform: [{ scale: 0.98 }] },
      ]}
    >
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
        style={[styles.cardTitle, filled ? styles.cardTitleLight : styles.cardTitleDark]}
      >
        {title}
      </Text>

      {/* Prix en un seul Text pour garder "9,99€" sur une ligne */}
      <Text style={[styles.price, filled ? styles.light : styles.dark]}>{priceText}</Text>
      <Text style={[styles.per, filled ? styles.light : styles.perDark]}>{perText}</Text>
    </Pressable>
  );
}

const Check = () => <Text style={styles.check}>✓</Text>;
const Dash = () => <Text style={styles.dash}>—</Text>;

export default function PacksScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      {/* Titre */}
      <Text style={styles.h1}>Choisis ton pack{"\n"}et commence ton aventure</Text>
      <Text style={styles.brandLine}>
        avec <Text style={styles.brand}>FigaRUN ▸</Text>
      </Text>

      {/* Cartes des packs */}
      <View style={styles.cardsRow}>
        <PackCard
          title="FREE"
          priceText="0€"
          perText="Par mois"
          mode="outline"
          color={GREY}
          onPress={() => navigation.navigate("Ad")}
        />
        <PackCard
          title="STANDARD"
          priceText="9,99€"
          perText="Par mois"
          mode="fill"
          color={GREEN}
          onPress={() => navigation.navigate("Paywall", { plan: "standard" })}
        />
        <PackCard
          title="PREMIUM"
          priceText="34,99€"
          perText="Par mois"
          mode="fill"
          color={GOLD}
          onPress={() => navigation.navigate("Paywall", { plan: "premium" })}
        />
      </View>

      {/* Tableau comparatif */}
      <View style={styles.table}>
        <View style={[styles.tr, styles.head]}>
          <Text style={[styles.th, styles.tl]} />
          <Text style={styles.th}>Free</Text>
          <Text style={styles.th}>Standard</Text>
          <Text style={[styles.th, styles.trr]}>Premium</Text>
        </View>

        {[
          "Plan d'entraînement",
          "Connexion automatique API",
          "Programme nutrition",
          "Pas de pub",
          "Accès à la communauté privée/ challenge/ récompense",
          "Parrainage",
        ].map((label, i) => (
          <View key={i} style={styles.tr}>
            <Text style={[styles.tdLabel, styles.tl]}>{label}</Text>

            {/* Free */}
            <View style={styles.tdCenter}>
              {i <= 1 ? <Check /> : i === 2 || i === 3 || i === 4 || i === 5 ? <Dash /> : <Check />}
            </View>

            {/* Standard */}
            <View style={styles.tdCenter}>
              {i === 4 || i === 5 ? <Dash /> : <Check />}
            </View>

            {/* Premium */}
            <View style={[styles.tdCenter, styles.trr]}>
              <Check />
            </View>
          </View>
        ))}
      </View>

      <Text style={styles.sponsored}>Parrainé par : —</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
    paddingBottom: 28,
    paddingHorizontal: 20,
    backgroundColor: "#FFF",
  },

  /* Titres */
  h1: {
    fontSize: 34,
    lineHeight: 38,
    fontWeight: "800",
    color: TEXT,
    textAlign: "center",
  },
  brandLine: {
    marginTop: 8,
    textAlign: "center",
    color: SUB,
    fontSize: 16,
  },
  brand: { color: GREEN, fontWeight: "800" },

  /* Cartes */
  cardsRow: {
    flexDirection: "row",
    gap: 14,
    marginTop: 16,
    marginBottom: 6,
  },
  card: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 18,
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: "#FFF",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    letterSpacing: 1,
    fontWeight: "800",
    marginBottom: 8,
  },
  cardTitleLight: { color: "#FFF" },
  cardTitleDark: { color: TEXT },
  price: { fontSize: 32, fontWeight: "900", marginTop: 2 },
  per: { fontSize: 14, marginTop: 4 },
  light: { color: "#FFF" },
  dark: { color: TEXT },
  perDark: { color: SUB },

  /* Tableau */
  table: {
    marginTop: 14,
    borderWidth: 1,
    borderColor: LINE,
    borderRadius: 16,
    overflow: "hidden",
  },
  tr: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: LINE,
    backgroundColor: "#FFF",
  },
  head: { backgroundColor: "#F9FBFC" },
  th: {
    flex: 1,
    paddingVertical: 14,
    textAlign: "center",
    color: TEXT,
    fontWeight: "800",
  },
  tl: { flex: 2.2, textAlign: "left", paddingLeft: 14 },
  trr: {},
  tdLabel: {
    flex: 2.2,
    paddingVertical: 18,
    paddingRight: 12,
    fontSize: 16,
    color: TEXT,
  },
  tdCenter: {
    flex: 1,
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  check: { fontSize: 22, fontWeight: "900", color: GREEN },
  dash: { fontSize: 18, color: SUB },

  sponsored: {
    marginTop: 16,
    textAlign: "center",
    color: SUB,
    fontSize: 16,
  },
});