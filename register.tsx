import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { C } from "./_layout";
 
function Field({ label, value, onChange, placeholder, secure }: any) {
  const [show, setShow] = useState(false);
  const [focused, setFocused] = useState(false);
 
  return (
    <View style={s.fieldGroup}>
      <Text style={s.fieldLabel}>{label}</Text>
      <View style={[s.inputWrap, focused && s.inputWrapFocused]}>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={C.muted}
          secureTextEntry={secure && !show}
          autoCapitalize="none"
          style={s.input}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {secure && (
          <TouchableOpacity onPress={() => setShow(!show)} style={s.eyeBtn}>
            <Text style={{ color: C.muted, fontSize: 16 }}>
              {show ? "Ocultar" : "Ver"}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
 
export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
 
  async function handleRegister() {
    if (!name || !email || !password || !confirm) {
      setError("Completa todos los campos");
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden");
      return;
    }
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    setError("");
    setLoading(true);
 
    // TODO: conectar con tu endpoint real, ej: POST /api/register
    // const res = await fetch(`${API_URL}/api/register`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ name, email, password }),
    // });
 
    setTimeout(() => {
      setLoading(false);
      router.replace("/login");
    }, 1200);
  }
 
  return (
    <KeyboardAvoidingView
      style={s.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <ScrollView
        contentContainerStyle={s.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={s.logoSection}>
          <View style={s.emblem}>
            <Text style={s.emblemText}>GR</Text>
          </View>
          <Text style={s.wordmark}>
            GARAGE <Text style={{ color: C.orange }}>REAL</Text>
          </Text>
          <Text style={s.tagline}>DIAGNÓSTICO INTELIGENTE POR IA</Text>
        </View>
 
        <View style={s.card}>
          <Text style={s.cardTitle}>Crea tu cuenta</Text>
          <Text style={s.cardSub}>Regístrate para comenzar tu diagnóstico</Text>
          <View style={s.divider} />
 
          <Field
            label="NOMBRE COMPLETO"
            value={name}
            onChange={setName}
            placeholder="Juan Pérez"
          />
          <Field
            label="CORREO ELECTRÓNICO"
            value={email}
            onChange={setEmail}
            placeholder="cliente@garagereal.com"
          />
          <Field
            label="CONTRASEÑA"
            value={password}
            onChange={setPassword}
            placeholder="Mínimo 6 caracteres"
            secure
          />
          <Field
            label="CONFIRMAR CONTRASEÑA"
            value={confirm}
            onChange={setConfirm}
            placeholder="Repite tu contraseña"
            secure
          />
 
          {!!error && (
            <View style={s.errorBox}>
              <Text style={s.errorText}>{error}</Text>
            </View>
          )}
 
          <TouchableOpacity
            onPress={handleRegister}
            style={[s.btn, loading && s.btnLoading]}
            activeOpacity={0.8}
          >
            <Text style={s.btnLabel}>
              {loading ? "CREANDO CUENTA..." : "CREAR CUENTA"}
            </Text>
          </TouchableOpacity>
 
          <TouchableOpacity
            onPress={() => router.replace("/login")}
            style={s.loginBtn}
          >
            <Text style={s.loginText}>
              ¿Ya tienes cuenta?{" "}
              <Text style={{ color: C.orange, fontWeight: "bold" }}>
                Inicia sesión
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
 
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === "ios" ? 72 : 48,
    paddingBottom: 40,
    justifyContent: "center",
  },
  logoSection: { alignItems: "center", marginBottom: 36 },
  emblem: {
    width: 72,
    height: 72,
    backgroundColor: "rgba(255,107,44,0.15)",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255,107,44,0.3)",
    shadowColor: C.orange,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  emblemText: {
    fontSize: 28,
    fontWeight: "900",
    color: C.orange,
    letterSpacing: 2,
  },
  wordmark: {
    fontSize: 26,
    fontWeight: "800",
    color: C.text,
    letterSpacing: 4,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 10,
    color: C.muted,
    letterSpacing: 2,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  card: {
    backgroundColor: "rgba(26,26,29,0.85)",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 12,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: C.text,
    marginBottom: 4,
  },
  cardSub: { fontSize: 14, color: C.muted },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.05)",
    marginVertical: 20,
  },
  fieldGroup: { marginBottom: 16 },
  fieldLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: C.muted,
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
    borderWidth: 1,
    borderColor: C.dim,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
  },
  inputWrapFocused: {
    borderColor: C.orange,
    backgroundColor: "rgba(255,107,44,0.05)",
  },
  input: { flex: 1, color: C.text, fontSize: 16 },
  eyeBtn: { paddingLeft: 12 },
  errorBox: {
    backgroundColor: "rgba(244,67,54,0.15)",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(244,67,54,0.3)",
  },
  errorText: { color: "#FF8A80", fontSize: 13, textAlign: "center" },
  btn: {
    backgroundColor: C.orange,
    borderRadius: 16,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: C.orange,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  btnLoading: { opacity: 0.7 },
  btnLabel: {
    color: "#000",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  loginBtn: { marginTop: 24, alignItems: "center" },
  loginText: { color: C.muted, fontSize: 14 },
});
 