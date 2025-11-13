import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleSendCode = () => {
    // TODO: Implement password reset code sending logic
    console.log("Send reset code to:", email);
    router.push("/VerifyCode"); 
  };

  const handleLogin = () => {
    router.push("/Login");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={styles.safe.backgroundColor} />
      <View style={styles.container}>
        <Text style={styles.title}>Forgot Password?</Text>
        <Text style={styles.subtitle}>
          Don't worry! It happens. Please enter the email associated with your account.
        </Text>

        {/* Email Input */}
        <TextInput
          style={styles.input}
          placeholder="Email address"
          placeholderTextColor="#888"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        {/* Send Code Button */}
        <TouchableOpacity style={styles.sendBtn} onPress={handleSendCode}>
          <Text style={styles.sendText}>Send Code</Text>
        </TouchableOpacity>

        {/* Remember Password */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Remember password? </Text>
          <TouchableOpacity onPress={handleLogin}>
            <Text style={styles.footerLink}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const DARK = "#4D3E3E";

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: DARK,
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#6B756F",
    textAlign: "center",
    marginBottom: 40,
    paddingHorizontal: 10,
    lineHeight: 22,
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 100,
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    color: DARK,
  },
  sendBtn: {
    backgroundColor: ACCENT,
    paddingVertical: 16,
    borderRadius: 100,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  sendText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },
  footerText: {
    color: "#646464",
    fontSize: 14,
  },
  footerLink: {
    color: ACCENT,
    fontWeight: "700",
    fontSize: 14,
  },
});
