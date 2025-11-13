import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Loading() {
  const router = useRouter();

  useEffect(() => {
    // simulate loading time before entering main app
    const timer = setTimeout(() => {
      router.replace("/openingscreen"); 
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo or Illustration */}
      <Image
        source={require("../assets/images/loading.png")}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Optional text */}
      <Text style={styles.text}>Loading RevoWaste...</Text>

      {/* Activity indicator (spinner) */}
      <ActivityIndicator size="large" color="#66AA00" style={{ marginTop: 20 }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F6FFF3", // light green background
    paddingHorizontal: 20,
  },
  image: {
    width: 180,
    height: 180,
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: "#141B34",
    fontWeight: "600",
  },
});
