import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { COLORS, RADIUS, SPACING, TYPO } from "../constants/theme";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={{ alignItems: "center", marginTop: 80 }}>
        {/* Remplace par ton logo si tu veux */}
        <View style={styles.logo}>
          <Text style={{ color: COLORS.white, fontWeight: "800", fontSize: 28 }}>F</Text>
        </View>
        <Text style={[TYPO.h1, { marginTop: 12 }]}>FigaRUN</Text>
        <Text style={[TYPO.p, { color: COLORS.gray, marginTop: 6 }]}>
          Ta progression commence maintenant.
        </Text>
      </View>

      <View style={{ marginTop: 60 }}>
        <PrimaryButton title="Commencer" onPress={() => navigation.navigate("QuestionnaireFree")} />
        <PrimaryButton
          title="Se connecter"
          variant="ghost"
          onPress={() => navigation.navigate("PacksScreen", { fromLogin: true })}
          style={{ marginTop: SPACING.m }}
        />
      </View>

      <Text style={{ position: "absolute", bottom: 20, alignSelf: "center", color: COLORS.gray }}>
        En appuyant, vous acceptez les CGU.
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, padding: SPACING.l },
  logo: {
    width: 72, height: 72, borderRadius: 16, backgroundColor: COLORS.green, alignItems: "center", justifyContent: "center",
  },
});