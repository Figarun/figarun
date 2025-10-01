import React, { useEffect, useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function AdScreen({ navigation }) {
  const [t, setT] = useState(3); // compte à rebours de 3 secondes

  useEffect(() => {
    if (t <= 0) return;
    const id = setTimeout(() => setT((x) => x - 1), 1000);
    return () => clearTimeout(id);
  }, [t]);
  const goToMain = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "MainTabs" }],
    });
  };
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Publicité</Text>

      <View style={styles.box}>
        <Text style={styles.sub}>🎬 Ici s’affichera ta pub (placeholder)</Text>
      </View>

      <Pressable style={[styles.btn, t > 0 && styles.btnDisabled]} disabled={t > 0} onPress={goToMain}>
        <Text style={styles.btnTxt}>{t > 0 ? `Continuer (${t})` : "Continuer"}</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 16 },
  box: {
    width: "100%",
    minHeight: 160,
    borderRadius: 16,
    backgroundColor: "#F2F4F7",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    marginBottom: 24,
  },
  sub: { fontSize: 16, color: "#111827" },
  btn: {
    backgroundColor: "#22C55E",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 999,
  },
  btnDisabled: { backgroundColor: "#A7F3D0" },
  btnTxt: { color: "white", fontWeight: "700", fontSize: 16 },
});