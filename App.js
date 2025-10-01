import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StatusBar } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";

/* === Navigation par onglets === */
import MainTabs from "./src/navigation/MainTabs";

/* === Ecrans === */
import HomeScreen from "./src/screens/HomeScreen";
import QuestionnaireFreeScreen from "./src/screens/QuestionnaireFreeScreen";
import PacksScreen from "./src/screens/PacksScreen";
import PaywallScreen from "./src/screens/PaywallScreen";
import AdScreen from "./src/screens/AdScreen";

/* (Ces écrans sont déjà inclus dans MainTabs mais on les garde
   si tu veux aussi y accéder depuis le Stack si besoin) */
import DashboardScreen from "./src/screens/DashboardScreen";
import PlanningScreen from "./src/screens/PlanningScreen";
import NutritionScreen from "./src/screens/NutritionScreen";
import PremiumScreen from "./src/screens/PremiumScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import ProgramScreen from "./src/screens/ProgramScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  const [bootReady, setBootReady] = useState(false);
  const [hasOnboarded, setHasOnboarded] = useState(false);

  // Au démarrage : on lit si l’utilisateur a déjà fait le questionnaire
  useEffect(() => {
    (async () => {
      try {
        const value = await AsyncStorage.getItem("hasOnboarded");
        setHasOnboarded(value === "true");
      } catch (e) {
        // en cas d'erreur, on considère non-onboardé
        setHasOnboarded(false);
      } finally {
        setBootReady(true);
      }
    })();
  }, []);

  if (!bootReady) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFFFFF",
        }}
      >
        <ActivityIndicator size="large" color="#16A34A" />
        <StatusBar barStyle="dark-content" />
      </View>
    );
  }

  // Si déjà onboardé -> on démarre sur les tabs, sinon sur Home
  const startRoute = hasOnboarded ? "MainTabs" : "Home";

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar barStyle="dark-content" />
        <Stack.Navigator
          initialRouteName={startRoute}
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen
            name="QuestionnaireFree"
            component={QuestionnaireFreeScreen}
          />
          <Stack.Screen name="Packs" component={PacksScreen} />
          <Stack.Screen name="Paywall" component={PaywallScreen} />
          <Stack.Screen name="Ad" component={AdScreen} />
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="Planning" component={PlanningScreen} />
          <Stack.Screen name="Nutrition" component={NutritionScreen} />
          <Stack.Screen name="Premium" component={PremiumScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Program" component={ProgramScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}