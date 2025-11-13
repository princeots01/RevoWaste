// app/Privacy.tsx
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

export default function Privacy() {
  const router = useRouter();

  const handleAcknowledge = () => {
    Alert.alert("Privacy Policy", "You have acknowledged the Privacy Policy.");
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      {/* Header with back arrow */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color={ACCENT} />
        </TouchableOpacity>

        <Text style={styles.title}>Privacy Policy</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.h1}>RevoWaste Privacy Policy</Text>

          <Text style={styles.p}>
            At RevoWaste, your privacy is important to us. This Privacy Policy
            explains how we collect, use, and protect your personal information
            when you use our mobile application and services.
          </Text>

          <Text style={styles.h2}>1. Information We Collect</Text>
          <Text style={styles.p}>
            We may collect information such as your name, email address, phone
            number, and location data to improve service delivery. We may also
            collect non-personal information, including app usage statistics and
            device type.
          </Text>

          <Text style={styles.h2}>2. How We Use Your Information</Text>
          <Text style={styles.p}>
            We use the information we collect to:
            {"\n"}• Provide and improve our recycling and waste management services.
            {"\n"}• Communicate with you about your account and transactions.
            {"\n"}• Personalize your app experience.
            {"\n"}• Comply with legal and regulatory obligations.
          </Text>

          <Text style={styles.h2}>3. Data Protection</Text>
          <Text style={styles.p}>
            We use secure methods to protect your data against unauthorized
            access, alteration, disclosure, or destruction. However, no digital
            system is completely secure, and you use our service at your own
            risk.
          </Text>

          <Text style={styles.h2}>4. Sharing Your Information</Text>
          <Text style={styles.p}>
            We do not sell or rent your personal data. We may share limited
            information with trusted service providers that help us operate our
            platform, or when required by law.
          </Text>

          <Text style={styles.h2}>5. Your Rights</Text>
          <Text style={styles.p}>
            You may request access to, correction of, or deletion of your
            personal data. You can also opt out of non-essential communications
            at any time.
          </Text>

          <Text style={styles.h2}>6. Changes to This Policy</Text>
          <Text style={styles.p}>
            RevoWaste may update this Privacy Policy occasionally. The revised
            version will be posted in the app with an updated date. Continued
            use of the app indicates acceptance of the updated policy.
          </Text>

          <Text style={styles.h2}>7. Contact Us</Text>
          <Text style={styles.p}>
            If you have any questions or concerns about this policy, please
            contact us at{" "}
            <Text style={{ color: ACCENT }}>
              privacy@revowaste.com
            </Text>
            .
          </Text>

          <TouchableOpacity
            style={styles.acceptBtn}
            onPress={handleAcknowledge}
            accessibilityLabel="Acknowledge privacy policy"
          >
            <Text style={styles.acceptText}>Acknowledge</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
  },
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
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: ACCENT,
  },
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
  acceptBtn: {
    marginTop: 24,
    backgroundColor: ACCENT,
    paddingVertical: 14,
    borderRadius: 100,
    alignItems: "center",
  },
  acceptText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
});
