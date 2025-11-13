// app/profile.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const CARD = "#fff";
const MUTED = "#6B756F";

const items = [
  { key: "account", label: "Account", route: "account", icon: "person-outline" },
  { key: "recurring", label: "Recurring Details", route: "recurring", icon: "card-outline" },
  { key: "contact", label: "Contact Us", route: "/contact", icon: "mail-outline" },
  { key: "terms", label: "Terms & Conditions", route: "/terms", icon: "document-text-outline" },
  { key: "privacy", label: "Privacy Policy", route: "/privacy", icon: "shield-checkmark-outline" },
  { key: "about", label: "About", route: "/about", icon: "information-circle-outline" },
  { key: "location", label: "Location", route: "/location", icon: "location-outline" },
  { key: "logout", label: "Logout", route: "/logout", icon: "log-out-outline" },
];

export default function Profile() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      {/* Header with back arrow and title */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>User Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.listCard}>
          {items.map((it) => (
            <TouchableOpacity
              key={it.key}
              style={styles.row}
              onPress={() => router.push(it.route)}
              accessibilityLabel={it.label}
            >
              <View style={styles.rowLeft}>
                <Ionicons name={it.icon} size={20} color={ACCENT} />
              </View>
              <Text style={styles.rowText}>{it.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={MUTED} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={() => router.replace("/home")}>
          <Ionicons name="home-outline" size={22} color={ACCENT} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.replace("/map")}>
          <Ionicons name="map-outline" size={22} color="#7A7A7A" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.replace("/scan")} style={styles.centerBtn}>
          <Ionicons name="scan-outline" size={26} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.replace("/sellScreen")}>
          <Ionicons name="cash-outline" size={22} color="#7A7A7A" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.replace("/profile")}>
          <Ionicons name="person-outline" size={22} color="#7A7A7A" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  title: { fontSize: 22, fontWeight: "800", color: ACCENT },

  container: { padding: 18, paddingBottom: 120 },
  listCard: {
    backgroundColor: CARD,
    borderRadius: 12,
    paddingVertical: 6,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.04,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F2",
  },
  rowLeft: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#F3FFF3",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  rowText: { flex: 1, fontSize: 15, color: "#222", fontWeight: "600" },

  bottomBar: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 16,
    height: 72,
    borderRadius: 36,
    backgroundColor: CARD,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    elevation: 6,
    paddingHorizontal: 8,
  },
  centerBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: ACCENT,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -28,
  },
});
