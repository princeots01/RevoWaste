// account.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const MUTED = "#6B756F";

const Account: React.FC = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header with back arrow and title */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Account</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Image
            source={require("../assets/images/avatar.png")}
            style={styles.avatar}
            resizeMode="cover"
          />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.name}>Visigah</Text>
            <Text style={styles.meta}>Gender - Female • Age - 28 years</Text>
          </View>
        </View>

        {/* Options List */}
        <View style={styles.optionsCard}>
          <TouchableOpacity
            style={styles.optRow}
            onPress={() => router.push("/edit")}
          >
            <View style={styles.optLeft}>
              <Ionicons name="person" size={18} color={ACCENT} />
            </View>
            <Text style={styles.optText}>General info</Text>
            <Ionicons name="chevron-forward" size={18} color={MUTED} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optRow}
            onPress={() => router.push("/edit")}
          >
            <View style={styles.optLeft}>
              <Ionicons name="lock-closed" size={18} color={ACCENT} />
            </View>
            <Text style={styles.optText}>Password</Text>
            <Ionicons name="chevron-forward" size={18} color={MUTED} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optRow}
            onPress={() => router.push("/contact")}
          >
            <View style={styles.optLeft}>
              <Ionicons name="call" size={18} color={ACCENT} />
            </View>
            <Text style={styles.optText}>Contact info</Text>
            <Ionicons name="chevron-forward" size={18} color={MUTED} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Account;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 10,
    marginBottom: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  title: { fontSize: 22, fontWeight: "800", color: "#222" },
  container: { padding: 18, paddingBottom: 120 },
  profileCard: {
    flexDirection: "row",
    backgroundColor: "#E9FFEE",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    marginBottom: 14,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: "#fff",
  },
  name: { fontWeight: "800", fontSize: 16, color: "#0E2D16" },
  meta: { color: MUTED, marginTop: 4 },
  optionsCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 6,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  optRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F2",
  },
  optLeft: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#F3FFF3",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  optText: { flex: 1, fontSize: 15, fontWeight: "600", color: "#222" },
});
