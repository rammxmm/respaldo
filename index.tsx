import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator, ImageBackground, KeyboardAvoidingView, Platform, ScrollView,
  StyleSheet, Text, TextInput, TouchableOpacity, View
} from "react-native";
import { C } from "./_layout";

const SINTOMAS_RAPIDOS = ["No enciende", "Se calienta", "Frena mal", "Ruido extraño", "Pierde potencia"];

export default function HomeScreen() {
  const [role, setRole] = useState("CLIENTE"); 
  const [text, setText] = useState("");
  const [anio, setAnio] = useState("");
  const [modelo, setModelo] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem("userRole").then((r) => {
        if (r) setRole(r);
      });
    }, [])
  );

  const isWorkshop = role === "TALLER";

  // ─── CONEXIÓN A GEMINI (INTACTA PARA EL USUARIO) ─────────────────────────
  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);

    // Tu API KEY de Gemini
    const API_KEY = "AIzaSyAq13I_fJ1BU0a1j7LVXUN9sKbeg5mH7Vk"; 
    const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

    try {
      const prompt = `Actúa como un mecánico experto. Analiza este síntoma de un vehículo ${anio || ""} ${modelo || ""}: "${text}"
      Devuelve estrictamente un JSON con esta estructura:
      {
        "causes": ["causa 1", "causa 2"],
        "severity": "BAJA|MEDIA|ALTA|CRITICA",
        "estimatedCost": "rango en MXN, ej. $500 - $1500",
        "recommendation": "que hacer de inmediato"
      }`;

      const response = await fetch(GEMINI_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Error al conectar con Gemini");
      }

      const resultadoString = data.candidates[0].content.parts[0].text;
      const parsedResult = JSON.parse(resultadoString);
      setResult(parsedResult);

    } catch (error) {
      console.error("Fallo la conexión:", error);
      alert("Error de conexión. Verifica tu internet.");
    } finally {
      setLoading(false);
    }
  };

  // ─── VISTA DEL TALLER (SOLO PERFIL DE NEGOCIO, CERO GARAJE) ─────────────────────────
  if (isWorkshop) {
    return (
      <ScrollView style={s.root} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <View style={[s.headerRow, { paddingHorizontal: 24, paddingTop: Platform.OS === 'ios' ? 60 : 40, paddingBottom: 16, backgroundColor: C.bg, zIndex: 10 }]}>
          <MaterialCommunityIcons name="menu" size={24} color={C.text} />
          <Text style={s.logoText}>Mecani<Text style={{ color: C.orange }}>Q</Text> Taller</Text>
          <MaterialCommunityIcons name="bell-outline" size={24} color={C.text} />
        </View>

        <ImageBackground source={{ uri: "https://images.unsplash.com/photo-1613214149922-f1809c99b414?q=80&w=1000&auto=format&fit=crop" }} style={s.heroBg}>
          <View style={s.heroOverlay} />
        </ImageBackground>
        
        <View style={s.profileHeader}>
          <View style={s.avatarContainer}><Text style={s.avatarText}>MECANI<Text style={{color: C.orange}}>Q</Text></Text></View>
          <Text style={s.workshopTitle}>MecaniQ Performance</Text>
          <Text style={s.workshopSub}>⭐ 4.9 (124 reseñas)   📍 Santiago de Querétaro, Qro.</Text>
          
          <View style={s.actionRow}>
            <TouchableOpacity style={s.btnPrimary}><Text style={s.btnPrimaryText}>Editar Perfil</Text></TouchableOpacity>
            <TouchableOpacity style={s.btnSecondary}><Text style={s.btnSecondaryText}>Ver Reseñas</Text></TouchableOpacity>
          </View>

          <View style={s.statsContainer}>
            <View style={s.statBox}><Text style={s.statNum}>1.2k</Text><Text style={s.statLabel}>TRABAJOS</Text></View>
            <View style={s.statBox}><Text style={s.statNum}>15</Text><Text style={s.statLabel}>AÑOS EXP.</Text></View>
            <View style={s.statBox}><Text style={s.statNum}>98%</Text><Text style={s.statLabel}>SATISFACCIÓN</Text></View>
          </View>
        </View>

        <View style={s.workshopContent}>
          {/* Especialidades */}
          <View style={s.sectionCard}>
            <View style={s.sectionHeader}><MaterialCommunityIcons name="check-decagram" size={18} color={C.orange}/><Text style={s.sectionTitle}>ESPECIALIDADES</Text></View>
            <View style={s.chipsWrap}>
              {["Motor", "Frenos", "Suspensión", "Electrónica"].map((esp, i) => (
                <View key={i} style={s.chipDark}><Text style={s.chipDarkText}>{esp}</Text></View>
              ))}
            </View>
          </View>

          {/* Catálogo de Servicios */}
          <View style={s.sectionCard}>
            <View style={s.sectionHeader}><MaterialCommunityIcons name="wrench" size={18} color={C.orange}/><Text style={s.sectionTitle}>CATÁLOGO DE SERVICIOS</Text></View>
            <View style={s.serviceItem}>
              <View style={{flex: 1}}><Text style={s.serviceTitle}>Afinación Mayor</Text><Text style={s.serviceDesc}>Reemplazo de bujías y limpieza.</Text></View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={C.muted} />
            </View>
            <View style={[s.serviceItem, { borderBottomWidth: 0 }]}>
              <View style={{flex: 1}}>
                <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 4}}>
                  <Text style={s.serviceTitle}>Escaneo Diagnóstico IA</Text>
                  <View style={s.recBadge}><Text style={s.recBadgeText}>RECOMENDADO</Text></View>
                </View>
                <Text style={s.serviceDesc}>Telemetría avanzada con reporte.</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={C.muted} />
            </View>
          </View>

          {/* Horario */}
          <View style={s.sectionCard}>
            <View style={s.sectionHeader}><MaterialCommunityIcons name="clock-outline" size={18} color={C.orange}/><Text style={s.sectionTitle}>HORARIO</Text></View>
            <View style={s.timeRow}><Text style={s.timeDay}>Lunes - Viernes</Text><Text style={s.timeHours}>08:00 - 18:00</Text></View>
            <View style={s.timeRow}><Text style={s.timeDay}>Sábado</Text><Text style={s.timeHours}>09:00 - 14:00</Text></View>
            <View style={s.timeRow}><Text style={s.timeDay}>Domingo</Text><Text style={{color: C.badge.CRITICA, fontWeight: '700', fontSize: 13}}>Cerrado</Text></View>
          </View>
        </View>
      </ScrollView>
    );
  }

  // ─── VISTA DEL USUARIO (DIAGNÓSTICO INTACTO) ────────────────────────
  return (
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        
        <View style={s.headerRow}>
          <MaterialCommunityIcons name="menu" size={24} color={C.text} />
          <Text style={s.logoText}>Mecani<Text style={{ color: C.orange }}>Q</Text></Text>
          <MaterialCommunityIcons name="account-circle" size={28} color={C.muted} />
        </View>

        <View style={s.header}>
          <Text style={s.title}>Describe la falla de tu vehículo</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
            <MaterialCommunityIcons name="creation" size={16} color={C.orange} style={{ marginRight: 6 }} />
            <Text style={s.subtitle}>Análisis inteligente impulsado por Gemini AI</Text>
          </View>
        </View>

        <Text style={s.inputLabel}>Síntomas detallados</Text>
        <View style={s.inputWrapper}>
          <TextInput
            style={s.textArea}
            placeholder="Ej: El motor tiembla al acelerar y se escucha un ruido metálico en la parte delantera derecha..."
            placeholderTextColor={C.muted}
            multiline
            value={text}
            onChangeText={setText}
            editable={!loading}
          />
          <TouchableOpacity style={s.floatingMicBtn}>
            <MaterialCommunityIcons name="microphone-outline" size={22} color="#000" />
          </TouchableOpacity>
        </View>

        <Text style={s.inputLabel}>Selección rápida</Text>
        <View style={s.chipsWrap}>
          {SINTOMAS_RAPIDOS.map((sintoma, i) => (
            <TouchableOpacity key={i} style={s.chipDark} onPress={() => setText(prev => prev ? `${prev}, ${sintoma}` : sintoma)}>
              <Text style={s.chipDarkText}>{sintoma}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={s.rowInputs}>
          <View style={{ flex: 1, marginRight: 12 }}>
            <Text style={s.inputLabel}>Año</Text>
            <TextInput 
              style={s.inputSmall} 
              placeholder="Ej: 2018" 
              placeholderTextColor={C.muted} 
              keyboardType="numeric"
              value={anio}
              onChangeText={setAnio}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.inputLabel}>Modelo</Text>
            <TextInput 
              style={s.inputSmall} 
              placeholder="Ej: Honda Civic" 
              placeholderTextColor={C.muted} 
              value={modelo}
              onChangeText={setModelo}
            />
          </View>
        </View>

        <TouchableOpacity style={[s.analyzeBtnMain, (!text || loading) && s.btnDisabled]} onPress={handleAnalyze} disabled={!text || loading}>
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <MaterialCommunityIcons name="robot-outline" size={20} color="#000" style={{ marginRight: 8 }} />
              <Text style={s.analyzeTxt}>Analizar con Gemini</Text>
            </View>
          )}
        </TouchableOpacity>

        {result ? (
          <View style={[s.resultCard, { marginTop: 16 }]}>
            <View style={s.resultHeader}>
              <Text style={s.resultTitle}>Resultado del diagnóstico</Text>
              <View style={[s.badge, { backgroundColor: C.badge[result.severity as keyof typeof C.badge] || C.badge.MEDIA }]}>
                <Text style={s.badgeTxt}>{result.severity}</Text>
              </View>
            </View>
            <Text style={s.sectionLabel}>POSIBLES CAUSAS</Text>
            {result.causes?.map((c: string, i: number) => <Text key={i} style={s.causeText}>• {c}</Text>)}
            <Text style={s.sectionLabel}>COSTO ESTIMADO</Text>
            <Text style={s.costText}>{result.estimatedCost}</Text>
            <Text style={s.sectionLabel}>RECOMENDACIÓN</Text>
            <Text style={s.recText}>{result.recommendation}</Text>
          </View>
        ) : (
          <View style={s.emptyStateCard}>
            <View style={s.emptyStateHeader}>
              <MaterialCommunityIcons name="magnify-scan" size={20} color={C.orange} style={{ marginRight: 8 }} />
              <Text style={s.emptyStateTitle}>Resultado del diagnóstico</Text>
            </View>
            
            <View style={s.emptyStateIconWrapper}>
              <MaterialCommunityIcons name="cpu-64-bit" size={32} color={C.muted} />
            </View>
            <Text style={s.emptyStateMainText}>Esperando telemetría</Text>
            <Text style={s.emptyStateSubText}>Ingresa los síntomas y detalles de tu vehículo para iniciar el análisis con IA.</Text>
          </View>
        )}

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  scroll: { padding: 24, paddingTop: Platform.OS === "ios" ? 60 : 40, paddingBottom: 60 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 32 },
  logoText: { fontSize: 20, fontWeight: "800", color: C.text },
  header: { marginBottom: 32 },
  title: { fontSize: 32, fontWeight: "900", color: C.text, letterSpacing: -1, lineHeight: 36 },
  subtitle: { fontSize: 13, color: C.muted },
  
  // Inputs Usuario
  inputLabel: { color: C.text, fontSize: 13, fontWeight: "600", marginBottom: 12 },
  inputWrapper: { position: "relative", marginBottom: 24 },
  textArea: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.dim, borderRadius: 16, padding: 16, paddingBottom: 48, color: C.text, minHeight: 120, textAlignVertical: "top" },
  floatingMicBtn: { position: "absolute", bottom: 12, right: 12, width: 44, height: 44, borderRadius: 22, backgroundColor: C.orange, justifyContent: "center", alignItems: "center", shadowColor: C.orange, shadowOpacity: 0.3, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  chipsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 24 },
  chipDark: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.dim, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20 },
  chipDarkText: { color: C.muted, fontSize: 13, fontWeight: "500" },
  rowInputs: { flexDirection: "row", marginBottom: 24 },
  inputSmall: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.dim, borderRadius: 12, padding: 16, color: C.text, fontSize: 14 },
  analyzeBtnMain: { backgroundColor: C.orange, width: "100%", height: 56, borderRadius: 14, justifyContent: "center", alignItems: "center", marginBottom: 24 },
  btnDisabled: { opacity: 0.5 },
  analyzeTxt: { color: "#000", fontWeight: "800", fontSize: 15, letterSpacing: 0.5 },
  
  // Estado Vacío y Resultado (Usuario)
  emptyStateCard: { backgroundColor: C.surface, borderRadius: 24, padding: 24, borderWidth: 1, borderColor: C.dim, alignItems: "center" },
  emptyStateHeader: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start", marginBottom: 40 },
  emptyStateTitle: { fontSize: 16, fontWeight: "700", color: C.text },
  emptyStateIconWrapper: { width: 80, height: 80, borderRadius: 40, backgroundColor: "rgba(255,255,255,0.03)", justifyContent: "center", alignItems: "center", marginBottom: 24, borderWidth: 1, borderColor: C.dim },
  emptyStateMainText: { fontSize: 18, fontWeight: "800", color: C.text, marginBottom: 8 },
  emptyStateSubText: { fontSize: 13, color: C.muted, textAlign: "center", lineHeight: 20, paddingHorizontal: 16 },
  resultCard: { backgroundColor: C.surface, borderRadius: 24, padding: 24, borderWidth: 1, borderColor: C.dim },
  resultHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: C.dim },
  resultTitle: { fontSize: 16, fontWeight: "700", color: C.text },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeTxt: { color: "#FFF", fontSize: 10, fontWeight: "800" },
  sectionLabel: { fontSize: 11, fontWeight: "700", color: C.muted, letterSpacing: 1.5, marginTop: 16, marginBottom: 8 },
  causeText: { color: C.text, fontSize: 14, lineHeight: 22, marginBottom: 4 },
  costText: { color: C.orange, fontSize: 20, fontWeight: "800" },
  recText: { color: C.text, fontSize: 14, lineHeight: 22, backgroundColor: C.dim, padding: 12, borderRadius: 12, marginTop: 8 },

  // Taller Styles 
  heroBg: { height: 180, width: '100%', resizeMode: 'cover' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(11, 11, 15, 0.6)' },
  profileHeader: { alignItems: 'center', marginTop: -45, paddingHorizontal: 24 },
  avatarContainer: { width: 90, height: 90, borderRadius: 45, backgroundColor: C.surface, justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: C.bg, marginBottom: 12 },
  avatarText: { color: C.text, fontSize: 14, fontWeight: '900', letterSpacing: 1 },
  workshopTitle: { fontSize: 24, fontWeight: '800', color: C.text, marginBottom: 4 },
  workshopSub: { fontSize: 12, color: C.muted, marginBottom: 20 },
  actionRow: { flexDirection: 'row', gap: 12, width: '100%', marginBottom: 32 },
  btnPrimary: { flex: 1, backgroundColor: C.orange, paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  btnPrimaryText: { color: '#000', fontWeight: '800', fontSize: 14 },
  btnSecondary: { flex: 1, backgroundColor: C.surface, paddingVertical: 12, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: C.dim },
  btnSecondaryText: { color: C.text, fontWeight: '600', fontSize: 14 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', gap: 12, marginBottom: 24 },
  statBox: { flex: 1, backgroundColor: C.surface, paddingVertical: 16, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: C.dim },
  statNum: { color: C.orange, fontSize: 20, fontWeight: '900', marginBottom: 4 },
  statLabel: { color: C.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  workshopContent: { paddingHorizontal: 24 },
  sectionCard: { backgroundColor: C.surface, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: C.dim, marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 8 },
  sectionTitle: { color: C.muted, fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  serviceItem: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.dim, flexDirection: 'row', alignItems: 'center' },
  serviceTitle: { color: C.text, fontSize: 15, fontWeight: '700', marginBottom: 4 },
  serviceDesc: { color: C.muted, fontSize: 12, lineHeight: 18 },
  recBadge: { backgroundColor: 'rgba(255,107,44,0.15)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, marginLeft: 8 },
  recBadgeText: { color: C.orange, fontSize: 9, fontWeight: '800' },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  timeDay: { color: C.muted, fontSize: 13 },
  timeHours: { color: C.text, fontSize: 13, fontWeight: '600' }
});