// congratulations.tsx
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const DARK = "#4D3E3E";
const MUTED = "#6B756F";

export default function Congratulations() {
  const router = useRouter();

  const handleContinue = () => {
    router.replace("/home"); 
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor={BG} />
      <View style={styles.container}>
        {/* Success Image */}
        <Image
          source={require("../assets/images/congrats.png")} 
          style={styles.image}
          resizeMode="contain"
        />

        {/* Title */}
        <Text style={styles.title}>Congratulations</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Ready to make a positive impact today?
        </Text>

        {/* Description */}
        <Text style={styles.description}>
          Thank you for joining the recycling revolution. {"\n"}
          Together, we can make the planet greener and cleaner!
        </Text>

        {/* Continue Button */}
        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  image: {
    width: "80%",
    height: 220,
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: ACCENT,
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 17,
    color: DARK,
    textAlign: "center",
    marginBottom: 15,
    fontWeight: "600",
  },
  description: {
    fontSize: 15,
    color: MUTED,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 40,
  },
  continueBtn: {
    backgroundColor: ACCENT,
    paddingVertical: 16,
    borderRadius: 100,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  continueText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
