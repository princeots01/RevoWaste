// app/Home.tsx
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const CARD = "#FFFFFF";
const MUTED = "#6B756F";
const LIGHT_YELLOW = "#FFF8E6";
const LIGHT_PINK = "#FFF0F6";
const LIGHT_BLUE = "#EAF6FF";
const LIGHT_GREEN = "#E9FFEE";

export default function Home() {
  const router = useRouter();

  const stats = {
    earned: "$30.00",
    pickups: 5,
    fuelSaved: "20 L",
    co2: "10 kg",
    trees: 5,
    waste: "5 kg",
  };

  const categories = [
    { id: 1, label: "Plastic", icon: <MaterialCommunityIcons name="bottle-soda" size={22} color={ACCENT} /> },
    { id: 2, label: "Paper", icon: <FontAwesome5 name="book" size={20} color={ACCENT} /> },
    { id: 3, label: "Glass", icon: <MaterialCommunityIcons name="glass-fragile" size={22} color={ACCENT} /> },
    { id: 4, label: "Metal", icon: <FontAwesome5 name="recycle" size={20} color={ACCENT} /> },
    { id: 5, label: "E-waste", icon: <Ionicons name="hardware-chip-outline" size={22} color={ACCENT} /> },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <View style={styles.logoWrap}>
              <Image source={require("../assets/images/logo.png")} style={styles.logo} resizeMode="contain" />
            </View>
            <Text style={styles.appName}>RevoWaste</Text>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => router.push("/notifications")}
              accessibilityLabel="Notifications"
            >
              <Ionicons name="notifications-outline" size={20} color={ACCENT} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => router.push("/home")}
              accessibilityLabel="Messages"
            >
              <Ionicons name="chatbubble-ellipses-outline" size={20} color={ACCENT} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Greeting */}
        <View style={styles.greetingRow}>
          <Text style={styles.greetingHi}>Hi, Visigah</Text>
          <Text style={styles.greetingSub}>
            Let's contribute to our earth. Waste is valuable earn while recycling!
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchWrap}>
          <Ionicons name="search" size={20} color={MUTED} style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Port Harcourt, Nigeria"
            placeholderTextColor={MUTED}
            style={styles.searchInput}
          />
        </View>

        {/* Recycling Guide */}
        <Text style={styles.sectionTitle}>Recycling Guide</Text>

        {/* Category Chips */}
        <ScrollView horizontal contentContainerStyle={styles.chipsRow} showsHorizontalScrollIndicator={false}>
          {categories.map((c) => (
            <TouchableOpacity
              key={c.id}
              style={styles.chip}
              onPress={() => {
                switch (c.label.toLowerCase()) {
                  case "plastic":
                    router.push("/plastic");
                    break;
                  case "paper":
                    router.push("/paper");
                    break;
                  case "glass":
                    router.push("/glass");
                    break;
                  case "metal":
                    router.push("/metal");
                    break;
                  case "e-waste":
                    router.push("/ewaste");
                    break;
                  default:
                    router.push("/home");
                }
              }}
              accessibilityLabel={`Open ${c.label} category`}
            >
              <View style={styles.chipIcon}>{c.icon}</View>
              <Text style={styles.chipLabel}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Stats cards */}
        <View style={styles.grid}>
          <View style={styles.gridRow}>
            <TouchableOpacity style={[styles.statCard, { backgroundColor: LIGHT_PINK }]} onPress={() => router.push("/home")}>
              <Text style={styles.smallLabel}>Earned So far</Text>
              <Text style={styles.bigValue}>{stats.earned}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.statCard, { backgroundColor: CARD }]} onPress={() => router.push("/home")}>
              <Text style={styles.smallLabel}>Pickups</Text>
              <Text style={styles.bigValue}>{stats.pickups}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.gridRow}>
            <TouchableOpacity style={[styles.statCard, { backgroundColor: LIGHT_YELLOW }]} onPress={() => router.push("/home")}>
              <Text style={styles.smallLabel}>Fuel Saved</Text>
              <Text style={styles.bigValue}>{stats.fuelSaved}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.statCard, { backgroundColor: LIGHT_BLUE }]} onPress={() => router.push("/home")}>
              <Text style={styles.smallLabel}>CO₂ Averted</Text>
              <Text style={styles.bigValue}>{stats.co2}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.gridRow}>
            <TouchableOpacity style={[styles.statCard, { backgroundColor: LIGHT_GREEN }]} onPress={() => router.push("/home")}>
              <Text style={styles.smallLabel}>Trees Saved</Text>
              <Text style={styles.bigValue}>{stats.trees}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.statCard, { backgroundColor: CARD }]} onPress={() => router.push("/home")}>
              <Text style={styles.smallLabel}>Waste</Text>
              <Text style={styles.bigValue}>{stats.waste}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Floating action + Bottom Nav */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomIcons}>
          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/home")}>
            <Ionicons name="home-outline" size={24} color={ACCENT} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/map")}>
            <FontAwesome5 name="map-marked-alt" size={20} color="#7A7A7A" />
          </TouchableOpacity>
        </View>

        {/* Center Scan Action */}
        <TouchableOpacity style={styles.centerAction} onPress={() => router.push("/scan")}>
          <Ionicons name="scan-outline" size={30} color="#fff" />
        </TouchableOpacity>

        <View style={styles.bottomIcons}>
          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/sellScreen")}>
            <FontAwesome5 name="shopping-bag" size={20} color="#7A7A7A" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/profile")}>
            <Ionicons name="person-outline" size={24} color="#7A7A7A" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
  },
  scroll: {
    paddingBottom: 120,
    paddingTop: 14,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    marginBottom: 12,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoWrap: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: CARD,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    marginTop: 30,
  },
  logo: {
    width: 36,
    height: 36,
  },
  appName: {
    fontWeight: "800",
    fontSize: 16,
    color: ACCENT,
  },
  headerRight: {
    flexDirection: "row",
    gap: 8,
  },
  iconBtn: {
    backgroundColor: CARD,
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 6,
  },
  greetingRow: {
    paddingHorizontal: 18,
    marginBottom: 10,
  },
  greetingHi: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },
  greetingSub: {
    color: MUTED,
    marginTop: 2,
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD,
    marginHorizontal: 18,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#222",
  },
  sectionTitle: {
    paddingHorizontal: 18,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 10,
    color: "#2D5A2D",
  },
  chipsRow: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 10,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    marginHorizontal: 8,
    elevation: 1,
  },
  chipIcon: {
    marginRight: 8,
    width: 26,
    height: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  chipLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2D5A2D",
  },
  grid: {
    paddingHorizontal: 18,
    marginTop: 16,
  },
  gridRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    minHeight: 100,
    borderRadius: 12,
    padding: 12,
    justifyContent: "space-between",
    marginHorizontal: 6,
  },
  smallLabel: {
    fontSize: 13,
    color: MUTED,
    fontWeight: "600",
  },
  bigValue: {
    marginTop: 6,
    fontSize: 18,
    fontWeight: "800",
    color: "#222",
  },
  bottomBar: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 16,
    height: 76,
    borderRadius: 36,
    backgroundColor: CARD,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    justifyContent: "space-between",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.05,
  },
  bottomIcons: {
    flexDirection: "row",
    width: "30%",
    justifyContent: "space-around",
    alignItems: "center",
  },
  navBtn: {
    alignItems: "center",
    justifyContent: "center",
  },
  centerAction: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: ACCENT,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -28,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.12,
  },
});
