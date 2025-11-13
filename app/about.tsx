// about.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Image,
  Linking,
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

const About: React.FC = () => {
  const router = useRouter();

  const handleContact = () => {
    Linking.openURL("mailto:support@revowaste.com").catch(() =>
      Alert.alert("Unable to open email")
    );
  };

  const handleWebsite = () => {
    Linking.openURL("https://www.revowaste.com").catch(() =>
      Alert.alert("Unable to open website")
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={22} color={ACCENT} />
        </TouchableOpacity>
        <Text style={styles.title}>About RevoWaste</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Logo + tagline */}
        <View style={styles.logoWrap}>
          <Image
            source={require("../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.tagline}>
            Turning waste into value — for people & planet.
          </Text>
        </View>

        {/* Main Content Card */}
        <View style={styles.card}>
          <Text style={styles.h2}>Mission</Text>
          <Text style={styles.p}>
            Empower communities to recycle smarter, earn from waste, and reduce
            environmental impact through technology and local partnerships.
          </Text>

          <Text style={styles.h2}>Vision</Text>
          <Text style={styles.p}>
            A cleaner planet where waste is treated as a resource and everyone
            benefits — economically and environmentally.
          </Text>

          <Text style={styles.h2}>What We Do</Text>
          <View style={styles.bullets}>
            <Text style={styles.bullet}>
              • Connect users to nearby recycling points and collectors.
            </Text>
            <Text style={styles.bullet}>
              • Enable selling and buying of scrap materials.
            </Text>
            <Text style={styles.bullet}>
              • Provide guides and scanning tools to identify waste types.
            </Text>
            <Text style={styles.bullet}>
              • Reward responsible disposal with points and incentives.
            </Text>
          </View>

          <Text style={[styles.h2, { marginTop: 12 }]}>Team</Text>
          <Text style={styles.p}>
            RevoWaste is built by a small team of sustainability enthusiasts,
            engineers, and community organizers. Interested in joining? Get in
            touch!
          </Text>

          {/* Contact Options */}
          <View style={styles.contactRow}>
            <TouchableOpacity style={styles.contactItem} onPress={handleContact}>
              <Ionicons
                name="mail"
                size={18}
                color={ACCENT}
                style={{ marginRight: 8 }}
              />
              <View>
                <Text style={styles.contactLabel}>Email</Text>
                <Text style={styles.contactValue}>support@revowaste.com</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactItem} onPress={handleWebsite}>
              <Ionicons
                name="globe"
                size={18}
                color={ACCENT}
                style={{ marginRight: 8 }}
              />
              <View>
                <Text style={styles.contactLabel}>Website</Text>
                <Text style={styles.contactValue}>revowaste.com</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* CTA Button */}
          <TouchableOpacity
            style={styles.cta}
            onPress={() => router.push("/contact")}
            accessibilityLabel="Contact us"
          >
            <Text style={styles.ctaText}>Contact Us</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default About;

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
  title: { fontSize: 20, fontWeight: "800", color: ACCENT },

  container: {
    paddingHorizontal: 16,
    paddingBottom: 120,
  },

  logoWrap: {
    alignItems: "center",
    marginBottom: 12,
    marginTop: 8,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 8,
  },
  tagline: {
    color: MUTED,
    textAlign: "center",
    paddingHorizontal: 12,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  h2: {
    fontSize: 15,
    fontWeight: "700",
    color: "#222",
    marginTop: 8,
    marginBottom: 6,
  },
  p: {
    color: MUTED,
    fontSize: 14,
    lineHeight: 20,
  },

  bullets: {
    paddingLeft: 6,
  },
  bullet: {
    color: MUTED,
    fontSize: 14,
    marginBottom: 6,
  },

  contactRow: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F2F2F2",
    paddingTop: 12,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  contactLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#222",
  },
  contactValue: {
    color: MUTED,
    marginTop: 2,
  },

  cta: {
    marginTop: 14,
    backgroundColor: ACCENT,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: "center",
  },
  ctaText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
});
