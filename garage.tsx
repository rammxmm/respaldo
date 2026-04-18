import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { C } from "./_layout";

export default function GarageScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Mi Garaje</Text>
      <Text style={styles.subtitle}>Gestión y control de gastos de tu vehículo</Text>

      {/* Tarjeta del Vehículo Principal */}
      <View style={styles.carCard}>
        <View style={styles.carHeader}>
          <View style={styles.carIconBox}>
            <MaterialCommunityIcons name="car-sports" size={32} color="#FFF" />
          </View>
          <View style={styles.carInfo}>
            <Text style={styles.carName}>Toyota Corolla</Text>
            <Text style={styles.carDetails}>2018 • Placa: ABC-1234</Text>
          </View>
          <MaterialCommunityIcons name="dots-vertical" size={24} color={C.muted} />
        </View>
        
        <View style={styles.carStatusRow}>
          <View style={styles.statusBadge}>
            <MaterialCommunityIcons name="check-circle" size={14} color={C.badge.BAJA} style={{ marginRight: 4 }} />
            <Text style={{ color: C.badge.BAJA, fontSize: 12, fontWeight: "700" }}>Sistema Óptimo</Text>
          </View>
          <Text style={styles.kmText}>85,400 km</Text>
        </View>
      </View>

      {/* Resumen Financiero */}
      <View style={styles.financeRow}>
        <View style={styles.financeBox}>
          <Text style={styles.financeLabel}>GASTO ANUAL</Text>
          <Text style={styles.financeAmount}>$12,400</Text>
          <Text style={styles.financeCurrency}>MXN</Text>
        </View>
        <View style={styles.financeBox}>
          <Text style={styles.financeLabel}>PRÓXIMO SERVICIO</Text>
          <Text style={[styles.financeAmount, { color: C.text }]}>En 2</Text>
          <Text style={styles.financeCurrency}>Meses</Text>
        </View>
      </View>

      {/* Historial de Mantenimientos */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Historial de Servicios</Text>
        <TouchableOpacity>
          <Text style={styles.linkText}>Ver todos</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.historyCard}>
        <View style={styles.historyItem}>
          <View style={styles.historyIcon}><MaterialCommunityIcons name="oil" size={18} color={C.orange} /></View>
          <View style={styles.historyDetails}>
            <Text style={styles.historyTitle}>Cambio de Aceite Sintético</Text>
            <Text style={styles.historyDate}>Precision Engine • 12 Oct 2025</Text>
          </View>
          <Text style={styles.historyPrice}>$1,200</Text>
        </View>
        
        <View style={styles.separator} />

        <View style={styles.historyItem}>
          <View style={styles.historyIcon}><MaterialCommunityIcons name="car-brake-alert" size={18} color={C.orange} /></View>
          <View style={styles.historyDetails}>
            <Text style={styles.historyTitle}>Revisión de Frenos</Text>
            <Text style={styles.historyDate}>Taller Hermanos • 05 Jul 2025</Text>
          </View>
          <Text style={styles.historyPrice}>$850</Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.historyItem}>
          <View style={styles.historyIcon}><MaterialCommunityIcons name="car-battery" size={18} color={C.orange} /></View>
          <View style={styles.historyDetails}>
            <Text style={styles.historyTitle}>Cambio de Batería (LTH)</Text>
            <Text style={styles.historyDate}>AutoZone • 10 Ene 2025</Text>
          </View>
          <Text style={styles.historyPrice}>$2,500</Text>
        </View>
      </View>
      
      <TouchableOpacity style={styles.addCarBtn}>
        <MaterialCommunityIcons name="plus" size={20} color={C.orange} style={{ marginRight: 8 }} />
        <Text style={styles.addCarText}>Añadir otro vehículo</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  content: { padding: 24, paddingTop: Platform.OS === "ios" ? 60 : 40, paddingBottom: 40 },
  title: { fontSize: 28, fontWeight: "800", color: C.text, marginBottom: 4 },
  subtitle: { fontSize: 14, color: C.muted, marginBottom: 24 },
  
  carCard: { backgroundColor: "rgba(255,107,44,0.05)", borderRadius: 20, padding: 20, borderWidth: 1, borderColor: "rgba(255,107,44,0.3)", marginBottom: 20 },
  carHeader: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  carIconBox: { width: 56, height: 56, borderRadius: 16, backgroundColor: C.orange, justifyContent: "center", alignItems: "center" },
  carInfo: { flex: 1, marginLeft: 16 },
  carName: { fontSize: 18, fontWeight: "800", color: C.text },
  carDetails: { fontSize: 13, color: C.muted, marginTop: 2 },
  carStatusRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderTopWidth: 1, borderTopColor: "rgba(255,107,44,0.1)", paddingTop: 16 },
  statusBadge: { flexDirection: "row", alignItems: "center", backgroundColor: "rgba(76, 175, 80, 0.1)", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  kmText: { color: C.text, fontWeight: "600", fontSize: 14 },

  financeRow: { flexDirection: "row", justifyContent: "space-between", gap: 12, marginBottom: 32 },
  financeBox: { flex: 1, backgroundColor: C.surface, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: C.dim },
  financeLabel: { color: C.muted, fontSize: 10, fontWeight: "800", letterSpacing: 1, marginBottom: 8 },
  financeAmount: { color: C.orange, fontSize: 24, fontWeight: "800" },
  financeCurrency: { color: C.muted, fontSize: 12, marginTop: 2 },

  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: C.text },
  linkText: { color: C.orange, fontSize: 13, fontWeight: "600" },

  historyCard: { backgroundColor: C.surface, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: C.dim, marginBottom: 24 },
  historyItem: { flexDirection: "row", alignItems: "center", paddingVertical: 8 },
  historyIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: "rgba(255,107,44,0.1)", justifyContent: "center", alignItems: "center", marginRight: 12 },
  historyDetails: { flex: 1 },
  historyTitle: { color: C.text, fontSize: 14, fontWeight: "600", marginBottom: 4 },
  historyDate: { color: C.muted, fontSize: 12 },
  historyPrice: { color: C.text, fontSize: 15, fontWeight: "800" },
  separator: { height: 1, backgroundColor: C.dim, marginVertical: 8 },

  addCarBtn: { flexDirection: "row", justifyContent: "center", alignItems: "center", padding: 16, borderRadius: 16, borderWidth: 1, borderColor: C.orange, borderStyle: "dashed" },
  addCarText: { color: C.orange, fontWeight: "700", fontSize: 15 }
});