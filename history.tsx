import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { C } from "./_layout";

export default function HistoryScreen() {
  const [role, setRole] = useState("CLIENTE");

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem("userRole").then((r) => {
        if (r) setRole(r);
      });
    }, [])
  );

  const isWorkshop = role === "TALLER";

  // ─── VISTA DEL TALLER ─────────────────────────────
  if (isWorkshop) {
    return (
      <View style={s.root}>
        <View style={s.wsHeader}>
          <Text style={s.wsTitle}>Historial de Trabajos</Text>
        </View>

        <ScrollView contentContainerStyle={s.wsScroll} showsVerticalScrollIndicator={false}>
          <View style={s.searchRow}>
            <View style={s.searchBox}>
              <MaterialCommunityIcons name="magnify" size={20} color={C.muted} style={{marginRight: 8}}/>
              <TextInput style={s.searchInput} placeholder="Buscar vehículo..." placeholderTextColor={C.muted} />
            </View>
          </View>

          <View style={s.jobCard}>
            <View style={s.jobRow}>
              <Text style={s.jobCar}>BMW M4 2021</Text>
              <View style={[s.jobBadge, { backgroundColor: "rgba(224, 64, 251, 0.15)" }]}><Text style={{ color: "#E040FB", fontSize: 9, fontWeight: '900' }}>COMPLETADO</Text></View>
            </View>
            <Text style={s.jobDesc}>Afinación Mayor</Text>
            <View style={s.jobFooter}>
              <Text style={s.jobDate}>📅 12 Oct 2025</Text>
              <View style={{ alignItems: 'flex-end' }}><Text style={s.jobCostLabel}>Costo Total</Text><Text style={s.jobCost}>$8,500 MXN</Text></View>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  // ─── VISTA DEL USUARIO ─────────────────────────
  return (
    <ScrollView style={s.root} contentContainerStyle={s.scroll}>
      <View style={s.headerRow}>
        <View>
          <Text style={s.pageTitle}>Historial <Text style={{ color: C.orange }}>IA</Text></Text>
          <Text style={s.pageSubtitle}>Tus diagnósticos recientes</Text>
        </View>
      </View>

      <View style={s.emptyRoot}>
        <MaterialCommunityIcons name="folder-open-outline" size={48} color={C.dim} style={{marginBottom: 16}} />
        <Text style={s.emptyTitle}>Sin diagnósticos aún</Text>
        <Text style={s.emptySubtitle}>Ve a la pestaña de Diagnóstico para comenzar.</Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  scroll: { paddingTop: Platform.OS === "ios" ? 72 : 50, paddingHorizontal: 24, paddingBottom: 60 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  pageTitle: { fontSize: 32, fontWeight: "900", color: C.text, letterSpacing: -1 },
  pageSubtitle: { fontSize: 14, color: C.muted, marginTop: 4 },
  emptyRoot: { flex: 1, backgroundColor: C.surface, borderRadius: 20, justifyContent: "center", alignItems: "center", padding: 40, borderWidth: 1, borderColor: C.dim, marginTop: 40 },
  emptyTitle: { fontSize: 18, fontWeight: "800", color: C.text, marginBottom: 8 },
  emptySubtitle: { fontSize: 13, color: C.muted, textAlign: "center", lineHeight: 22 },
  wsHeader: { flexDirection: 'row', alignItems: 'center', paddingTop: Platform.OS === "ios" ? 60 : 40, paddingHorizontal: 24, paddingBottom: 16, backgroundColor: C.bg },
  wsTitle: { fontSize: 24, fontWeight: '800', color: C.text },
  wsScroll: { paddingHorizontal: 24, paddingBottom: 60, paddingTop: 16 },
  searchRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderWidth: 1, borderColor: C.dim, borderRadius: 12, paddingHorizontal: 16, height: 48 },
  searchInput: { flex: 1, color: C.text, fontSize: 14 },
  jobCard: { backgroundColor: C.surface, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: C.dim, marginBottom: 16 },
  jobRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  jobCar: { color: C.text, fontSize: 16, fontWeight: '800' },
  jobBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  jobDesc: { color: C.muted, fontSize: 13, marginBottom: 24 },
  jobFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  jobDate: { color: C.muted, fontSize: 12 },
  jobCostLabel: { color: C.muted, fontSize: 10, marginBottom: 4 },
  jobCost: { color: C.orange, fontSize: 18, fontWeight: '900' }
});