import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const CARD = "#FFFFFF";
const MUTED = "#6B756F";

interface ScanResult {
  recyclable: boolean;
  label: string;
  confidence: number;
  advice: string;
}

export default function ScanScreen() {
  const router = useRouter();

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [capturedUri, setCapturedUri] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);

  const simulatedClassifier = async (photoUri: string): Promise<ScanResult> => {
    await new Promise((r) => setTimeout(r, 900));
    const seed = photoUri.length % 10;
    const recyclable = seed < 7;
    return recyclable
      ? {
          recyclable: true,
          label: "Plastic Bottle",
          confidence: 0.87,
          advice:
            "Rinse the bottle and drop it at the nearest recycling point. Remove cap if required.",
        }
      : {
          recyclable: false,
          label: "Soiled Food Waste",
          confidence: 0.78,
          advice:
            "This item is not recyclable. Compost if possible or dispose at appropriate facility.",
        };
  };

  const launchCamera = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission required",
          "Camera permission is required to scan items. Please enable it in settings."
        );
        return;
      }

      const photo = await ImagePicker.launchCameraAsync({
        quality: 0.6,
        allowsEditing: false,
        base64: false,
      });

      if (photo.cancelled) return;
      setCapturedUri(photo.uri);
      analyzePhoto(photo.uri);
    } catch (e) {
      console.warn(e);
      Alert.alert("Camera error", "Could not open camera. Try again.");
    }
  };

  const pickFromLibrary = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission required",
          "Media library permission is required to pick images. Please enable it in settings."
        );
        return;
      }

      const photo = await ImagePicker.launchImageLibraryAsync({
        quality: 0.6,
        base64: false,
      });

      if (photo.cancelled) return;
      setCapturedUri(photo.uri);
      analyzePhoto(photo.uri);
    } catch (e) {
      console.warn(e);
      Alert.alert("Error", "Could not pick image. Try again.");
    }
  };

  const analyzePhoto = async (uri: string) => {
    setIsAnalyzing(true);
    setResult(null);
    try {
      const r = await simulatedClassifier(uri);
      setResult(r);
    } catch {
      Alert.alert("Analysis error", "Could not analyze the photo.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRetake = () => {
    setCapturedUri(null);
    setResult(null);
  };

  const handleFindPoint = () => {
    Alert.alert("Find recycling point", "This would open the map to nearest recycling point.");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={22} color="#86C627" />
          </TouchableOpacity>
          <Text style={styles.title}>Scan your scrap</Text>
        </View>

        {/* Search bar */}
        <View style={styles.searchRow}>
          <Ionicons name="search" size={18} color={MUTED} style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Search scrap type"
            placeholderTextColor={MUTED}
            style={styles.searchInput}
            onSubmitEditing={() => Alert.alert("Search", "Manual lookup not implemented")}
          />
        </View>

        {/* Camera / Preview area */}
        <View style={styles.cameraWrap}>
          {!capturedUri ? (
            <View style={styles.placeholder}>
              <Ionicons name="camera" size={60} color="rgba(0,0,0,0.12)" />
              <Text style={{ marginTop: 12, color: MUTED }}>No photo yet</Text>
            </View>
          ) : (
            <Image source={{ uri: capturedUri }} style={styles.camera} />
          )}

          <View pointerEvents="none" style={styles.scanBoxWrap}>
            <View style={styles.scanBox}>
              <Ionicons name="scan-outline" size={40} color={ACCENT} />
            </View>
          </View>
        </View>

        {/* actions / results */}
        <View style={styles.actions}>
          {isAnalyzing ? (
            <View style={styles.analysisRow}>
              <ActivityIndicator color={ACCENT} />
              <Text style={{ marginLeft: 12 }}>Analyzing the item...</Text>
            </View>
          ) : result ? (
            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>{result.label}</Text>
              <Text style={styles.resultConfidence}>
                Confidence: {(result.confidence * 100).toFixed(0)}%
              </Text>

              <View style={styles.resultBody}>
                {result.recyclable ? (
                  <>
                    <Text style={styles.recyclableTitle}>
                      This item is likely <Text style={{ fontWeight: "800" }}>recyclable</Text>.
                    </Text>
                    <Text style={styles.recyclableAdvice}>{result.advice}</Text>
                    <TouchableOpacity style={styles.primaryBtn} onPress={handleFindPoint}>
                      <Text style={styles.primaryBtnText}>Find recycling point</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.ghostBtn} onPress={handleRetake}>
                      <Text style={styles.ghostBtnText}>Scan another item</Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <Text style={styles.notTitle}>
                      This item is <Text style={{ fontWeight: "800" }}>not recyclable</Text>.
                    </Text>
                    <Text style={styles.notAdvice}>{result.advice}</Text>
                    <TouchableOpacity style={styles.ghostBtn} onPress={handleRetake}>
                      <Text style={styles.ghostBtnText}>Try again / scan another</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>
          ) : (
            <>
              <View
                style={{ flexDirection: "row", width: "100%", justifyContent: "space-between" }}
              >
                <TouchableOpacity style={styles.smallBtn} onPress={launchCamera}>
                  <Ionicons name="camera" size={18} color={ACCENT} />
                  <Text style={styles.smallBtnText}>Use camera</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.smallBtn} onPress={pickFromLibrary}>
                  <Ionicons name="image" size={18} color={ACCENT} />
                  <Text style={styles.smallBtnText}>Pick from gallery</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={[styles.scanBtn]}
                onPress={launchCamera}
                accessibilityLabel="Scan your scrap item"
              >
                <Text style={styles.scanBtnText}>Scan your scrap item</Text>
              </TouchableOpacity>

              <Text style={styles.hintText}>
                Place the item inside the guide box and tap Scan.
              </Text>
            </>
          )}
        </View>

        <View style={{ height: Platform.OS === "ios" ? 140 : 120 }} />
      </ScrollView>

      {/* bottom nav mimic */}
      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={() => router.replace("/home")}>
          <Ionicons name="home-outline" size={22} color={ACCENT} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.replace("/map")}>
          <Ionicons name="map-outline" size={22} color="#7A7A7A" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.replace("/scan")} style={styles.centerBtn}>
          <Ionicons name="scan-outline" size={26} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.replace("/sellScreen")}>
          <Ionicons name="cash-outline" size={22} color="#7A7A7A" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.replace("/profile")}>
          <Ionicons name="person-outline" size={22} color="#7A7A7A" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// Styles remain unchanged, except removing marginTop hack if desired
const styles = StyleSheet.create({
  // Safe Area
  safe: {
    flex: 1,
    backgroundColor: BG,
  },
  scrollContent: {
    paddingBottom: 160,
  },

  // Header
  headerRow: {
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
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#86C627",
  },

  // Search Bar
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD,
    marginHorizontal: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#222",
  },

  // Camera / Preview Area
  cameraWrap: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 14,
    overflow: "hidden",
    height: 320,
    backgroundColor: "#E9F7EA",
    alignItems: "center",
    justifyContent: "center",
  },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  camera: {
    width: "100%",
    height: "100%",
  },
  scanBoxWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  scanBox: {
    width: 210,
    height: 210,
    borderRadius: 12,
    backgroundColor: "#E9FDE6",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(102,170,0,0.12)",
  },

  // Actions
  actions: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 20,
    alignItems: "center",
    width: "100%",
  },
  scanBtn: {
    backgroundColor: ACCENT,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 100,
    width: "70%",
    alignItems: "center",
    marginTop: 12,
  },
  scanBtnText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
  },
  hintText: {
    color: MUTED,
    marginTop: 10,
    textAlign: "center",
  },
  analysisRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },

  // Result Card
  resultCard: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    elevation: 3,
  },
  resultLabel: {
    fontSize: 18,
    fontWeight: "800",
    color: "#222",
  },
  resultConfidence: {
    color: MUTED,
    marginTop: 6,
  },
  resultBody: {
    marginTop: 12,
  },
  recyclableTitle: {
    fontSize: 15,
    color: "#0E5B1A",
    marginBottom: 8,
  },
  recyclableAdvice: {
    color: MUTED,
    marginBottom: 12,
  },
  notTitle: {
    fontSize: 15,
    color: "#8B2222",
    marginBottom: 8,
  },
  notAdvice: {
    color: MUTED,
    marginBottom: 12,
  },

  // Buttons
  primaryBtn: {
    backgroundColor: ACCENT,
    paddingVertical: 12,
    borderRadius: 100,
    alignItems: "center",
    marginBottom: 8,
  },
  primaryBtnText: {
    color: "#fff",
    fontWeight: "800",
  },
  ghostBtn: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 100,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6E6E6",
  },
  ghostBtnText: {
    color: MUTED,
    fontWeight: "700",
  },
  smallBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E8F6E8",
    width: "48%",
    justifyContent: "center",
  },
  smallBtnText: {
    marginLeft: 8,
    color: ACCENT,
    fontWeight: "700",
  },

  // Bottom Navigation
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
    justifyContent: "space-around",
    paddingHorizontal: 8,
    elevation: 6,
  },
  centerBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: ACCENT,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -28,
  },
});
