import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  StatusBar,
} from "react-native";
import { Ionicons, Feather, MaterialIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const VERT_FIGARUN = "#16A34A"; // vert FigaRUN
const OR = "#F4C34E";
const GRIS_TEXTE = "#111827";
const GRIS_MUTED = "#6B7280";
const GRIS_CARTE = "#F8FAFC";
const BLANC = "#FFFFFF";
const OMBRE = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
  elevation: 6,
};

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const go = (route, params) => {
    try {
      navigation.navigate(route, params);
    } catch {
      // si la route n'existe pas encore, on ignore gentiment
    }
  };

  return (
    <View style={[styles.screen, { paddingTop: Math.max(insets.top, StatusBar.currentHeight || 12) }]}>
      {/* Barre du haut */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => go("Paywall")}
          style={({ pressed }) => [
            styles.badgeGold,
            pressed && { opacity: 0.8 },
          ]}
          hitSlop={10}
        >
          <Ionicons name="sparkles-outline" size={16} color={OR} />
          <Text style={styles.badgeGoldText}>Changer d’abonnement</Text>
        </Pressable>

        <View style={styles.topActions}>
          <Pressable
            onPress={() => go("Profile")}
            style={({ pressed }) => [styles.iconBtn, pressed && { opacity: 0.7 }]}
            hitSlop={10}
          >
            <Ionicons name="person-circle-outline" size={26} color={GRIS_TEXTE} />
          </Pressable>
          <Pressable
            onPress={() => go("Settings")}
            style={({ pressed }) => [styles.iconBtn, pressed && { opacity: 0.7 }]}
            hitSlop={10}
          >
            <Feather name="settings" size={24} color={GRIS_TEXTE} />
          </Pressable>
        </View>
      </View>

      {/* Titre */}
      <Text style={styles.title}>Séance du jour</Text>

      {/* Carte séance */}
      <View style={[styles.card, OMBRE]}>
        <View style={styles.row}>
          <Text style={styles.emoji}>🏃</Text>
          <Text style={styles.cardTitle}>Séance personnalisée</Text>
        </View>

        <Text style={styles.km}>6,0 km</Text>
        <Text style={styles.pace}>Allure 5:30 / km</Text>

        <View style={styles.actionsRow}>
          <Pressable
            onPress={() => go("Program")}
            style={({ pressed }) => [styles.btnPrimary, pressed && { opacity: 0.9 }]}
          >
            <Text style={styles.btnPrimaryText}>Terminer</Text>
          </Pressable>

          <Pressable
            onPress={() => go("ProgramDetails")}
            style={({ pressed }) => [styles.btnGhost, pressed && { opacity: 0.9 }]}
          >
            <Text style={styles.btnGhostText}>Voir détails</Text>
          </Pressable>
        </View>
      </View>

      {/* Progression hebdo */}
      <View style={styles.progressWrap}>
        <Text style={styles.progressLabel}>3 / 15 km cette semaine</Text>
        <View style={styles.progressBarBg}>
          <View style={styles.progressBarFill} />
        </View>
      </View>

      {/* Raccourcis */}
      <View style={styles.quickRow}>
        <QuickAction
          icon={<MaterialIcons name="sync" size={22} color={GRIS_TEXTE} />}
          label={"Synchroniser\nStrava"}
          onPress={() => go("Sync")}
        />
        <QuickAction
          icon={<Feather name="target" size={20} color={GRIS_TEXTE} />}
          label={"Modifier\nobjectif"}
          onPress={() => go("Goals")}
        />
        <QuickAction
          icon={<Feather name="activity" size={20} color={GRIS_TEXTE} />}
          label={"Historique"}
          onPress={() => go("History")}
        />
      </View>

      {/* Bannière pub (Free) */}
      <View style={[styles.adBanner, OMBRE]}>
        <Text style={styles.adText}>🎬 Publicité – FigaRUN Free</Text>
        <Pressable
          onPress={() => go("Program")}
          style={({ pressed }) => [styles.adSkip, pressed && { opacity: 0.8 }]}
        >
          <Text style={styles.adSkipText}>Passer</Text>
        </Pressable>
      </View>

      {/* L’espace pour la TabBar existe déjà si tu utilises un TabNavigator */}
      <View style={{ height: insets.bottom + 8 }} />
    </View>
  );
}

function QuickAction({ icon, label, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.quick, pressed && { opacity: 0.85 }]} hitSlop={8}>
      <View style={styles.quickIcon}>{icon}</View>
      <Text style={styles.quickText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BLANC,
    paddingHorizontal: 18,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  badgeGold: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1.5,
    borderColor: OR,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: BLANC,
  },
  badgeGoldText: {
    color: OR,
    fontWeight: "700",
    fontSize: 12.5,
  },
  topActions: { flexDirection: "row", alignItems: "center", gap: 10 },
  iconBtn: { padding: 4 },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: GRIS_TEXTE,
    marginTop: 6,
    marginBottom: 14,
  },

  card: {
    backgroundColor: GRIS_CARTE,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  emoji: { fontSize: 20 },
  cardTitle: { fontSize: 16, fontWeight: "700", color: GRIS_TEXTE },
  km: { fontSize: 42, fontWeight: "800", color: GRIS_TEXTE, marginTop: 8 },
  pace: { fontSize: 16, color: GRIS_MUTED, marginBottom: 14, marginTop: 2 },

  actionsRow: { flexDirection: "row", gap: 12 },
  btnPrimary: {
    backgroundColor: VERT_FIGARUN,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 999,
    minWidth: 140,
    alignItems: "center",
  },
  btnPrimaryText: { color: BLANC, fontWeight: "800", fontSize: 15 },
  btnGhost: {
    backgroundColor: BLANC,
    borderWidth: 1.5,
    borderColor: VERT_FIGARUN,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 999,
    minWidth: 140,
    alignItems: "center",
  },
  btnGhostText: { color: VERT_FIGARUN, fontWeight: "800", fontSize: 15 },

  progressWrap: { marginTop: 18 },
  progressLabel: { color: GRIS_MUTED, marginBottom: 8, fontSize: 14 },
  progressBarBg: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 999,
  },
  progressBarFill: {
    width: "22%", // 3/15 ≈ 20%, un peu plus pour l’exemple
    height: 8,
    backgroundColor: VERT_FIGARUN,
    borderRadius: 999,
  },

  quickRow: { flexDirection: "row", gap: 12, marginTop: 18 },
  quick: {
    flex: 1,
    backgroundColor: GRIS_CARTE,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  quickIcon: { marginBottom: 6 },
  quickText: { textAlign: "center", color: GRIS_TEXTE, fontWeight: "600" },

  adBanner: {
    marginTop: 18,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  adText: { color: GRIS_MUTED, fontWeight: "600" },
  adSkip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: GRIS_MUTED,
  },
  adSkipText: { color: GRIS_TEXTE, fontWeight: "700", fontSize: 12 },
});