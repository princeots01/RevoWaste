import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

const BG_GREEN = "#CFF7C7";
const BG_RED = "#F7C7C9";
const CARD_BG = "#FFFFFF";
const ACCENT = "#66AA00";
const DANGER = "#E56A6A";
const MUTED = "#6B756F";
const TEXT_DARK = "#0E2D16";

const dos = [
  "Recycle clean and dry paper (e.g., newspapers, magazines, and office paper).",
  "Flatten cardboard boxes to save space.",
  "Remove staples, paper clips, and other non-paper materials.",
  "Follow local rules for separating paper by type (e.g., cardboard vs. mixed paper).",
  "Reuse paper whenever possible before recycling.",
  "Store paper in a dry place to prevent contamination",
  "Check if your local facility accepts shredded paper (bag it if required).",
];

const donts = [
  "Don’t recycle wet or soiled paper (e.g., greasy pizza boxes).",
  "Don’t mix coated or laminated paper with recyclables.",
  "Don’t recycle receipts, as they often contain non-recyclable thermal paper.",
  "Don’t include tissues, napkins, or paper towels.",
  "Don’t add food packaging with plastic liners (e.g., juice cartons) unless specified.",
  "Don’t mix paper with plastic or metal waste.",
  "Don’t forget to remove excess tape from cardboard",
];

export default function Guidelinespaper() {
  const router = useRouter();
  const [showDos, setShowDos] = useState(true);

  const opacityDos = useRef(new Animated.Value(1)).current;
  const opacityDont = useRef(new Animated.Value(0)).current;

  const imgDo = require("../assets/images/paper_illus_Dos.png");
  const imgDont = require("../assets/images/paper_illus_Donts.png");

  const toggle = (toDos: boolean) => {
    if (toDos === showDos) return;
    setShowDos(toDos);

    Animated.parallel([
      Animated.timing(opacityDos, {
        toValue: toDos ? 1 : 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacityDont, {
        toValue: toDos ? 0 : 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleMap = () => {
    router.push("/map");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.headerArea, { backgroundColor: showDos ? BG_GREEN : BG_RED }]}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} accessibilityLabel="Back">
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>

          <View style={styles.illustrationWrap}>
            <Animated.Image source={imgDo} style={[styles.illustration, { opacity: opacityDos }]} resizeMode="contain" />
            <Animated.Image
              source={imgDont}
              style={[styles.illustration, styles.absoluteOverlay, { opacity: opacityDont }]}
              resizeMode="contain"
            />
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.titleRow}>
            <Text style={styles.titleText}>Paper</Text>

            <View style={styles.toggleWrap}>
              <TouchableOpacity
                style={[styles.toggleBtn, showDos && styles.toggleActive]}
                onPress={() => toggle(true)}
                accessibilityLabel="Show Dos"
              >
                <Text style={[styles.toggleText, showDos && styles.toggleTextActive]}>Do's</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.toggleBtn, !showDos && styles.toggleActive]}
                onPress={() => toggle(false)}
                accessibilityLabel="Show Don'ts"
              >
                <Text style={[styles.toggleText, !showDos && styles.toggleTextActive]}>Don'ts</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.listArea}>
            {(showDos ? dos : donts).map((item, idx) => (
              <View key={idx} style={styles.listItem}>
                <View style={[styles.iconBox, showDos ? styles.iconBoxGreen : styles.iconBoxRed]}>
                  <Ionicons name={showDos ? "checkmark" : "close"} size={18} color="#fff" />
                </View>

                <Text style={styles.itemText}>{item}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.cta} onPress={handleMap} accessibilityLabel="Show point in map">
            <Text style={styles.ctaText}>Show point in map</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: CARD_BG,
  },

  scroll: {
    paddingBottom: 40,
  },

  headerArea: {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    alignItems: "center",
    paddingTop: 18,
    paddingBottom: 8,
    marginTop: 20,
  },

  backBtn: {
    position: "absolute",
    left: 14,
    top: 18,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.18)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },

  illustrationWrap: {
    width: width,
    alignItems: "center",
    justifyContent: "center",
  },

  illustration: {
    width: width * 0.64,
    height: height * 0.28,
    marginTop: 12,
  },

  absoluteOverlay: {
    position: "absolute",
    left: (width - width * 0.64) / 2,
    top: 12,
  },

  card: {
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: CARD_BG,
    borderRadius: 20,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  titleText: {
    fontSize: 20,
    fontWeight: "800",
    color: TEXT_DARK,
  },

  toggleWrap: {
    flexDirection: "row",
    backgroundColor: "#F2F2F2",
    borderRadius: 999,
    padding: 4,
  },

  toggleBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
  },

  toggleActive: {
    backgroundColor: "#fff",
    elevation: 2,
  },

  toggleText: {
    color: MUTED,
    fontWeight: "700",
  },

  toggleTextActive: {
    color: TEXT_DARK,
  },

  listArea: {
    marginTop: 6,
  },

  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },

  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    marginTop: 2,
  },

  iconBoxGreen: {
    backgroundColor: "#9DD549",
  },

  iconBoxRed: {
    backgroundColor: DANGER,
  },

  itemText: {
    flex: 1,
    color: MUTED,
    fontSize: 14,
    lineHeight: 20,
  },

  cta: {
    marginTop: 6,
    backgroundColor: "#9DD549",
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center",
  },

  ctaText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
});


