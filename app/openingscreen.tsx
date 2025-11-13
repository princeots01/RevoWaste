// app/OpeningScreen.tsx
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

export default function OpeningScreen() {
  const router = useRouter();

  const handleSignIn = () => {
    router.push("/Login"); // replace with your actual screen
  };

  const handleCreateAccount = () => {
    router.push("/CreateAccount"); // replace with your actual screen
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <StatusBar barStyle="dark-content" backgroundColor={styles.safe.backgroundColor} />
      <View style={styles.container}>
        {/* Opening Illustration */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/images/Revo1.png")}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        {/* Title */}
        <Text style={styles.title}>Explore the app</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Now you can manage your waste properly and earn from it.
        </Text>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.signInBtn} onPress={handleSignIn}>
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.createBtn} onPress={handleCreateAccount}>
            <Text style={styles.createText}>Create Account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// Colors
const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const DARK = "#4D3E3E";

const styles = StyleSheet.create({
  // Safe area
  safe: {
    flex: 1,
    backgroundColor: BG,
  },

  // Main container
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 28,
    paddingBottom: 50,
  },

  // Illustration
  imageContainer: {
    width: "200%",
    height: height * 0.5,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: "100%",
  },

  // Title and subtitle
  title: {
    fontSize: 35,
    fontWeight: "800",
    color: DARK,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#6B756F",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
    marginBottom: 30,
    paddingHorizontal: 10,
  },

  // Buttons container
  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },
  signInBtn: {
    backgroundColor: ACCENT,
    paddingVertical: 16,
    borderRadius: 100,
    width: "100%",
    alignItems: "center",
    marginBottom: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  signInText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  createBtn: {
    backgroundColor: "transparent",
    borderColor: ACCENT,
    borderWidth: 2,
    borderRadius: 100,
    paddingVertical: 16,
    width: "100%",
    alignItems: "center",
  },
  createText: {
    color: ACCENT,
    fontSize: 16,
    fontWeight: "700",
  },
});
