import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

const COLORS = {
  primary: "#16A34A",
  gold: "#D4AF37",
  dark: "#0F172A",
  dim: "#64748B",
  bg: "#FFFFFF",
  card: "#F8FAFC",
  border: "#E2E8F0",
  danger: "#DC2626",
};

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [profile, setProfile] = useState(null);
  const [entitlement, setEntitlement] = useState("free"); // "free" | "standard" | "premium"
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem("userProfile");
        const ent = (await AsyncStorage.getItem("entitlement")) || "free";
        setEntitlement(ent);
        setProfile(
          raw
            ? JSON.parse(raw)
            : {
                objectif: "",
                niveau: "",
                frequence: "",
                distance: "",
                date: "",
                chrono: "",
                sexe: "",
                age: "",
                taille: "",
                poids: "",
                nom: "",
                prenom: "",
                email: "",
                pseudo: "",
                // champs “plus” (peuvent être absents si ancien profil)
                caloriesCibles: "",
                allergies: "",
                materiel: {
                  corde: false,
                  velo: false,
                  elastiques: false,
                  salle: false,
                },
                blessure: "",
              }
        );
      } catch (e) {
        console.log(e);
      }
    };
    load();
  }, []);

  const isFree = entitlement === "free";
  const isStd = entitlement === "standard";
  const isPro = entitlement === "premium";

  const lockCalories = isFree; // Free = verrouillé
  const lockAllergies = isFree; // Free = verrouillé ; Standard/Premium = OK
  const lockMateriel = !isPro; // Premium seul
  const lockBlessure = !isPro; // Premium seul

  const imc = useMemo(() => {
    if (!profile?.poids || !profile?.taille) return null;
    const kg = Number(profile.poids);
    const cm = Number(profile.taille);
    if (!kg || !cm) return null;
    const m = cm / 100;
    const val = kg / (m * m);
    return Math.round(val * 10) / 10;
  }, [profile?.poids, profile?.taille]);

  // Estimation très simple d’entretien (illustrative)
  const maintenance = useMemo(() => {
    if (!profile?.poids || !profile?.taille || !profile?.age || !profile?.sexe)
      return null;
    const kg = Number(profile.poids);
    const cm = Number(profile.taille);
    const age = Number(profile.age);
    if (!kg || !cm || !age) return null;
    // Mifflin-St Jeor approximatif
    const bmr =
      profile.sexe === "Femme"
        ? 10 * kg + 6.25 * cm - 5 * age - 161
        : 10 * kg + 6.25 * cm - 5 * age + 5;
    const pal = 1.4; // activité légère par défaut
    return Math.round(bmr * pal);
  }, [profile?.poids, profile?.taille, profile?.age, profile?.sexe]);

  const setField = (k, v) => setProfile((p) => ({ ...p, [k]: v }));
  const setMaterial = (k, v) =>
    setProfile((p) => ({
      ...p,
      materiel: { ...(p?.materiel || {}), [k]: v },
    }));

  const handleSave = async () => {
    if (!profile) return;
    // pseudo non modifiable : aucune action ici (on ne l’efface pas)
    try {
      setSaving(true);
      await AsyncStorage.setItem("userProfile", JSON.stringify(profile));
      Alert.alert("Profil enregistré", "Tes modifications ont été sauvegardées ✅");
    } catch (e) {
      Alert.alert("Erreur", "Impossible d’enregistrer le profil.");
    } finally {
      setSaving(false);
    }
  };

  if (!profile) {
    return (
      <SafeAreaView style={[styles.safe, { paddingTop: Math.max(insets.top, 8) }]}>
        <View style={styles.center}>
          <Text style={styles.dim}>Chargement du profil…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { paddingTop: Math.max(insets.top, 8) }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
        keyboardShouldPersistTaps="handled"
        style={styles.screen}
      >
        {/* Header / Pack */}
        <View style={styles.headerCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>
              {profile.prenom || ""} {profile.nom || ""}
            </Text>
            <Text style={styles.dim}>@{profile.pseudo || "pseudo"}</Text>
          </View>
          <PackBadge entitlement={entitlement} />
        </View>

        {/* Identité */}
        <Section title="Identité">
          <Row label="Nom">
            <Input value={profile.nom} onChangeText={(t) => setField("nom", t)} />
          </Row>
          <Row label="Prénom">
            <Input value={profile.prenom} onChangeText={(t) => setField("prenom", t)} />
          </Row>
          <Row label="Email">
            <Input
              value={profile.email}
              onChangeText={(t) => setField("email", t)}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </Row>
          <Row label="Pseudo (verrouillé)">
            <Input value={profile.pseudo} editable={false} locked />
          </Row>
        </Section>

        {/* Infos personnelles */}
        <Section title="Informations personnelles">
          <Row label="Sexe">
            <Input value={profile.sexe} onChangeText={(t) => setField("sexe", t)} placeholder="Homme / Femme" />
          </Row>
          <Row label="Âge">
            <Input value={String(profile.age || "")} onChangeText={(t) => setField("age", t)} keyboardType="numeric" />
          </Row>
          <Row label="Taille (cm)">
            <Input
              value={String(profile.taille || "")}
              onChangeText={(t) => setField("taille", t)}
              keyboardType="numeric"
            />
          </Row>
          <Row label="Poids (kg)">
            <Input
              value={String(profile.poids || "")}
              onChangeText={(t) => setField("poids", t)}
              keyboardType="numeric"
            />
          </Row>
          <InfoNote>
            IMC : {imc ?? "—"} {maintenance ? `• Entretien estimé : ~${maintenance} kcal/j` : ""}
          </InfoNote>
        </Section>

        {/* Entraînement (réponses du questionnaire) */}
        <Section title="Entraînement">
          <Row label="Objectif">
            <Input
              value={profile.objectif}
              onChangeText={(t) => setField("objectif", t)}
              placeholder="Perte de poids / Course / S’entretenir"
            />
          </Row>
          <Row label="Niveau">
            <Input value={profile.niveau} onChangeText={(t) => setField("niveau", t)} placeholder="Débutant/Inter/Avancé" />
          </Row>
          <Row label="Fréquence (séances/sem.)">
            <Input
              value={String(profile.frequence || "")}
              onChangeText={(t) => setField("frequence", t)}
              keyboardType="numeric"
            />
          </Row>

          {/* Si objectif = course, afficher distance/date/chrono */}
          {String(profile.objectif).toLowerCase().includes("course") && (
            <>
              <Row label="Distance visée (km)">
                <Input value={profile.distance || ""} onChangeText={(t) => setField("distance", t)} />
              </Row>
              <Row label="Date de course (AAAA-MM-JJ)">
                <Input
                  value={profile.date || ""}
                  onChangeText={(t) => setField("date", t)}
                  placeholder="2025-11-03"
                  keyboardType="numbers-and-punctuation"
                />
              </Row>
              <Row label="Chrono cible (hh:mm:ss)">
                <Input value={profile.chrono || ""} onChangeText={(t) => setField("chrono", t)} placeholder="00:45:00" />
              </Row>
            </>
          )}
        </Section>

        {/* Nutrition */}
        <Section title="Nutrition">
          <Row label="Calories cibles (kcal/j)">
            <Input
              value={String(profile.caloriesCibles || "")}
              onChangeText={(t) => setField("caloriesCibles", t)}
              keyboardType="numeric"
              editable={!lockCalories}
              locked={lockCalories}
              placeholder={lockCalories && maintenance ? `~${maintenance} (entretien estimé)` : "ex. 2200"}
            />
          </Row>
          <Row label="Allergies alimentaires">
            <Input
              value={profile.allergies || ""}
              onChangeText={(t) => setField("allergies", t)}
              editable={!lockAllergies}
              locked={lockAllergies}
              placeholder={lockAllergies ? "Débloqué en Standard" : "ex. lactose, arachide…"}
            />
          </Row>
          {isFree && (
            <InfoNote>
              En pack Gratuit, les calories sont estimées automatiquement (IMC/entretien). Passe en Standard pour les
              personnaliser.
            </InfoNote>
          )}
        </Section>

        {/* Matériel (Premium) */}
        <Section title="Matériel disponible">
          <ToggleRow
            label="Corde à sauter"
            value={!!profile?.materiel?.corde}
            onChange={(v) => setMaterial("corde", v)}
            locked={lockMateriel}
            lockText="Réservé au Premium"
          />
          <ToggleRow
            label="Vélo"
            value={!!profile?.materiel?.velo}
            onChange={(v) => setMaterial("velo", v)}
            locked={lockMateriel}
          />
          <ToggleRow
            label="Élastiques"
            value={!!profile?.materiel?.elastiques}
            onChange={(v) => setMaterial("elastiques", v)}
            locked={lockMateriel}
          />
          <ToggleRow
            label="Salle de sport"
            value={!!profile?.materiel?.salle}
            onChange={(v) => setMaterial("salle", v)}
            locked={lockMateriel}
          />
          {lockMateriel && <InfoNote>Débloque le matériel en passant au pack Premium.</InfoNote>}
        </Section>

        {/* Blessure (Premium) */}
        <Section title="Blessure">
          <Input
            value={profile.blessure || ""}
            onChangeText={(t) => setField("blessure", t)}
            multiline
            numberOfLines={4}
            editable={!lockBlessure}
            locked={lockBlessure}
            placeholder={lockBlessure ? "Débloqué en Premium" : "Décris ta blessure et la gêne ressentie…"}
            style={{ height: 100, textAlignVertical: "top" }}
          />
          {lockBlessure && (
            <InfoNote>
              Les protocoles de réadaptation et ajustements automatiques sont inclus en Premium.
            </InfoNote>
          )}
        </Section>

        {/* Enregistrer */}
        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [
            styles.saveBtn,
            pressed && { opacity: 0.9 },
            saving && { opacity: 0.6 },
          ]}
          disabled={saving}
        >
          <Text style={styles.saveTxt}>{saving ? "Enregistrement…" : "Enregistrer"}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ======= SOUS-COMPOSANTS ======= */

function PackBadge({ entitlement }) {
  const label =
    entitlement === "premium"
      ? "Premium"
      : entitlement === "standard"
      ? "Standard"
      : "Free";
  const style =
    entitlement === "premium"
      ? { backgroundColor: COLORS.gold + "22", borderColor: COLORS.gold, color: COLORS.gold }
      : entitlement === "standard"
      ? { backgroundColor: COLORS.primary + "22", borderColor: COLORS.primary, color: COLORS.primary }
      : { backgroundColor: "#E5E7EB", borderColor: "#CBD5E1", color: COLORS.dark };

  return (
    <View style={[styles.badge, { backgroundColor: style.backgroundColor, borderColor: style.borderColor }]}>
      <Text style={[styles.badgeTxt, { color: style.color }]}>
        {label}
      </Text>
    </View>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.card}>{children}</View>
    </View>
  );
}

function Row({ label, children }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={{ flex: 1 }}>{children}</View>
    </View>
  );
}

function Input(props) {
  const { locked, style, editable = true, ...rest } = props;
  return (
    <View style={{ position: "relative" }}>
      <TextInput
        style={[
          styles.input,
          style,
          locked && { backgroundColor: "#F3F4F6", color: COLORS.dim, borderColor: "#E5E7EB" },
          editable === false && { backgroundColor: "#F3F4F6", color: COLORS.dim },
        ]}
        editable={editable && !locked}
        placeholderTextColor={COLORS.dim}
        {...rest}
      />
      {locked && (
        <Text style={styles.lockIcon} accessibilityLabel="Verrouillé" accessible>
          🔒
        </Text>
      )}
    </View>
  );
}

function InfoNote({ children }) {
  return <Text style={styles.note}>{children}</Text>;
}

function ToggleRow({ label, value, onChange, locked, lockText }) {
  return (
    <View style={styles.toggleRow}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Pressable
        onPress={() => !locked && onChange(!value)}
        style={[
          styles.toggle,
          value && { backgroundColor: COLORS.primary },
          locked && { opacity: 0.5 },
        ]}
      >
        <View
          style={[
            styles.knob,
            value && { transform: [{ translateX: 20 }] },
          ]}
        />
      </Pressable>
      {locked && <Text style={styles.lockSmall}>🔒 {lockText || "Fonction verrouillée"}</Text>}
    </View>
  );
}

/* ======= STYLES ======= */
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  screen: { flex: 1, paddingHorizontal: 16 },

  headerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    backgroundColor: "#fff",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
    borderRadius: 14,
    marginTop: 8,
    marginBottom: 12,
  },
  title: { fontSize: 22, fontWeight: "800", color: COLORS.dark },
  dim: { color: COLORS.dim },

  badge: {
    borderWidth: 2,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeTxt: { fontWeight: "800" },

  section: { marginTop: 6, marginBottom: 10 },
  sectionTitle: { fontWeight: "800", color: COLORS.dark, marginBottom: 8, fontSize: 16 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  rowLabel: { width: 140, color: COLORS.dim, fontWeight: "700" },

  input: {
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
    color: COLORS.dark,
  },

  note: { color: COLORS.dim, fontSize: 12, marginTop: 4 },

  saveBtn: {
    marginTop: 16,
    marginBottom: 32,
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  saveTxt: { color: "#fff", fontWeight: "800" },

  lockIcon: {
    position: "absolute",
    right: 10,
    top: 10,
    opacity: 0.8,
  },

  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  toggle: {
    width: 44,
    height: 26,
    backgroundColor: "#E5E7EB",
    borderRadius: 999,
    padding: 3,
    justifyContent: "center",
  },
  knob: {
    width: 20,
    height: 20,
    backgroundColor: "#fff",
    borderRadius: 999,
    elevation: 1,
  },
  lockSmall: { color: COLORS.dim, fontSize: 12 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});