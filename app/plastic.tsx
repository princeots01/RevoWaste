// app/Plastic.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

const BG = "#0F5B1A";
const CARD_BG = "#F6FFF3";
const ACCENT = "#66AA00";
const TEXT_DARK = "#0E2D16";
const MUTED = "#6B756F";

export default function Plastic() {
  const router = useRouter();

  const avatars = [
    require("../assets/images/avatar1.png"),
    require("../assets/images/avatar2.png"),
    require("../assets/images/avatar3.png"),
    require("../assets/images/avatar4.png"),
  ];

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Top illustration area */}
        <View style={styles.topArea}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>

          <Image
            source={require("../assets/images/plastic_illus.png")}
            style={styles.illus}
            resizeMode="contain"
          />
        </View>

        {/* Content card */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>How to Recycle Plastic</Text>
            <TouchableOpacity style={styles.yellowPill}>
              <Text style={styles.yellowPillText}>Yellow container</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>How to recycle</Text>
            <View style={styles.bullets}>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}> • Check : </Text> Find the recycling symbol (♻️) on the plastic.
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}> • Clean : </Text> Rinse out food or liquids.
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}> • Sort : </Text> Drop by type if needed.
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}> • Dispose : </Text> Use recycling bins or centers.
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Benefit</Text>
            <Text style={styles.paragraph}>
              <Text style={{ fontWeight: "bold" }}> 1. Environmental impact{"\n"} </Text>
              Recycling plastic reduces pollution, conserves resources, and lowers greenhouse gas emissions by turning waste into reusable material.
            </Text>

            <Text style={styles.paragraph}>
              <Text style={{ fontWeight: "bold" }}> 2. Economic Efficiency{"\n"} </Text>
              It creates jobs, supports recycling industries and helps communities by turning waste into valuable materials.
            </Text>
          </View>

          {/* Avatars */}
          <View style={styles.avatarsRow}>
            {avatars.map((src, idx) => (
              <Image
                key={idx}
                source={src}
                style={styles.avatarImage}
                resizeMode="cover"
                accessible
                accessibilityLabel={`Avatar ${idx + 1}`}
              />
            ))}

            <View style={styles.moreBadge}>
              <Text style={styles.moreText}>+12</Text>
            </View>
          </View>

          {/* CTA */}
          <TouchableOpacity style={styles.cta} onPress={() => router.push("/guidelinesplastic")}>
            <Text style={styles.ctaText}>View Guidelines</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const PADDING = 18;
const CARD_RADIUS = 22;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: CARD_BG,
  },
  scroll: {
    paddingBottom: 40,
  },
  topArea: {
    backgroundColor: BG,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingBottom: 12,
    paddingTop: 12,
    alignItems: "center",
    marginTop: 30,
  },
  backBtn: {
    position: "absolute",
    left: 16,
    top: 14,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  illus: {
    width: width * 0.7,
    height: height * 0.28,
    marginTop: 18,
    marginBottom: 6,
  },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: PADDING,
    marginTop: 5,
    borderRadius: CARD_RADIUS,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: TEXT_DARK,
  },
  yellowPill: {
    backgroundColor: "#FFD966",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 18,
  },
  yellowPillText: {
    color: "#2B2B2B",
    fontWeight: "700",
    fontSize: 12,
  },
  section: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: TEXT_DARK,
    marginBottom: 8,
  },
  bullets: {
    paddingLeft: 6,
  },
  bulletItem: {
    color: MUTED,
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  paragraph: {
    color: MUTED,
    fontSize: 14,
    marginBottom: 10,
    lineHeight: 20,
  },
  avatarsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    marginBottom: 18,
  },
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 10,
    marginRight: 8,
    backgroundColor: "#eee",
  },
  moreBadge: {
    marginLeft: 6,
    backgroundColor: "#F0F6FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  moreText: {
    color: MUTED,
    fontSize: 14,
  },
  cta: {
    backgroundColor: ACCENT,
    paddingVertical: 14,
    borderRadius: 100,
    alignItems: "center",
    marginTop: 4,
  },
  ctaText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
});
