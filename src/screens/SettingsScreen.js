import React from "react";
import { View, Text, StyleSheet, Switch, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = React.useState(false);
  const [notif, setNotif] = React.useState(true);
  const [lang, setLang] = React.useState("fr");

  React.useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("settings");
        if (raw) {
          const s = JSON.parse(raw);
          setDarkMode(!!s.darkMode);
          setNotif(s.notif !== false);
          setLang(s.lang || "fr");
        }
      } catch {}
    })();
  }, []);

  const save = React.useCallback(async (next) => {
    try {
      await AsyncStorage.setItem("settings", JSON.stringify(next));
    } catch (e) {
      console.warn("Erreur sauvegarde settings", e);
    }
  }, []);

  const toggleDark = () => {
    const next = { darkMode: !darkMode, notif, lang };
    setDarkMode(next.darkMode);
    save(next);
  };
  const toggleNotif = () => {
    const next = { darkMode, notif: !notif, lang };
    setNotif(next.notif);
    save(next);
  };
  const cycleLang = () => {
    const nextLang = lang === "fr" ? "en" : lang === "en" ? "es" : "fr";
    const next = { darkMode, notif, lang: nextLang };
    setLang(nextLang);
    save(next);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Paramètres</Text>

      <View style={styles.card}>
        <Row>
          <Text style={styles.label}>Thème sombre</Text>
          <Switch value={darkMode} onValueChange={toggleDark} />
        </Row>
        <Row>
          <Text style={styles.label}>Notifications</Text>
          <Switch value={notif} onValueChange={toggleNotif} />
        </Row>
        <Pressable onPress={cycleLang} style={styles.rowPress}>
          <Text style={styles.label}>Langue</Text>
          <Text style={styles.value}>{lang.toUpperCase()}</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Pressable onPress={() => AsyncStorage.clear()}>
          <Text style={[styles.value, { color: "#c22" }]}>Réinitialiser les données locales</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Row({ children }) {
  return <View style={styles.row}>{children}</View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 28, fontWeight: "800", marginBottom: 12 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
  },
  row: {
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
  },
  rowPress: {
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: { color: "#333", fontSize: 16 },
  value: { fontWeight: "700", color: "#111", fontSize: 16 },
});