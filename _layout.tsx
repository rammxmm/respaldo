import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Tabs } from "expo-router";
import { createContext, useContext, useEffect, useState } from "react";
import { Platform, StatusBar, StyleSheet, View } from "react-native";

// 1. Creamos el canal de comunicación global
const AuthContext = createContext({
  role: "CLIENTE",
  refreshRole: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const C = {
  bg:       "#0B0B0F",
  surface:  "#1A1A1D",
  orange:   "#FF6B2C",
  dim:      "#222226",
  text:     "#FFFFFF",
  muted:    "#88888C",
  badge: { BAJA: "#4CAF50", MEDIA: "#FFC107", ALTA: "#FF5722", CRITICA: "#F44336" }
};

export default function TabLayout() {
  const [role, setRole] = useState("CLIENTE");

  const loadRole = async () => {
    const savedRole = await AsyncStorage.getItem("userRole");
    if (savedRole) setRole(savedRole);
  };

  useEffect(() => {
    loadRole();
  }, []);

  const isWorkshop = role === "TALLER";

  return (
    <AuthContext.Provider value={{ role, refreshRole: loadRole }}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <Tabs
        key={role} // ⚡ El truco de magia: Fuerza a recargar el menú al cambiar el rol
        initialRouteName="login"
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: C.orange,
          tabBarInactiveTintColor: C.muted,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabBarLabel,
          sceneStyle: { backgroundColor: C.bg },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: isWorkshop ? "Mi Taller" : "Diagnóstico",
            tabBarIcon: ({ color, focused }) => (
              <View style={styles.iconWrapper}>
                {focused && <View style={styles.activeTopLine} />}
                <MaterialCommunityIcons name={isWorkshop ? "storefront" : "car-wrench"} size={24} color={color} />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="history"
          options={{
            title: "Historial",
            href: isWorkshop ? null : undefined, // Desaparece para Taller
            tabBarIcon: ({ color, focused }) => (
              <View style={styles.iconWrapper}>
                {focused && <View style={styles.activeTopLine} />}
                <MaterialCommunityIcons name="history" size={24} color={color} />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="garage"
          options={{
            title: "Garaje",
            href: isWorkshop ? null : undefined, // Desaparece para Taller
            tabBarIcon: ({ color, focused }) => (
              <View style={styles.iconWrapper}>
                {focused && <View style={styles.activeTopLine} />}
                <MaterialCommunityIcons name="garage-variant" size={24} color={color} />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: "Perfil",
            tabBarIcon: ({ color, focused }) => (
              <View style={styles.iconWrapper}>
                {focused && <View style={styles.activeTopLine} />}
                <MaterialCommunityIcons name="account-outline" size={24} color={color} />
              </View>
            ),
          }}
        />
        
        <Tabs.Screen name="login" options={{ href: null, tabBarStyle: { display: "none" } }} />
        <Tabs.Screen name="register" options={{ href: null, tabBarStyle: { display: "none" } }} />
      </Tabs>
    </AuthContext.Provider>
  );
}

const styles = StyleSheet.create({
  tabBar: { backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.dim, height: Platform.OS === "ios" ? 85 : 65, paddingBottom: Platform.OS === "ios" ? 25 : 8, paddingTop: 8 },
  tabBarLabel: { fontSize: 10, fontWeight: "600", marginTop: 2 },
  iconWrapper: { alignItems: 'center', justifyContent: 'center', width: 40, height: 30 },
  activeTopLine: { position: 'absolute', top: -12, width: 24, height: 3, backgroundColor: C.orange, borderBottomLeftRadius: 4, borderBottomRightRadius: 4 }
});