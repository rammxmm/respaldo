import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { C, useAuth } from "./_layout";

export default function ProfileScreen() {
  const { role, refreshRole } = useAuth(); // ⚡ Usamos el rol global

  const handleLogout = async () => {
    await AsyncStorage.removeItem("userRole");
    refreshRole(); // ⚡ Avisamos que cerramos sesión
    router.replace("/login");
  };

  const isWorkshop = role === "TALLER";

  return (
    <ScrollView style={s.root} contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
      <View style={s.headerRow}>
        <Text style={s.pageTitle}>Mi Perfil</Text>
        <MaterialCommunityIcons name="cog-outline" size={24} color={C.muted} />
      </View>

      <View style={s.profileCard}>
        <View style={s.avatarBox}>
          <MaterialCommunityIcons name={isWorkshop ? "storefront" : "account"} size={48} color={C.surface} />
        </View>
        <Text style={s.nameText}>{isWorkshop ? "MecaniQ Performance" : "Carlos López"}</Text>
        <View style={s.badgeWrap}>
          <Text style={s.badgeText}>{isWorkshop ? "CUENTA DE TALLER" : "CLIENTE VERIFICADO"}</Text>
        </View>
      </View>

      {!isWorkshop && (
        <>
          <Text style={s.sectionTitle}>MIS VEHÍCULOS</Text>
          <View style={s.cardGroup}>
            <View style={s.listItem}>
              <View style={s.iconWrap}><MaterialCommunityIcons name="car-sports" size={20} color={C.orange} /></View>
              <View style={s.listTextWrap}>
                <Text style={s.listTitle}>Toyota Corolla</Text>
                <Text style={s.listSub}>2018 • Placa: ABC-1234</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={20} color={C.dim} />
            </View>
            <TouchableOpacity style={[s.listItem, { borderBottomWidth: 0, justifyContent: 'center' }]}>
              <Text style={{ color: C.orange, fontWeight: '700', fontSize: 13 }}>+ Añadir Vehículo</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      <Text style={s.sectionTitle}>{isWorkshop ? "CONFIGURACIÓN DEL NEGOCIO" : "AJUSTES DE CUENTA"}</Text>
      <View style={s.cardGroup}>
        <TouchableOpacity style={s.listItem}>
          <View style={s.iconWrap}><MaterialCommunityIcons name={isWorkshop ? "store-edit" : "card-account-details-outline"} size={20} color={C.muted} /></View>
          <View style={s.listTextWrap}>
            <Text style={s.listTitle}>{isWorkshop ? "Datos del Taller" : "Información Personal"}</Text>
            <Text style={s.listSub}>{isWorkshop ? "Dirección, especialidades y horarios" : "Nombre, correo y teléfono"}</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={20} color={C.dim} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
        <MaterialCommunityIcons name="logout" size={20} color={C.badge.CRITICA} style={{ marginRight: 8 }} />
        <Text style={s.logoutBtnText}>CERRAR SESIÓN</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  scroll: { paddingTop: Platform.OS === "ios" ? 60 : 40, paddingHorizontal: 24, paddingBottom: 60 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
  pageTitle: { fontSize: 28, fontWeight: "900", color: C.text, letterSpacing: -1 },
  profileCard: { alignItems: 'center', marginBottom: 32 },
  avatarBox: { width: 80, height: 80, borderRadius: 40, backgroundColor: C.orange, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  nameText: { fontSize: 20, fontWeight: "800", color: C.text, marginBottom: 8 },
  badgeWrap: { backgroundColor: C.surface, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: C.dim },
  badgeText: { color: C.muted, fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  sectionTitle: { color: C.muted, fontSize: 11, fontWeight: "800", letterSpacing: 1.5, marginBottom: 12, marginLeft: 4 },
  cardGroup: { backgroundColor: C.surface, borderRadius: 20, borderWidth: 1, borderColor: C.dim, marginBottom: 24, overflow: 'hidden' },
  listItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: C.dim },
  iconWrap: { width: 36, height: 36, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.03)", justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  listTextWrap: { flex: 1 },
  listTitle: { color: C.text, fontSize: 15, fontWeight: "600", marginBottom: 2 },
  listSub: { color: C.muted, fontSize: 12 },
  logoutBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: "rgba(244, 67, 54, 0.3)", backgroundColor: "rgba(244, 67, 54, 0.05)", marginTop: 8 },
  logoutBtnText: { color: C.badge.CRITICA, fontWeight: "700", fontSize: 14, letterSpacing: 0.5 }
});