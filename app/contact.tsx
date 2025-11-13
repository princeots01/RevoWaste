import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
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
const MUTED = "#6B756F";

export default function Contact() {
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [sending, setSending] = useState<boolean>(false);

  const handleSend = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert("Missing fields", "Please provide your name, email, and message.");
      return;
    }

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      Alert.alert("Message sent", "Thanks — we'll get back to you shortly.");
    }, 900);
  };

  const handleCall = () => {
    Alert.alert("Call", "Call +234 703 797 5608");
  };

  const handleEmail = () => {
    Alert.alert("Email", "Email support@revowaste.com");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={22} color={ACCENT} />
        </TouchableOpacity>
        <Text style={styles.title}>Contact Us</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.intro}>
          Have a question or feedback? Send us a message and we'll get back to
          you as soon as possible.
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Your full name"
            placeholderTextColor={MUTED}
            style={styles.input}
            returnKeyType="next"
          />

          <Text style={styles.label}>Email address</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={MUTED}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
          />

          <Text style={styles.label}>Subject (optional)</Text>
          <TextInput
            value={subject}
            onChangeText={setSubject}
            placeholder="Subject"
            placeholderTextColor={MUTED}
            style={styles.input}
          />

          <Text style={styles.label}>Message</Text>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Write your message..."
            placeholderTextColor={MUTED}
            style={[styles.input, styles.textArea]}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={[styles.sendBtn, sending && { opacity: 0.7 }]}
            onPress={handleSend}
            accessibilityLabel="Send message"
            disabled={sending}
          >
            <Text style={styles.sendText}>
              {sending ? "Sending..." : "Send"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quickRow}>
          <TouchableOpacity
            style={styles.quickItem}
            onPress={handleCall}
            accessibilityLabel="Call support"
          >
            <Ionicons
              name="call"
              size={18}
              color={ACCENT}
              style={{ marginRight: 10 }}
            />
            <View>
              <Text style={styles.quickTitle}>Phone</Text>
              <Text style={styles.quickSubtitle}>+234 703 797 5608</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickItem}
            onPress={handleEmail}
            accessibilityLabel="Email support"
          >
            <Ionicons
              name="mail"
              size={18}
              color={ACCENT}
              style={{ marginRight: 10 }}
            />
            <View>
              <Text style={styles.quickTitle}>Email</Text>
              <Text style={styles.quickSubtitle}>support@revowaste.com</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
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
    fontSize: 22,
    fontWeight: "800",
    color: ACCENT,
  },
  container: {
    padding: 18,
    paddingBottom: 120,
  },
  intro: {
    color: MUTED,
    marginBottom: 12,
  },
  form: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    elevation: 2,
  },
  label: {
    color: MUTED,
    marginTop: 12,
    marginBottom: 8,
    fontSize: 13,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#F8F9F8",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#222",
  },
  textArea: {
    height: 120,
  },
  sendBtn: {
    marginTop: 18,
    backgroundColor: ACCENT,
    paddingVertical: 14,
    borderRadius: 100,
    alignItems: "center",
  },
  sendText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
  quickRow: {
    marginTop: 18,
    flexDirection: "column",
    gap: 12,
  },
  quickItem: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 1,
    marginTop: 8,
  },
  quickTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#222",
  },
  quickSubtitle: {
    color: MUTED,
    marginTop: 2,
  },
});
