// app/verifyCode.tsx
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VerifyCode() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", ""]);

  // refs for focusing next input automatically
  const inputRefs = [useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null), useRef<TextInput>(null)];

  const handleChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // move to next box automatically
    if (text && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleVerify = () => {
    const fullCode = code.join("");
    console.log("Entered code:", fullCode);
    // TODO: Verify the code logic here
    router.push("/ResetPassword"); 
  };

  const handleGetAnotherCode = () => {
    router.push("/ForgotPassword");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={styles.safe.backgroundColor} />

      <View style={styles.container}>
        <Text style={styles.title}>Please Check your Email</Text>
        <Text style={styles.subtitle}>
          We've sent a code to the email provided.
        </Text>

        {/* Code Input Row */}
        <View style={styles.codeRow}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={inputRefs[index]}
              style={styles.codeInput}
              keyboardType="numeric"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              textAlign="center"
            />
          ))}
        </View>

        {/* Verify Button */}
        <TouchableOpacity style={styles.verifyBtn} onPress={handleVerify}>
          <Text style={styles.verifyText}>Verify</Text>
        </TouchableOpacity>

        {/* Get Another Code */}
        <TouchableOpacity style={styles.footer} onPress={handleGetAnotherCode}>
          <Text style={styles.footerText}>Get Another Code</Text>
        </TouchableOpacity>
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
    alignItems: "center",
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 26,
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
  codeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginBottom: 40,
  },
  codeInput: {
    width: 60,
    height: 60,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    fontSize: 24,
    color: DARK,
    textAlign: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  verifyBtn: {
    backgroundColor: ACCENT,
    paddingVertical: 16,
    borderRadius: 100,
    width: "100%",
    alignItems: "center",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  verifyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  footer: {
    marginTop: 10,
  },
  footerText: {
    color: ACCENT,
    fontSize: 15,
    fontWeight: "700",
  },
});
