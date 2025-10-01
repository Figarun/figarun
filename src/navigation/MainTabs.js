import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

// === Écrans ===
import DashboardScreen from "../screens/DashboardScreen";
import PlanningScreen from "../screens/PlanningScreen";
import NutritionScreen from "../screens/NutritionScreen";
import PremiumScreen from "../screens/PremiumScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  const insets = useSafeAreaInsets(); // gère l’encoche / gesture bar

  return (
    <Tab.Navigator
      initialRouteName="Accueil"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#16A34A",   // vert FigaRUN
        tabBarInactiveTintColor: "#94A3B8", // gris

        // Hauteur + padding suffisants pour voir icône + libellé
        tabBarStyle: {
          position: "absolute",
          left: 16,
          right: 16,
          bottom: Math.max(12, insets.bottom + 8), // remonte au-dessus de la barre système
          height: 78,             // plus haut que la valeur par défaut
          paddingTop: 6,
          paddingBottom: Math.max(8, insets.bottom / 2),
          borderRadius: 20,
          backgroundColor: "#FFFFFF",
          borderTopWidth: 0,
          // ombres
          elevation: 6,
          shadowColor: "#000",
          shadowOpacity: 0.12,
          shadowOffset: { width: 0, height: 3 },
          shadowRadius: 8,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 2,
          marginBottom: 2,
        },

        tabBarIconStyle: {
          marginTop: 2,
        },

        tabBarIcon: ({ color, size }) => {
          // Icônes Ionicons valides
          const iconMap = {
            Accueil: "home-outline",
            Planning: "calendar-outline",
            Nutrition: "fast-food-outline",
            Premium: "trophy-outline", // (Ionicons n’a pas "crown")
          };
          const name = iconMap[route.name] ?? "ellipse-outline";
          return <Ionicons name={name} size={20} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Accueil"
        component={DashboardScreen}
        options={{ title: "Accueil" }}
      />
      <Tab.Screen
        name="Planning"
        component={PlanningScreen}
        options={{ title: "Planning" }}
      />
      <Tab.Screen
        name="Nutrition"
        component={NutritionScreen}
        options={{ title: "Nutrition" }}
      />
      <Tab.Screen
        name="Premium"
        component={PremiumScreen}
        options={{ title: "Premium" }}
      />
    </Tab.Navigator>
  );
}