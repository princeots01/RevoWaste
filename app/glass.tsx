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

const BG = "#0F5B1A"; // deep green header
const CARD_BG = "#F6FFF3";
const ACCENT = "#66AA00";
const TEXT_DARK = "#0E2D16";
const MUTED = "#6B756F";

export default function Glass() {
  const router = useRouter();

  const avatars = [
    require("../assets/images/avatar1.png"),
    require("../assets/images/avatar2.png"),
    require("../assets/images/avatar3.png"),
    require("../assets/images/avatar4.png"),
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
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

        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>How to Recycle Glass</Text>
            <TouchableOpacity style={styles.yellowPill}>
              <Text style={styles.yellowPillText}>Green container</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>How to recycle</Text>
            <View style={styles.bullets}>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}> • Clean : </Text> Rinse containers to remove residues.
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}> • Remove lids : </Text> Take off caps or corks.
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}> • Check : </Text> Confirm with local guidelines.
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}> • Sort : </Text> Separate by color if needed.
              </Text> 
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}> • Drop off : </Text> Use designated bins or centers.
              </Text>
              <Text style={styles.bulletItem}>
                <Text style={{ fontWeight: "bold" }}> • Reuse : </Text> Consider reusing before recycling.
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Benefit</Text>
            <Text style={styles.paragraph}>
              <Text style={{ fontWeight: "bold" }}>1. Environmental impact{"\n"} </Text>
              Recycling glass helps reduce pollution, conserve natural resources like sand and limestone, and lower energy consumption. By reusing existing glass, we minimize landfill waste and decrease greenhouse gas emissions.
            </Text>

            <Text style={styles.paragraph}>
              <Text style={{ fontWeight: "bold" }}>2. Economic Efficiency{"\n"} </Text>
              Recycling glass cuts manufacturing costs, creates employment opportunities in collection and processing, and strengthens the circular economy by transforming used glass into valuable new products.
            </Text>
          </View>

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

          <TouchableOpacity style={styles.cta} onPress={() => router.push("/glassguildline")}>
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
  yellowPill: {
    backgroundColor: "#279527",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 18,
  },
  yellowPillText: {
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
