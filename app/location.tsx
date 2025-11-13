import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  FlatList,
  Linking,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const CARD = "#FFFFFF";
const MUTED = "#6B756F";

const SAMPLE_POINTS = [
  {
    id: "pt1",
    name: "Revo Waste Drop-off — Port Harcourt",
    address: "12 Greenway Ave, Port Harcourt",
    lat: 4.8156,
    lng: 7.0498,
    hours: "Mon–Sat 8am–6pm",
    mx: 0.45,
    my: 0.42,
  },
  {
    id: "pt2",
    name: "Rivers Recycling Center",
    address: "45 Industrial Road, Port Harcourt",
    lat: 4.8202,
    lng: 7.0389,
    hours: "Mon–Fri 9am–5pm",
    mx: 0.65,
    my: 0.36,
  },
  {
    id: "pt3",
    name: "Eastside Collection Point",
    address: "Market Street, Port Harcourt",
    lat: 4.8101,
    lng: 7.0600,
    hours: "24/7 dropbox",
    mx: 0.28,
    my: 0.62,
  },
];

export default function Location() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const fade = useRef(new Animated.Value(0)).current;

  const points = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_POINTS;
    return SAMPLE_POINTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q)
    );
  }, [query]);

  const openInMaps = async (lat: number, lng: number, label: string) => {
    const latLng = `${lat},${lng}`;
    const title = encodeURIComponent(label);
    let url = "";

    if (Platform.OS === "ios") {
      url = `maps:0,0?q=${title}@${latLng}`;
    } else {
      url = `geo:${latLng}?q=${latLng}(${title})`;
    }

    const webUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        Linking.openURL(url);
      } else {
        Linking.openURL(webUrl);
      }
    } catch {
      Alert.alert("Unable to open maps", "Please try again.");
    }
  };

  const centerOn = (p: typeof SAMPLE_POINTS[0]) => {
    setSelectedId(p.id);
    fade.setValue(0);
    Animated.timing(fade, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const renderPoint = ({ item }: { item: typeof SAMPLE_POINTS[0] }) => {
    const active = item.id === selectedId;
    return (
      <TouchableOpacity
        style={[styles.card, active && styles.cardActive]}
        onPress={() => centerOn(item)}
        accessibilityLabel={`Open ${item.name}`}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>{item.name}</Text>
          <Text style={styles.cardSubtitle}>{item.address}</Text>
          <Text style={styles.cardMeta}>{item.hours}</Text>
        </View>

        <View style={styles.cardActions}>
          <TouchableOpacity
            style={styles.openBtn}
            onPress={() => openInMaps(item.lat, item.lng, item.name)}
            accessibilityLabel="Open in maps"
          >
            <Ionicons name="navigate" size={16} color="#fff" />
            <Text style={styles.openText}>Open in maps</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#86C627" />
        </TouchableOpacity>
        <Text style={styles.title}>Locations</Text>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <Ionicons name="search" size={18} color={MUTED} style={{ marginRight: 8 }} />
        <TextInput
          placeholder="Search locations or addresses"
          placeholderTextColor={MUTED}
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
        />
      </View>

      {/* Map placeholder */}
      <View style={styles.mapWrap}>
        <View style={styles.mapBackground}>
          {points.map((p) => (
            <TouchableOpacity
              key={p.id}
              onPress={() => centerOn(p)}
              style={[
                styles.marker,
                selectedId === p.id && styles.markerActive,
                { left: `${p.mx * 100}%`, top: `${p.my * 100}%` },
              ]}
              accessibilityLabel={`Marker ${p.name}`}
            />
          ))}

          {selectedId && (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.centerPulse,
                { opacity: fade.interpolate({ inputRange: [0, 1], outputRange: [0, 0.9] }) },
              ]}
            />
          )}
        </View>
      </View>

      {/* Nearby list */}
      <View style={styles.listWrap}>
        <Text style={styles.sectionTitle}>Nearby drop-off points</Text>
        <FlatList
          data={points}
          keyExtractor={(i) => i.id}
          renderItem={renderPoint}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 140 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
    marginTop: 20,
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
    color: "#86C627",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD,
    marginHorizontal: 16,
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
  mapWrap: {
    height: height * 0.34,
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#E9F7EA",
    marginBottom: 12,
  },
  mapBackground: {
    flex: 1,
    position: "relative",
    width: "100%",
    height: "100%",
  },
  marker: {
    position: "absolute",
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: ACCENT,
    transform: [{ translateX: -7 }, { translateY: -7 }],
  },
  markerActive: {
    backgroundColor: ACCENT,
    width: 18,
    height: 18,
    borderRadius: 9,
    transform: [{ translateX: -9 }, { translateY: -9 }],
  },
  centerPulse: {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: 140,
    height: 140,
    marginLeft: -70,
    marginTop: -70,
    borderRadius: 70,
    backgroundColor: ACCENT,
    opacity: 0.08,
  },
  listWrap: {
    flex: 1,
    marginTop: 4,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2D5A2D",
    marginBottom: 8,
  },
  card: {
    backgroundColor: CARD,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },
  cardActive: {
    borderWidth: 1.5,
    borderColor: ACCENT,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#222",
  },
  cardSubtitle: {
    color: MUTED,
    marginTop: 4,
    fontSize: 13,
  },
  cardMeta: {
    color: MUTED,
    marginTop: 6,
    fontSize: 12,
  },
  cardActions: {
    marginLeft: 12,
    alignItems: "flex-end",
  },
  openBtn: {
    backgroundColor: ACCENT,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
  },
  openText: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "700",
    fontSize: 12,
  },
});
