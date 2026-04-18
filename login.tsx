import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { C, useAuth } from "./_layout"; // Importamos el contexto

export default function LoginScreen() {
  const { refreshRole } = useAuth(); // ⚡ Traemos la función actualizadora
  const [isWorkshop, setIsWorkshop] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    const role = isWorkshop ? "TALLER" : "CLIENTE";
    await AsyncStorage.setItem("userRole", role);
    
    // ⚡ Le avisamos a la app que el rol acaba de cambiar
    refreshRole();

    setTimeout(() => {
      setLoading(false);
      router.replace("/");
    }, 800);
  };

  return (
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={s.container}>
        <View style={s.logoContainer}>
          <MaterialCommunityIcons name="engine-outline" size={64} color={C.orange} />
          <Text style={s.logoText}>Mecani<Text style={{ color: C.orange }}>Q</Text></Text>
          <Text style={s.subtitle}>Tu vehículo en buenas manos</Text>
        </View>

        <View style={s.form}>
          <Text style={s.label}>Tipo de Cuenta</Text>
          <View style={s.toggleContainer}>
            <TouchableOpacity style={[s.toggleBtn, !isWorkshop && s.toggleActive]} onPress={() => setIsWorkshop(false)}>
              <Text style={[s.toggleText, !isWorkshop && s.toggleTextActive]}>Soy Cliente</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.toggleBtn, isWorkshop && s.toggleActive]} onPress={() => setIsWorkshop(true)}>
              <Text style={[s.toggleText, isWorkshop && s.toggleTextActive]}>Soy Taller</Text>
            </TouchableOpacity>
          </View>

          <Text style={s.label}>Correo Electrónico</Text>
          <TextInput style={s.input} placeholder="ejemplo@correo.com" placeholderTextColor={C.muted} keyboardType="email-address" autoCapitalize="none" />

          <Text style={s.label}>Contraseña</Text>
          <TextInput style={s.input} placeholder="••••••••" placeholderTextColor={C.muted} secureTextEntry />

          <TouchableOpacity style={s.loginBtn} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="#000" /> : <Text style={s.loginBtnText}>Iniciar Sesión</Text>}
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  container: { flex: 1, justifyContent: "center", padding: 24 },
  logoContainer: { alignItems: "center", marginBottom: 48 },
  logoText: { fontSize: 40, fontWeight: "900", color: C.text, letterSpacing: -1, marginTop: 16 },
  subtitle: { color: C.muted, fontSize: 14, marginTop: 8 },
  form: { backgroundColor: C.surface, padding: 24, borderRadius: 24, borderWidth: 1, borderColor: C.dim },
  label: { color: C.text, fontSize: 12, fontWeight: "700", marginBottom: 8, letterSpacing: 0.5 },
  input: { backgroundColor: C.bg, borderWidth: 1, borderColor: C.dim, borderRadius: 12, padding: 16, color: C.text, marginBottom: 24 },
  toggleContainer: { flexDirection: "row", backgroundColor: C.bg, borderRadius: 12, padding: 4, marginBottom: 24, borderWidth: 1, borderColor: C.dim },
  toggleBtn: { flex: 1, paddingVertical: 12, alignItems: "center", borderRadius: 8 },
  toggleActive: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.dim },
  toggleText: { color: C.muted, fontWeight: "600", fontSize: 13 },
  toggleTextActive: { color: C.orange, fontWeight: "800" },
  loginBtn: { backgroundColor: C.orange, height: 56, borderRadius: 12, justifyContent: "center", alignItems: "center", marginTop: 8 },
  loginBtnText: { color: "#000", fontWeight: "800", fontSize: 15 },
});