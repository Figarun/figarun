import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TextInput, KeyboardAvoidingView, Platform, BackHandler, Alert } from "react-native";
import { COLORS, RADIUS, SPACING, TYPO } from "../constants/theme";
import ChoiceRow from "../components/ChoiceRow";
import PrimaryButton from "../components/PrimaryButton";
import ProgressBar from "../components/ProgressBar";
import { saveProfile } from "../lib/storage";

const stepsBase = [
  { key: "objectif", title: "Quel est ton objectif principal ?", type: "choice", options: [
    { v: "course", label: "Préparer une course", emoji: "🏃" },
    { v: "perte", label: "Perdre du poids", emoji: "⚖️" },
    { v: "entretien", label: "S’entretenir", emoji: "💪" },
  ]},
  { key: "niveau", title: "Quel est ton niveau actuel ?", type: "choice", options: [
    { v: "debutant", label: "Débutant", emoji: "🐣" },
    { v: "intermediaire", label: "Intermédiaire", emoji: "🏃‍♂️" },
    { v: "avance", label: "Avancé", emoji: "🏆" },
  ]},
  { key: "frequence", title: "Combien de fois par semaine ?", type: "choice", options: [
    { v: "1-2", label: "1–2 fois", emoji: "📆" },
    { v: "3", label: "3 fois", emoji: "📆" },
    { v: "4", label: "4 fois", emoji: "📆" },
    { v: "5+", label: "5+ fois", emoji: "📆" },
  ]},
  // branches course ou perte
  // ensuite infos perso + identité
];

export default function QuestionnaireFreeScreen({ navigation }) {
  const [answers, setAnswers] = useState({});
  const [stepIndex, setStepIndex] = useState(0);

  // Construit la liste des étapes dynamiquement selon les réponses
  const steps = useMemo(() => {
    const arr = [...stepsBase];

    if (answers.objectif === "course") {
      arr.push(
        { key: "distance", title: "Quelle distance veux-tu préparer ?", type: "choice", options: [
          { v: "5", label: "5 km", emoji: "5️⃣" },
          { v: "10", label: "10 km", emoji: "🔟" },
          { v: "21.1", label: "21,1 km", emoji: "🏁" },
          { v: "42.2", label: "42,2 km", emoji: "🎖️" },
        ]},
        { key: "chrono", title: "Quel chrono vises-tu ?", type: "time" },
        { key: "dateCourse", title: "Date de la course (JJ/MM/AAAA)", type: "datefr" },
      );
    }
    if (answers.objectif === "perte") {
      arr.push({ key: "kilos", title: "Combien de kilos veux-tu perdre ?", type: "number" });
      // la durée est supprimée : l’IA décidera
    }

    arr.push(
      { key: "infos", title: "Dis-nous en plus sur toi", type: "personal" }, // sexe, âge, poids, taille
      { key: "identite", title: "Identifie-toi pour créer ton compte", type: "identity" }, // nom, prénom, email, pseudo, mdp
      { key: "resume", title: "Résumé de ton profil", type: "summary" },
    );
    return arr;
  }, [answers.objectif]);

  const total = steps.length;
  const pct = Math.min(100, ((stepIndex + 1) / total) * 100);
  const current = steps[stepIndex];

  // Back Android : Q1 → Home, sinon step-1
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (stepIndex === 0) {
        navigation.replace("Home");
        return true;
      }
      setStepIndex((i) => Math.max(0, i - 1));
      return true;
    });
    return () => sub.remove();
  }, [stepIndex]);

  const setValue = (key, value) => setAnswers((prev) => ({ ...prev, [key]: value }));

  const canContinue = () => {
    const k = current.key;
    if (current.type === "choice") return !!answers[k];
    if (current.type === "number") return answers[k] !== undefined && answers[k] !== "";
    if (current.type === "time") return answers.chrono && answers.chrono.hh !== undefined;
    if (current.type === "datefr") return answers.dateCourse && answers.dateCourse.jj;
    if (current.type === "personal") {
      const p = answers.personal || {};
      return p.sexe && p.age && p.poids && p.taille;
    }
    if (current.type === "identity") {
      const id = answers.identity || {};
      return id.nom && id.prenom && id.email && id.pseudo && id.password && id.password2 && id.password === id.password2;
    }
    return true;
  };

  const onNext = async () => {
    if (current.key === "resume") {
      // Enregistrer le profil et aller vers Packs
      const profile = {
        objectif: answers.objectif,
        niveau: answers.niveau,
        frequence: answers.frequence,
        distance: answers.distance,
        chrono: answers.chrono, // {hh,mm,ss}
        dateCourse: answers.dateCourse, // {jj,mm,aaaa}
        kilos: answers.kilos,
        personal: answers.personal,
        identity: answers.identity,
      };
      await saveProfile(profile);
      navigation.replace("PacksScreen");
      return;
    }
    setStepIndex((i) => Math.min(total - 1, i + 1));
  };

  const onBack = () => {
    if (stepIndex === 0) {
      navigation.replace("Home");
    } else {
      setStepIndex((i) => Math.max(0, i - 1));
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: COLORS.white }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.wrap} keyboardShouldPersistTaps="handled">
        <Text style={[TYPO.h2, { marginBottom: SPACING.s }]}>{current.title}</Text>

        {/* Rendu des types */}
        {current.type === "choice" && current.options?.map(opt => (
          <ChoiceRow
            key={opt.v}
            emoji={opt.emoji}
            label={opt.label}
            selected={answers[current.key] === opt.v}
            onPress={() => setValue(current.key, opt.v)}
          />
        ))}

        {current.type === "number" && (
          <TextInput
            placeholder="Entrez un nombre"
            keyboardType="numeric"
            value={answers[current.key] ?? ""}
            onChangeText={(txt) => setValue(current.key, txt.replace(/[^0-9]/g, ""))}
            style={styles.input}
            maxLength={3}
          />
        )}

        {current.type === "time" && (
          <View>
            <Text style={styles.label}>Heures</Text>
            <TextInput
              keyboardType="numeric"
              maxLength={2}
              value={answers.chrono?.hh ?? ""}
              onChangeText={(t) => setValue("chrono", { ...(answers.chrono || {}), hh: t.replace(/[^0-9]/g, "") })}
              style={styles.input}
            />
            <Text style={styles.label}>Minutes</Text>
            <TextInput
              keyboardType="numeric"
              maxLength={2}
              value={answers.chrono?.mm ?? ""}
              onChangeText={(t) => setValue("chrono", { ...(answers.chrono || {}), mm: t.replace(/[^0-9]/g, "") })}
              style={styles.input}
            />
            <Text style={styles.label}>Secondes</Text>
            <TextInput
              keyboardType="numeric"
              maxLength={2}
              value={answers.chrono?.ss ?? ""}
              onChangeText={(t) => setValue("chrono", { ...(answers.chrono || {}), ss: t.replace(/[^0-9]/g, "") })}
              style={styles.input}
            />
          </View>
        )}

        {current.type === "datefr" && (
          <View>
            <Text style={styles.label}>Jour</Text>
            <TextInput
              keyboardType="numeric"
              maxLength={2}
              value={answers.dateCourse?.jj ?? ""}
              onChangeText={(t) => setValue("dateCourse", { ...(answers.dateCourse || {}), jj: t.replace(/[^0-9]/g, "") })}
              style={styles.input}
            />
            <Text style={styles.label}>Mois</Text>
            <TextInput
              keyboardType="numeric"
              maxLength={2}
              value={answers.dateCourse?.mm ?? ""}
              onChangeText={(t) => setValue("dateCourse", { ...(answers.dateCourse || {}), mm: t.replace(/[^0-9]/g, "") })}
              style={styles.input}
            />
            <Text style={styles.label}>Année</Text>
            <TextInput
              keyboardType="numeric"
              maxLength={4}
              value={answers.dateCourse?.aaaa ?? ""}
              onChangeText={(t) => setValue("dateCourse", { ...(answers.dateCourse || {}), aaaa: t.replace(/[^0-9]/g, "") })}
              style={styles.input}
            />
          </View>
        )}

        {current.type === "personal" && (
          <View>
            <Text style={styles.label}>Sexe (H/F/Autre)</Text>
            <TextInput
              placeholder="H / F / Autre"
              autoCapitalize="none"
              value={answers.personal?.sexe ?? ""}
              onChangeText={(t) => setValue("personal", { ...(answers.personal || {}), sexe: t })}
              style={styles.input}
            />
            <Text style={styles.label}>Âge</Text>
            <TextInput
              keyboardType="numeric"
              maxLength={2}
              value={answers.personal?.age ?? ""}
              onChangeText={(t) => setValue("personal", { ...(answers.personal || {}), age: t.replace(/[^0-9]/g, "") })}
              style={styles.input}
            />
            <Text style={styles.label}>Poids (kg)</Text>
            <TextInput
              keyboardType="numeric"
              maxLength={3}
              value={answers.personal?.poids ?? ""}
              onChangeText={(t) => setValue("personal", { ...(answers.personal || {}), poids: t.replace(/[^0-9]/g, "") })}
              style={styles.input}
            />
            <Text style={styles.label}>Taille (cm)</Text>
            <TextInput
              keyboardType="numeric"
              maxLength={3}
              value={answers.personal?.taille ?? ""}
              onChangeText={(t) => setValue("personal", { ...(answers.personal || {}), taille: t.replace(/[^0-9]/g, "") })}
              style={styles.input}
            />
          </View>
        )}

        {current.type === "identity" && (
          <View>
            <Text style={styles.label}>Nom</Text>
            <TextInput
              value={answers.identity?.nom ?? ""}
              onChangeText={(t) => setValue("identity", { ...(answers.identity || {}), nom: t })}
              style={styles.input}
            />
            <Text style={styles.label}>Prénom</Text>
            <TextInput
              value={answers.identity?.prenom ?? ""}
              onChangeText={(t) => setValue("identity", { ...(answers.identity || {}), prenom: t })}
              style={styles.input}
            />
            <Text style={styles.label}>Email (obligatoire)</Text>
            <TextInput
              autoCapitalize="none"
              keyboardType="email-address"
              value={answers.identity?.email ?? ""}
              onChangeText={(t) => setValue("identity", { ...(answers.identity || {}), email: t })}
              style={styles.input}
            />
            <Text style={styles.label}>Pseudo (unique)</Text>
            <TextInput
              autoCapitalize="none"
              value={answers.identity?.pseudo ?? ""}
              onChangeText={(t) => setValue("identity", { ...(answers.identity || {}), pseudo: t })}
              style={styles.input}
            />
            <Text style={styles.label}>Mot de passe</Text>
            <TextInput
              autoCapitalize="none"
              secureTextEntry
              value={answers.identity?.password ?? ""}
              onChangeText={(t) => setValue("identity", { ...(answers.identity || {}), password: t })}
              style={styles.input}
            />
            <Text style={styles.label}>Confirmer le mot de passe</Text>
            <TextInput
              autoCapitalize="none"
              secureTextEntry
              value={answers.identity?.password2 ?? ""}
              onChangeText={(t) => setValue("identity", { ...(answers.identity || {}), password2: t })}
              style={styles.input}
            />
          </View>
        )}

        {current.type === "summary" && (
          <View style={{ backgroundColor: COLORS.light, padding: SPACING.m, borderRadius: RADIUS.m }}>
            <Text style={[TYPO.h2, { marginBottom: 6 }]}>Résumé</Text>
            <Text>🎯 Objectif : {answers.objectif || "-"}</Text>
            <Text>📊 Niveau : {answers.niveau || "-"}</Text>
            <Text>📅 Fréquence : {answers.frequence || "-"}</Text>
            {answers.objectif === "course" && (
              <>
                <Text>🏁 Distance : {answers.distance || "-"}</Text>
                <Text>⏱️ Chrono : {answers.chrono ? `${answers.chrono.hh || "00"}:${answers.chrono.mm || "00"}:${answers.chrono.ss || "00"}` : "-"}</Text>
                <Text>📆 Date : {answers.dateCourse ? `${answers.dateCourse.jj || "??"}/${answers.dateCourse.mm || "??"}/${answers.dateCourse.aaaa || "????"}` : "-"}</Text>
              </>
            )}
            {answers.objectif === "perte" && <Text>⚖️ Kilos à perdre : {answers.kilos || "-"}</Text>}
            {answers.personal && <Text>👤 {answers.personal.sexe}, {answers.personal.age} ans, {answers.personal.poids} kg, {answers.personal.taille} cm</Text>}
            {answers.identity && <Text>🔑 {answers.identity.prenom} {answers.identity.nom} • {answers.identity.email} • @{answers.identity.pseudo}</Text>}
          </View>
        )}
      </ScrollView>

      {/* Footer fixe */}
      <View style={styles.footer}>
        <ProgressBar pct={pct} />
        <View style={{ flexDirection: "row", gap: SPACING.m, marginTop: SPACING.s }}>
          <PrimaryButton title="Retour" variant="ghost" onPress={onBack} />
          <PrimaryButton title={current.key === "resume" ? "Continuer" : "Suivant"} onPress={onNext} disabled={!canContinue()} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: SPACING.l, paddingBottom: 140 }, // marge bas pour le footer
  input: {
    borderWidth: 1, borderColor: "#E5E7EB", borderRadius: RADIUS.m, padding: 12, marginBottom: SPACING.s, backgroundColor: "#FFF",
  },
  label: { marginTop: SPACING.s, marginBottom: 6, color: COLORS.gray },
  footer: {
    position: "absolute", left: 0, right: 0, bottom: 0, padding: SPACING.m, backgroundColor: COLORS.white, borderTopWidth: 1, borderTopColor: "#E5E7EB",
  },
});