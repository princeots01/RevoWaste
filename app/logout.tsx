import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Image,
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

export default function Logout() {
  const router = useRouter();

  const handleLogout = () => {
    // Perform logout logic here (clear tokens, etc.)
    Alert.alert("Logged Out", "You’ve been successfully logged out.");
    router.replace("/"); // move to splash or unboarding screen 
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#86C627" />
        </TouchableOpacity>
        <Text style={styles.title}>Logout</Text>
      </View>

      {/* Content */}
      <View style={styles.center}>
        <Image
          source={require("../assets/images/avatar.png")}
          style={styles.avatar}
        />
        <Text style={styles.message}>
          Are you sure you want to log out of your RevoWaste account?
        </Text>

        <View style={styles.btnRow}>
          <TouchableOpacity
            style={[styles.btn, styles.cancelBtn]}
            onPress={() => router.back()}
          >
            <Text style={[styles.btnText, { color: ACCENT }]}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.logoutBtn]}
            onPress={handleLogout}
          >
            <Text style={[styles.btnText, { color: "#fff" }]}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG, padding: 20, marginTop: 20 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#86C627",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 60,
    marginBottom: 24,
  },
  message: {
    fontSize: 16,
    color: MUTED,
    textAlign: "center",
    marginBottom: 30,
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  btnRow: {
    flexDirection: "row",
    gap: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 100,
    alignItems: "center",
  },
  cancelBtn: {
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: ACCENT,
  },
  logoutBtn: {
    backgroundColor: ACCENT,
  },
  btnText: {
    fontWeight: "800",
    fontSize: 16,
  },
});
