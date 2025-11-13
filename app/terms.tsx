// app/terms.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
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

export default function Terms() {
  const router = useRouter();

  const handleAccept = () => {
    Alert.alert("Thank you", "You have accepted RevoWaste Terms & Conditions.");
    router.back();
  };

  const handleDecline = () => {
    Alert.alert("Notice", "You declined the Terms & Conditions.");
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>

        <Text style={styles.title}>Terms & Conditions</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.h1}>RevoWaste Terms & Conditions</Text>

          <Text style={styles.p}>
            Welcome to RevoWaste. By using our mobile application and services you agree to these Terms
            & Conditions. Please read them carefully.
          </Text>

          <Text style={styles.h2}>1. Acceptance of Terms</Text>
          <Text style={styles.p}>
            By accessing or using the RevoWaste app, you agree to be bound by these Terms. If you do not agree,
            do not use the service.
          </Text>

          <Text style={styles.h2}>2. User Responsibilities</Text>
          <Text style={styles.p}>
            You agree to provide accurate information and to use the app lawfully. You are responsible for items you
            list, sell, or arrange for pickup. Follow local laws and recycling guidelines.
          </Text>

          <Text style={styles.h2}>3. Service Use & Restrictions</Text>
          <Text style={styles.p}>
            RevoWaste provides an information and marketplace platform. We do not take ownership of waste materials
            exchanged between users. Prohibited uses (e.g., hazardous materials, stolen goods) are strictly forbidden.
          </Text>

          <Text style={styles.h2}>4. Liability</Text>
          <Text style={styles.p}>
            To the fullest extent permitted by law, RevoWaste is not liable for indirect, incidental, or consequential
            damages arising from use of the service. We provide the app "as is".
          </Text>

          <Text style={styles.h2}>5. Privacy</Text>
          <Text style={styles.p}>
            Our Privacy Policy explains how we collect and use personal data. By using the app you consent to those
            practices. (See Privacy Policy for details.)
          </Text>

          <Text style={styles.h2}>6. Changes to Terms</Text>
          <Text style={styles.p}>
            We may update these Terms from time to time. When we do, we'll post the updated Terms in the app.
            Continued use after changes constitutes acceptance.
          </Text>

          <Text style={styles.h2}>7. Contact</Text>
          <Text style={styles.p}>
            Questions about these Terms? Contact support@revowaste.com or use the Contact screen inside the app.
          </Text>

          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.declineBtn} onPress={handleDecline}>
              <Text style={styles.declineText}>Decline</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.acceptBtn} onPress={handleAccept} accessibilityLabel="Accept terms">
              <Text style={styles.acceptText}>Accept</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG }, // removed marginTop; SafeAreaView handles insets
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 20,
    marginBottom: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  title: { fontSize: 20, fontWeight: "800", color: "#86C627" },

  container: {
    paddingHorizontal: 16,
    paddingBottom: 120,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    elevation: 2,
  },

  h1: {
    fontSize: 18,
    fontWeight: "800",
    color: "#222",
    marginBottom: 8,
  },
  h2: {
    fontSize: 15,
    fontWeight: "700",
    color: "#222",
    marginTop: 12,
    marginBottom: 6,
  },
  p: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 20,
  },

  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  acceptBtn: {
    backgroundColor: ACCENT,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
  },
  acceptText: {
    color: "#fff",
    fontWeight: "800",
  },
  declineBtn: {
    borderColor: "#E6E6E6",
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: "#fff",
  },
  declineText: {
    color: MUTED,
    fontWeight: "700",
  },
});
