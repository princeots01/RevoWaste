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

const BG = "#0F5B1A"; // deep green header background like screenshot
const CARD_BG = "#F6FFF3";
const ACCENT = "#66AA00";
const TEXT_DARK = "#0E2D16";
const MUTED = "#6B756F";

export default function Ewaste(): JSX.Element {
  const router = useRouter();

  const avatars = [
    require("../assets/images/avatar1.png"),
    require("../assets/images/avatar2.png"),
    require("../assets/images/avatar3.png"),
    require("../assets/images/avatar4.png"),
  ];

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Top Illustration Area */}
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

        {/* Content Card */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>How to Recycle E-Waste</Text>
            <TouchableOpacity style={styles.redPill}>
              <Text style={styles.redPillText}>Red container</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>How to recycle</Text>
            <View style={styles.bullets}>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}>• Sort </Text>by type (paperboard or liquid
                cartons).
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}>• Clean </Text>out food or liquid residue.
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}>• Flatten </Text>cartons to save space.
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}>• Place </Text>in designated recycling bins.
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}>• Check </Text>local guidelines for specific
                carton types.
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Benefits</Text>

            <Text style={styles.paragraph}>
              <Text style={{ fontWeight: "bold" }}>1. Environmental Impact{"\n"}</Text>
              Recycling e-waste prevents harmful chemicals and heavy metals from polluting the
              environment. It reduces landfill waste, conserves natural resources, and minimizes the
              carbon footprint by reusing valuable components like copper, gold, and aluminum.
            </Text>

            <Text style={styles.paragraph}>
              <Text style={{ fontWeight: "bold" }}>2. Economic Efficiency{"\n"}</Text>
              E-waste recycling recovers valuable materials that can be reused in manufacturing,
              lowering production costs. It creates jobs in collection and refurbishment industries
              and supports a sustainable circular economy.
            </Text>
          </View>

          {/* Avatars Row */}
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
          <TouchableOpacity style={styles.cta} onPress={() => router.push("/ewasteguildlines")}>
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
    alignItems: "center",
    paddingTop: 12,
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
  redPill: {
    backgroundColor: "#B11528",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 18,
  },
  redPillText: {
    color: "#FFFFFF",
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
