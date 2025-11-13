// app/sellScreen.tsx
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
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

const categories = [
  { id: "all", label: "All", icon: <MaterialCommunityIcons name="dots-square" size={18} color={ACCENT} /> },
  { id: "plastic", label: "Plastic", icon: <MaterialCommunityIcons name="bottle-soda" size={18} color={ACCENT} /> },
  { id: "paper", label: "Paper", icon: <FontAwesome5 name="book" size={16} color={ACCENT} /> },
  { id: "glass", label: "Glass", icon: <MaterialCommunityIcons name="glass-fragile" size={18} color={ACCENT} /> },
  { id: "metal", label: "Metal", icon: <FontAwesome5 name="recycle" size={16} color={ACCENT} /> },
  { id: "ewaste", label: "E-waste", icon: <Ionicons name="hardware-chip-outline" size={18} color={ACCENT} /> },
];

// sample list of items — in a real app this comes from API
const ALL_ITEMS = [
  { id: "steel", category: "metal", name: "Steel (25 kg)", weight: "25 kg", icon: require("../assets/images/metal_steel.png") },
  { id: "copper", category: "metal", name: "Copper (5 kg)", weight: "5 kg", icon: require("../assets/images/metal_copper.png") },
  { id: "iron", category: "metal", name: "Iron (12 kg)", weight: "12 kg", icon: require("../assets/images/metal_iron.png") },
  { id: "tin", category: "metal", name: "Tin (2 kg)", weight: "2 kg", icon: require("../assets/images/metal_tin.png") },
  { id: "oil_tin", category: "metal", name: "Oil Tin (3 kg)", weight: "3 kg", icon: require("../assets/images/metal_oiltin.png") },
  { id: "pet_bottle", category: "plastic", name: "PET Bottle (1 kg)", weight: "1 kg", icon: require("../assets/images/plastic_bottle.png") },
  { id: "plastic_wrap", category: "plastic", name: "Plastic Wrap (0.5 kg)", weight: "0.5 kg", icon: require("../assets/images/plastic_wrap.png") },
  { id: "newspaper", category: "paper", name: "Newspaper (10 kg)", weight: "10 kg", icon: require("../assets/images/paper_newspaper.png") },
  { id: "cardboard", category: "paper", name: "Cardboard (8 kg)", weight: "8 kg", icon: require("../assets/images/paper_cardboard.png") },
  { id: "glass_bottle", category: "glass", name: "Glass Bottle (6 kg)", weight: "6 kg", icon: require("../assets/images/glass_bottle.png") },
  { id: "broken_glass", category: "glass", name: "Broken Glass (4 kg)", weight: "4 kg", icon: require("../assets/images/glass_broken.png") },
  { id: "phone", category: "ewaste", name: "Mobile Phone (0.2 kg)", weight: "0.2 kg", icon: require("../assets/images/ewaste_phone.png") },
  { id: "battery", category: "ewaste", name: "Battery (0.1 kg)", weight: "0.1 kg", icon: require("../assets/images/ewaste_battery.png") },
];

export default function SellScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return ALL_ITEMS.filter((it) => {
      const catMatch = selectedCategory === "all" ? true : it.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const textMatch = q.length === 0 ? true : it.name.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  const handleOpenItem = (item: typeof ALL_ITEMS[number]) => {
    router.push(`/sellScreen`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Sell your Waste</Text>
        <TouchableOpacity onPress={() => router.push("/sellScreen")} accessibilityLabel="Open cart">
          <Ionicons name="cart" size={22} color={ACCENT} />
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        <View style={styles.searchRow}>
          <Ionicons name="search" size={18} color={MUTED} style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Search scrap type"
            placeholderTextColor={MUTED}
            value={query}
            onChangeText={setQuery}
            style={styles.searchInput}
          />
        </View>

        {/* HORIZONTAL SCROLLING CHIPS */}
        <View style={styles.chipsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsContent}
          >
            {categories.map((c) => {
              const active = c.id === selectedCategory;
              return (
                <TouchableOpacity
                  key={c.id}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => setSelectedCategory(c.id)}
                  accessibilityLabel={`Filter ${c.label}`}
                >
                  <View style={styles.chipIcon}>{c.icon}</View>
                  <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>{c.label}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.itemCard} onPress={() => handleOpenItem(item)}>
              <View style={styles.itemLeft}>
                {item.icon ? (
                  <Image source={item.icon} style={styles.itemIcon} resizeMode="contain" />
                ) : (
                  <View style={styles.itemIconPlaceholder} />
                )}
              </View>

              <View style={styles.itemBody}>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text style={styles.itemSubtitle}>{item.weight}</Text>
              </View>

              <TouchableOpacity style={styles.itemAction} onPress={() => handleOpenItem(item)}>
                <Ionicons name="cart-outline" size={20} color={ACCENT} />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No items found</Text>
            </View>
          }
        />
      </View>

      {/* Bottom floating scan action & full bottom nav */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomLeft}>
          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/home")} accessibilityLabel="Home">
            <Ionicons name="home-outline" size={22} color={ACCENT} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/map")} accessibilityLabel="Map">
            <FontAwesome5 name="map-marked-alt" size={18} color="#7A7A7A" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.scanBtn}
          onPress={() => router.push("/scan")}
          accessibilityLabel="Scan waste"
        >
          <Ionicons name="scan-outline" size={28} color="#fff" />
        </TouchableOpacity>

        <View style={styles.bottomRight}>
          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/sellScreen")} accessibilityLabel="Sell">
            <Ionicons name="cash-outline" size={22} color="#7A7A7A" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/profile")} accessibilityLabel="Profile">
            <Ionicons name="person-outline" size={22} color="#7A7A7A" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// ...rest of the styles remain the same


const GAP = 12;
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
  },
  header: {
    flexDirection: "row",
    paddingHorizontal: 18,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "transparent",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#222",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#222",
  },

  /* chips */
  chipsContainer: {
    height: 56,
    marginBottom: 12,
  },
  chipsContent: {
    paddingLeft: 4,
    alignItems: "center",
    paddingRight: 16,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 10,
  },
  chipActive: {
    backgroundColor: ACCENT,
  },
  chipIcon: {
    marginRight: 8,
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  chipLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2D5A2D",
  },
  chipLabelActive: {
    color: "#fff",
  },

  list: {
    paddingBottom: 140,
    paddingTop: 4,
  },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
  },
  itemLeft: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: "#F4F7F4",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  itemIcon: {
    width: 44,
    height: 44,
  },
  itemIconPlaceholder: {
    width: 36,
    height: 36,
    backgroundColor: "#EEE",
    borderRadius: 8,
  },
  itemBody: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },
  itemSubtitle: {
    fontSize: 13,
    color: MUTED,
    marginTop: 4,
  },
  itemAction: {
    marginLeft: 12,
    padding: 8,
    borderRadius: 10,
    backgroundColor: "#F3FFF3",
  },

  empty: {
    marginTop: 48,
    alignItems: "center",
  },
  emptyText: {
    color: MUTED,
    fontSize: 14,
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
    justifyContent: "space-between",
    paddingHorizontal: 18,
    elevation: 6,
  },
  bottomLeft: {
    flexDirection: "row",
    width: "40%",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 12,
  },
  bottomRight: {
    flexDirection: "row",
    width: "40%",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 12,
  },
  navBtn: {
    padding: 6,
    marginHorizontal: 6,
  },
  scanBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: ACCENT,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -28,
    elevation: 6,
  },
});
