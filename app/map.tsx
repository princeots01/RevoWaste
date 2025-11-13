import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  Linking,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const CARD = "#fff";
const MUTED = "#6B756F";

/**
 * Sample recycling locations in Port Harcourt.
 * Replace or extend with your real dataset or API call.
 * Each item must have: id, name, address, lat, lng, hours, phone (optional)
 */
const LOCATIONS = [
  {
    id: "loc1",
    name: "Revo Waste Drop-off — GRA",
    address: "12 Greenway Ave, GRA Phase 2, Port Harcourt",
    lat: 4.824167,
    lng: 7.036111,
    hours: "Mon–Sat 8am–6pm",
    phone: "+234 701 000 0001",
  },
  {
    id: "loc2",
    name: "Rivers Recycling Center",
    address: "45 Industrial Road, Borikiri, Port Harcourt",
    lat: 4.812345,
    lng: 7.051234,
    hours: "Mon–Fri 9am–5pm",
    phone: "+234 701 000 0002",
  },
  {
    id: "loc3",
    name: "Eastside Collection Point",
    address: "Market Street, Oroworukwo, Port Harcourt",
    lat: 4.801234,
    lng: 7.047890,
    hours: "24/7 dropbox",
    phone: "+234 701 000 0003",
  },
  {
    id: "loc4",
    name: "Old Port Harcourt Drop-off",
    address: "Octavia Bypass, Port Harcourt",
    lat: 4.835678,
    lng: 7.048900,
    hours: "Mon–Sun 7am–8pm",
    phone: "+234 701 000 0004",
  },
];

/** Opens external maps app with directions */
function openMapsDirections(lat: number, lng: number, label?: string) {
  const destination = `${lat},${lng}`;
  const encodedLabel = encodeURIComponent(label || "Destination");

  if (Platform.OS === "ios") {
    const url = `http://maps.apple.com/?daddr=${destination}&dirflg=d`;
    Linking.openURL(url).catch(() => {
      const web = `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
      Linking.openURL(web).catch(() => alert("Unable to open maps"));
    });
  } else {
    const url = `google.navigation:q=${destination}&mode=d`;
    Linking.openURL(url).catch(() => {
      const web = `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
      Linking.openURL(web).catch(() => alert("Unable to open maps"));
    });
  }
}

export default function Map() {
  const router = useRouter();

  const renderLocation = ({ item }: { item: typeof LOCATIONS[0] }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => openMapsDirections(item.lat, item.lng, item.name)}
      accessibilityLabel={`Get directions to ${item.name}`}
    >
      <View style={styles.cardLeft}>
        <View style={styles.pin}>
          <Ionicons name="location" size={18} color="#fff" />
        </View>
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.locName}>{item.name}</Text>
        <Text style={styles.locAddress}>{item.address}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.locHours}>{item.hours}</Text>
          {item.phone ? <Text style={styles.locPhone}> • {item.phone}</Text> : null}
        </View>
      </View>

      <TouchableOpacity
        style={styles.dirBtn}
        onPress={() => openMapsDirections(item.lat, item.lng, item.name)}
        accessibilityLabel={`Open directions to ${item.name}`}
      >
        <Ionicons name="navigate" size={18} color="#fff" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#86C627" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recycling Locations</Text>
      </View>

      {/* Map placeholder */}
      <View style={styles.mapContainer}>
        <Image
          source={require("../assets/images/map_placeholder.png")}
          style={styles.mapImage}
          resizeMode="cover"
        />
        <View style={styles.mapOverlay}>
          <Text style={styles.mapOverlayText}>Nearest recycling points in Port Harcourt</Text>
        </View>
      </View>

      {/* List */}
      <View style={styles.listWrap}>
        <Text style={styles.sectionTitle}>Nearby drop-off points</Text>

        <FlatList
          data={LOCATIONS}
          keyExtractor={(i) => i.id}
          renderItem={renderLocation}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          contentContainerStyle={{ paddingBottom: 200 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
    marginTop: 40,
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#86C627",
  },

  // Map container
  mapContainer: {
    marginHorizontal: 16,
    borderRadius: 14,
    overflow: "hidden",
    height: 180,
    backgroundColor: "#E9F7EA",
  },
  mapImage: {
    width: "100%",
    height: "100%",
    opacity: 0.95,
  },
  mapOverlay: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  mapOverlayText: {
    color: MUTED,
    fontSize: 13,
  },

  // List
  listWrap: {
    flex: 1,
    paddingHorizontal: 16,
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2D5A2D",
    marginBottom: 8,
  },

  // Location card
  card: {
    backgroundColor: CARD,
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },
  cardLeft: {
    marginRight: 10,
  },
  pin: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: ACCENT,
    alignItems: "center",
    justifyContent: "center",
  },

  cardBody: {
    flex: 1,
  },
  locName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#222",
  },
  locAddress: {
    color: MUTED,
    marginTop: 4,
    fontSize: 13,
  },
  metaRow: {
    flexDirection: "row",
    marginTop: 6,
    alignItems: "center",
  },
  locHours: {
    color: MUTED,
    fontSize: 12,
  },
  locPhone: {
    color: MUTED,
    fontSize: 12,
  },

  // Direction button
  dirBtn: {
    marginLeft: 8,
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#222",
    alignItems: "center",
    justifyContent: "center",
  },
});
